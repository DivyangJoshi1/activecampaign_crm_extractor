export async function autoScroll(
  containerSelector: string,
  delay = 600
) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  let lastHeight = 0;

  while (true) {
    container.scrollTo(0, container.scrollHeight);
    await new Promise(r => setTimeout(r, delay));

    if (container.scrollHeight === lastHeight) break;
    lastHeight = container.scrollHeight;
  }
}
