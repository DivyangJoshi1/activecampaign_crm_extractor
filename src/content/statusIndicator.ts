export function showStatus(text: string, success = true) {
  const host = document.createElement("div");
  const shadow = host.attachShadow({ mode: "open" });

  shadow.innerHTML = `
    <style>
      .box {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${success ? "#16a34a" : "#dc2626"};
        color: white;
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 12px;
        z-index: 99999;
      }
    </style>
    <div class="box">${text}</div>
  `;

  document.body.appendChild(host);
  setTimeout(() => host.remove(), 3000);
}
