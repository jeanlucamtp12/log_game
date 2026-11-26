// A nave foi pensada para o celular deitado (paisagem).
// Tenta travar a orientação onde o navegador permite e, nas demais situações,
// cobre a tela com um aviso enquanto o aparelho estiver em pé.
(function () {
  try {
    if (screen.orientation && screen.orientation.lock) {
      screen.orientation.lock("landscape").catch(function () {});
    }
  } catch (e) {}

  var css = document.createElement("style");
  css.textContent =
    ".gire-celular-paisagem{display:none}" +
    "@media (pointer:coarse) and (max-width:932px) and (orientation:portrait){" +
    ".gire-celular-paisagem{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;" +
    "background:#07121a;color:#8fd0d6;font:600 16px ui-monospace,Consolas,monospace;text-align:center;padding:20px}" +
    ".gire-celular-paisagem svg{width:56px;height:56px;fill:none;stroke:#43dcff;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;animation:gire-paisagem 2.4s ease-in-out infinite}" +
    "@keyframes gire-paisagem{0%,30%{transform:rotate(0)}70%,100%{transform:rotate(90deg)}}}";
  document.head.appendChild(css);

  var aviso = document.createElement("div");
  aviso.className = "gire-celular-paisagem";
  aviso.setAttribute("role", "alert");
  aviso.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/></svg>' +
    "<span></span>";

  var texto = aviso.querySelector("span");
  function escreve() {
    var en = window.LOG_IDIOMA && window.LOG_IDIOMA.get() === "en";
    texto.textContent = en ? "Turn your phone sideways" : "Gire o celular para ficar deitado";
  }
  escreve();
  document.addEventListener("log-idioma", escreve);
  document.body.appendChild(aviso);
})();
