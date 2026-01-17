export function detectView(): "contacts" | "deals" | "tasks" | null {
  if (document.querySelector('#tasks-panel-accordion [data-testid="task-row-container"]') ||
      document.querySelector('[class*="components_activity-pending-task-item"]')) {
    return "tasks";
  }
  if (document.querySelector('tr.is-atomic')) return "contacts";
  if (document.querySelector('[class*="card"][class*="deal"], [class*="deal-card"], a[href*="/deals/"]')) return "deals";
  
  return null;
}
