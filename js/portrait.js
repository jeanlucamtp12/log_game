// O deck prefere retrato, sem avisos bloqueando navegadores que recusam o pedido.
(function () {
  try {
    if (screen.orientation && screen.orientation.lock) {
      screen.orientation.lock("portrait").catch(function () {});
    }
  } catch (e) {}

})();