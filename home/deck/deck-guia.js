/* L.O.G · DECK — guia rápido do Neil (como jogar com as cartas).
   Abre sozinho na 1ª visita ou quando vem da escolha Alex/Neil (?guia=1); o botão "?" reabre. */
(function () {
    'use strict';
    var TXT = {
        pt: { titulo: 'Como jogar com as cartas', fechar: 'Entendi', ajuda: 'Como jogar', passos: [
            ['Ouça o piloto', 'O Alex descreve a imagem do objeto que aparece na tela da nave.'],
            ['Encontre a carta', 'Use os filtros de Local e Categoria para achar a carta que combina com a descrição. Toque nela para ampliar.'],
            ['Passe a coordenada', 'Leia para o Alex a coordenada da carta (N e L, ou a distância em UA).'],
            ['Erro de sincronização', 'Quando o Alex disser um código ERRO-xxxx, procure nos Manuais a carta desse erro e diga a senha a ele.'],
            ['Trabalho em equipe', 'Só você vê as cartas e só o Alex vê a tela. Conversem!']
        ] },
        en: { titulo: 'How to play with the cards', fechar: 'Got it', ajuda: 'How to play', passos: [
            ['Listen to the pilot', 'Alex describes the image of the object shown on the ship screen.'],
            ['Find the card', 'Use the Location and Category filters to find the matching card. Tap it to enlarge.'],
            ['Pass on the coordinates', 'Read Alex the card coordinates (N and E, or the distance in AU). Flip the card for more data.'],
            ['Sync error', 'When Alex reads an ERROR-xxxx code, find that error card in the Manuals and tell them the password.'],
            ['Teamwork', 'Only you see the cards and only Alex sees the screen. Talk to each other!']
        ] }
    };
    var lang = function () { return window.LOG_IDIOMA ? window.LOG_IDIOMA.get() : 'pt'; };
    var guia = document.createElement('div');
    guia.className = 'guia-neil';
    guia.hidden = true;
    guia.setAttribute('role', 'dialog');
    guia.setAttribute('aria-modal', 'true');
    document.body.appendChild(guia);

    var botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'guia-botao';
    botao.textContent = '?';
    var topo = document.querySelector('.topo');
    if (topo) topo.insertBefore(botao, topo.querySelector('.idioma'));

    function monta() {
        var t = TXT[lang()] || TXT.pt;
        botao.setAttribute('aria-label', t.ajuda);
        botao.title = t.ajuda;
        guia.innerHTML = '<div class="guia-caixa"><span class="guia-selo">Neil</span><h2>' + t.titulo + '</h2><ol>' +
            t.passos.map(function (p) { return '<li><b>' + p[0] + '</b><span>' + p[1] + '</span></li>'; }).join('') +
            '</ol><button type="button" class="guia-ok">' + t.fechar + '</button></div>';
    }
    function abre() { monta(); guia.hidden = false; guia.querySelector('.guia-ok').focus(); }
    function fecha() { guia.hidden = true; try { localStorage.setItem('log-deck-guia', '1'); } catch (e) { /* ok */ } }

    guia.addEventListener('click', function (e) { if (e.target === guia || e.target.closest('.guia-ok')) fecha(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !guia.hidden) fecha(); });
    botao.addEventListener('click', abre);
    var idiomas = document.querySelector('.idioma');
    if (idiomas) idiomas.addEventListener('click', function () { setTimeout(monta, 0); });

    monta();
    var visto = false;
    try { visto = localStorage.getItem('log-deck-guia') === '1'; } catch (e) { /* ok */ }
    if (!visto || /[?&]guia=1/.test(location.search)) abre();
})();
