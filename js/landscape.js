// A nave foi pensada para o celular deitado (paisagem).
// Tenta orientar a nave sem bloquear navegadores que recusam o pedido.
(function () {
  try {
    if (screen.orientation && screen.orientation.lock) {
      screen.orientation.lock("landscape").catch(function () {});
    }
  } catch (e) {}

})();
