export function extractContacts() {
  return [...document.querySelectorAll('tr.is-atomic')]
    .filter(row => {
      const email = row.querySelector('td:nth-child(4)')?.textContent?.trim();
      const name = row.querySelector('td:nth-child(3)')?.textContent?.trim();
      return email || name;
    })
    .map(row => ({
      id: row.getAttribute("data-id") || crypto.randomUUID(),
      name: row.querySelector('td:nth-child(3)')?.textContent?.trim() || "",
      email: row.querySelector('td:nth-child(4)')?.textContent?.trim() || "",
      phone: row.querySelector('td:nth-child(5)')?.textContent?.trim() || "",
      tags: [...row.querySelectorAll('.tag, .label, [class*="tag"]')].map(t => t.textContent?.trim() || "").filter(Boolean),
      owner: row.querySelector('td:nth-child(6)')?.textContent?.trim() || ""
    }));
}

export function extractDeals() {
  return [...document.querySelectorAll('.deals_index_deal-card')]
    .filter(card => {
      const link = (card as HTMLAnchorElement).href || card.querySelector('a')?.href;
      const hasLink = link && link.includes('/deals/');
      const titleEl = card.querySelector('.card-region1 camp-text');
      const hasTitle = titleEl?.textContent?.trim();
      return hasLink && hasTitle;
    })
    .map(card => {
      const link = (card as HTMLAnchorElement).href || card.querySelector('a')?.href || "";
      const dealId = link.match(/\/deals\/(\d+)/)?.[1] || crypto.randomUUID();

      const titleEl = card.querySelector('.card-region1 camp-text');
      const title = titleEl?.textContent?.trim() || "";

      const valueEl = card.querySelector('.card-region5');
      const value = valueEl?.textContent?.trim() || "";

      const contactAccountText = card.querySelector('.contact-fullname-acctname-text')?.textContent?.trim() || "";
      const [primaryContact, account] = contactAccountText.split('/').map(s => s.trim());

      const ownerAvatar = card.querySelector('img[title*="avatar"]');
      const ownerFromAvatar = ownerAvatar?.getAttribute('title')?.replace("'s avatar", "").trim() || "";
      const owner = account || ownerFromAvatar;
      
      const pipelineEl = [...document.querySelectorAll('[class*="breadcrumb"] *, [class*="nav"] *')]
        .find(el => {
          const text = el.textContent?.trim() || "";
          return text.match(/^[A-Za-z]+\s*\(\d+\)$/) && el.children.length === 0;
        });
      const pipelineText = pipelineEl?.textContent?.trim() || "";
      const pipeline = pipelineText.replace(/\s*\(\d+\)$/, ""); 
      
      let currentEl: Element | null = card;
      let stage = "";
      
      for (let i = 0; i < 10; i++) {
        currentEl = currentEl?.parentElement || null;
        if (!currentEl) break;
        
        if (currentEl.className && currentEl.className.includes('deals_index_deal-board_column__wrapper')) {
          const parentColumn = currentEl.parentElement;
          if (parentColumn) {
            const stageEl = parentColumn.querySelector('camp-text');
            stage = stageEl?.textContent?.trim() || "";
          }
          break;
        }
      }
      
      return {
        id: dealId,
        title,
        value,
        pipeline,
        stage,
        contact: primaryContact || contactAccountText,
        owner
      };
    });
}

export function extractTasks() {
  const tasksPanel = document.querySelector('#tasks-panel-accordion');
  if (!tasksPanel) return [];

  const taskRows = tasksPanel.querySelectorAll('[data-testid="task-row-container"]');
  if (taskRows.length === 0) return [];
  
  return [...taskRows].map(row => {
    const fullText = row.textContent?.trim() || "";

    const typeMatch = fullText.match(/^(Email|Call|Meeting|Task|Todo):/i);
    const type = typeMatch?.[1] || "";

    const titleMatch = fullText.match(/(?:Email|Call|Meeting|Task|Todo):\s*([^0-9]+?)(?:\d{2}\/\d{2}\/\d{4}|Assigned)/i);
    const title = titleMatch?.[1]?.trim() || "";

    const dateMatch = fullText.match(/(\d{2}\/\d{2}\/\d{4}\s+\d{2}:\d{2})/);
    const due = dateMatch?.[1] || "";

    const assigneeMatch = fullText.match(/Assigned to:\s*([^$]+)/);
    const assignee = assigneeMatch?.[1]?.trim() || "";

    const contactLink = row.querySelector('a[href*="/contacts/"]') as HTMLAnchorElement;
    const dealLink = row.querySelector('a[href*="/deals/"]') as HTMLAnchorElement;
    
    let linkedTo = "";
    if (contactLink) {
      const linkedId = contactLink.href.match(/\/contacts\/(\d+)/)?.[1] || "";
      linkedTo = linkedId ? `Contact ${linkedId}` : "";
    } else if (dealLink) {
      const linkedId = dealLink.href.match(/\/deals\/(\d+)/)?.[1] || "";
      linkedTo = linkedId ? `Deal ${linkedId}` : "";
    }
    
    const taskLink = row.querySelector('a[href*="/task"]') as HTMLAnchorElement;
    const taskId = taskLink?.href.match(/\/tasks?\/(\d+|[a-f0-9-]+)/)?.[1] || 
                   row.id || 
                   row.getAttribute('data-task-id') ||
                   crypto.randomUUID();
    
    return {
      id: taskId,
      type,
      title,
      due,
      assignee,
      linkedTo
    };
  });
}