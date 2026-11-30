/* Sustenido Music Kids — voz do Nido (áudios pré-gravados em kids/voz/), vídeo com aviso "em breve" e jogo de estrelas. */
(function () {
  'use strict';
  var root = document.documentElement;
  /* Voz do Nido: falas pré-gravadas em kids/voz/<id>.mp3 (timbre de menino dos vídeos do Nido).
     Não usa mais a voz do aparelho (speechSynthesis), que saía feminina. */
  var FALAS = {
    "Oi! Eu sou o Nido, da Sustenido Music Kids! Hoje a gente vai descobrir o que é música!": "k1-fala-01",
    "Música é a arte de organizar sons e silêncios no tempo. É arrumar os sons, um depois do outro, no tempo certinho! Olha a diferença: sons arrumadinhos, e sons bagunçados.": "k1-fala-02",
    "O silêncio também é música! É a pausa, a horinha de o som descansar. Escute: som, silêncio, som, silêncio, som!": "k1-fala-03",
    "Na música, a gente estuda o som! O som anda pelo ar como uma onda, até chegar na nossa orelha. Toque no botão e veja a onda do som!": "k1-fala-04",
    "A música tem três partes. Melodia: são as notas uma depois da outra, é a parte que a gente canta. Harmonia: são as notas tocadas juntas, ao mesmo tempo, é o acompanhamento. E ritmo: é o tempo dos sons e das pausas, é o balanço da música! Toque nos botões para ouvir.": "k1-fala-05",
    "Todo som tem quatro jeitos. Altura: o som pode ser grave, grossão como um urso, ou agudo, fininho como um passarinho. Duração: pode ser curto ou longo. Intensidade: pode ser fraquinho ou forte. E timbre: é a voz de cada instrumento, como o piano e a flauta. Toque e compare!": "k1-fala-06",
    "Resumo! Melodia são as notas uma depois da outra. Harmonia são as notas juntas. E ritmo é o tempo e o balanço da música.": "k1-fala-07",
    "Brinque em casa! Fique um minutinho em silêncio e preste atenção: que sons você ouviu? Era grave ou agudo? Curto ou longo? Depois, cante um louvor que você conhece: essa é a melodia! Agora bata palmas no balanço dele: esse é o ritmo! E, pra terminar, fale grosso e fino, baixinho e forte!": "k1-fala-08",
    "Oi! Eu sou o Nido! Hoje a gente vai aprender as notas musicais! Vamos achar o Dó no teclado?": "k2-fala-01",
    "O Dó é a tecla branquinha que fica antes das duas pretinhas! Toque no botão para ver o Dó. E olha: lá no fim tem outro Dó!": "k2-fala-02",
    "Cada nota também tem uma letra. A letra da nota se chama cifra. Dó é C. Ré é D. Mi é E. Fá é F. Sol é G. Lá é A. E Si é B. Dica do Nido: comece no Lá, que é A, e siga o abecedário: A, B, C, D, E, F, G!": "k2-fala-03",
    "Depois do Si, volta o Dó! Só que mais agudo, mais fininho. De um Dó até o próximo Dó, a gente chama de oitava. Escute os três Dós!": "k2-fala-04",
    "O sustenido sobe meio tom, um pouquinho. O bemol desce meio tom. Meio tom é a tecla vizinha, a mais pertinho. Por isso Dó sustenido e Ré bemol são a mesma tecla preta! E sabe o que mais? O sustenido é o símbolo da nossa escola, a Sustenido Music!": "k2-fala-05",
    "Brinque em casa! Cante as sete notas subindo: dó, ré, mi, fá, sol, lá, si. Agora descendo: si, lá, sol, fá, mi, ré, dó. Faça isso três vezes, sem olhar! Depois, brinque com o papai ou a mamãe: Sol é qual letra? G! E Lá? A! E lembre: o sustenido sobe, e o bemol desce.": "k2-fala-06",
    "Oi! Eu sou o Nido, da Sustenido Music Kids! Hoje a gente vai tocar o nosso primeiro ritmo, no compasso quatro por quatro, o ritmo de rock!": "b5-fala-01",
    "A gente conta um, dois, três, quatro, e começa de novo. O chimbal toca o tempo todo, shi shi shi shi. O bumbo é no um e no três. A caixa é no dois e no quatro!": "b5-fala-02",
    "Compasso quatro por quatro quer dizer: quatro tempos em cada grupo. A gente fala: um, dois, três, quatro! Um é bumbo, dois é caixa, três é bumbo, quatro é caixa. E o chimbal não para!": "b5-fala-03",
    "Pratique em casa! Bata palmas no um, dois, três e quatro, bem certinho, sem apressar. Agora bata o pé no um e no três: esse é o bumbo! E bata a mão no colo no dois e no quatro: essa é a caixa!": "b5-fala-04",
    "O vídeo dessa aula vai chegar em breve! Enquanto isso, vamos brincar aqui embaixo!": "g-video-em-breve",
    "Parabéns! Você ganhou todas as estrelas!": "g-estrelas-todas",
    "Muito bem! Vamos jogar de novo pra ganhar estrelas!": "g-estrelas-0",
    "Muito bem! Você ganhou uma estrela!": "g-estrelas-1",
    "Muito bem! Você ganhou duas estrelas!": "g-estrelas-2",
    "Muito bem! Você ganhou três estrelas!": "g-estrelas-3",
    "Muito bem! Você ganhou quatro estrelas!": "g-estrelas-4",
    "Muito bem! Você ganhou cinco estrelas!": "g-estrelas-5",
    "Muito bem! Você ganhou seis estrelas!": "g-estrelas-6",
    "Muito bem! Você ganhou sete estrelas!": "g-estrelas-7",
    "Muito bem! Você ganhou oito estrelas!": "g-estrelas-8",
    "Muito bem! Você ganhou nove estrelas!": "g-estrelas-9",
    "Isso! Muito bem!": "g-acerto-1",
    "Acertou!": "g-acerto-2",
    "Uau, que legal!": "g-acerto-3",
    "Parabéns!": "g-acerto-4",
    "Quase! Tente de novo.": "g-quase",
    "Toque o som agudo! O fininho!": "k1-jogo-1",
    "Agora toque o som forte!": "k1-jogo-2",
    "Toque o som longo! O compridão!": "k1-jogo-3",
    "Qual é a flauta? Toque na flauta!": "k1-jogo-4",
    "Agora o som grave! O grossão!": "k1-jogo-5",
    "Repete comigo! Quantas notas são? Sete!": "k2-repete-sete",
    "Esse é o Dó! A tecla branquinha antes das duas pretinhas.": "k2-esse-e-o-do",
    "Olha! Aqui tem outro Dó, mais fininho!": "k2-outro-do",
    "Repete comigo! Dó, ré, mi, fá, sol, lá, si! Quantas notas são? Sete!": "k2-repete-notas",
    "Ache o Dó! Toque no Dó no teclado.": "k2-ache-0",
    "Ache o Ré! Toque no Ré no teclado.": "k2-ache-1",
    "Ache o Mi! Toque no Mi no teclado.": "k2-ache-2",
    "Ache o Fá! Toque no Fá no teclado.": "k2-ache-3",
    "Ache o Sol! Toque no Sol no teclado.": "k2-ache-4",
    "Ache o Lá! Toque no Lá no teclado.": "k2-ache-5",
    "Ache o Si! Toque no Si no teclado.": "k2-ache-6"
    };
  function norm(t) { return String(t || '').replace(/\s+/g, ' ').trim(); }
  var BASE = (function () {
    var sc = document.currentScript || document.querySelector('script[src*="kids/kids.js"]');
    return sc ? sc.src.replace(/kids\.js(\?.*)?$/, 'voz/') : 'voz/';
  })();
  var hasVoice = typeof window.Audio === 'function';
  if (!hasVoice) root.classList.add('no-voz');
  var player = hasVoice ? new Audio() : null, unlocked = false, current = null;
  if (player) { player.preload = 'auto'; player.addEventListener('ended', function () { clearBtn(); }); player.addEventListener('error', function () { clearBtn(); }); }
  /* iPhone/iPad: libera o áudio no primeiro toque, pra falas que vêm depois de um tempinho também tocarem */
  function unlock() {
    if (unlocked || !player) return; unlocked = true;
    try { player.src = BASE + 'silencio.mp3';
      var pr = player.play(); if (pr && pr.catch) pr.catch(function () {});
    } catch (e) {}
  }
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach(function (ev) { document.addEventListener(ev, unlock, { capture: true, passive: true }); });

  function clearBtn() { if (current) { current.classList.remove('falando'); current = null; } }
  /* fala um texto; btn opcional (fica destacado enquanto fala) */
  function speak(text, btn) {
    var id = FALAS[norm(text)];
    if (!hasVoice || !id) { if (window.console && text) console.warn('Nido: fala sem áudio:', text); return false; }
    try {
      var wasMe = btn && btn === current;
      stopSpeak();
      if (wasMe) return true; // segundo toque = parar
      if (btn) { current = btn; btn.classList.add('falando'); }
      player.src = BASE + id + '.mp3';
      var pr = player.play(); if (pr && pr.catch) pr.catch(function () { clearBtn(); });
      return true;
    } catch (e) { clearBtn(); return false; }
  }
  function stopSpeak() { if (player) try { player.pause(); player.currentTime = 0; } catch (e) {} clearBtn(); }

  function bindOuvir(scope) {
    Array.prototype.forEach.call((scope || document).querySelectorAll('.btn-ouvir[data-fala]'), function (b) {
      if (b._kb) return; b._kb = true;
      b.addEventListener('click', function () { speak(b.getAttribute('data-fala'), b); });
    });
  }

  /* vídeo: mostra o pôster "em breve" até o arquivo carregar de verdade */
  function setupVideos() {
    Array.prototype.forEach.call(document.querySelectorAll('.k-video'), function (box) {
      var v = box.querySelector('video'), soon = box.querySelector('.soon');
      if (!v || !soon) return;
      function ready() { soon.hidden = true; v.setAttribute('controls', ''); }
      function missing() { soon.hidden = false; v.removeAttribute('controls'); }
      if (v.readyState >= 1) ready();
      v.addEventListener('loadedmetadata', ready);
      v.addEventListener('error', missing, true);
      var src = v.querySelector('source'); if (src) src.addEventListener('error', missing);
      soon.addEventListener('click', function () { speak('O vídeo dessa aula vai chegar em breve! Enquanto isso, vamos brincar aqui embaixo!'); });
    });
  }

  /* jogo de estrelas genérico.
     rounds: [{ say: 'texto falado', show: 'texto curto na tela', options: [{ e: '🐤', label: 'Agudo', ok: true, play: fn }] }]
     ou rounds com custom: fn(round, done(ok)) para jogos no teclado. */
  function StarGame(box, rounds, opts) {
    opts = opts || {};
    var qEl = box.querySelector('.g-q'), oEl = box.querySelector('.g-opts'), sEl = box.querySelector('.stars'), rep = box.querySelector('.g-repeat');
    var i = 0, stars = 0, busy = false;
    sEl.innerHTML = rounds.map(function () { return '<span>⭐</span>'; }).join('');
    function star() { var s = sEl.children[stars]; if (s) s.classList.add('got'); stars++; }
    function show() {
      busy = false; oEl.innerHTML = '';
      if (i >= rounds.length) {
        qEl.textContent = '';
        var NUM = ['', 'uma estrela', 'duas estrelas', 'três estrelas', 'quatro estrelas', 'cinco estrelas', 'seis estrelas', 'sete estrelas', 'oito estrelas', 'nove estrelas'];
        var msg = stars === rounds.length ? 'Parabéns! Você ganhou todas as estrelas!' : stars === 0 ? 'Muito bem! Vamos jogar de novo pra ganhar estrelas!' : 'Muito bem! Você ganhou ' + (NUM[stars] || stars + ' estrelas') + '!';
        oEl.innerHTML = '<div class="g-end"><span class="big">🏆</span>' + stars + ' ⭐</div>';
        var again = document.createElement('button'); again.type = 'button'; again.className = 'bigbtn'; again.style.minHeight = '70px'; again.style.width = '100%'; again.style.maxWidth = '320px'; again.textContent = '🔁 Jogar de novo';
        again.addEventListener('click', function () { i = 0; stars = 0; Array.prototype.forEach.call(sEl.children, function (x) { x.classList.remove('got'); }); show(); });
        var c = document.createElement('div'); c.className = 'center'; c.style.marginTop = '10px'; c.appendChild(again); oEl.appendChild(c);
        speak(msg); if (opts.onEnd) opts.onEnd(stars);
        return;
      }
      var R = rounds[i];
      qEl.textContent = R.show;
      speak(R.say);
      if (R.custom) { R.custom(R, answer); return; }
      var row = document.createElement('div'); row.className = 'big-row' + (R.options.length === 3 ? ' three' : '');
      R.options.forEach(function (o) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'bigbtn';
        b.innerHTML = '<span class="e" aria-hidden="true">' + o.e + '</span>' + o.label;
        b.addEventListener('click', function () {
          if (busy) return;
          if (o.play) o.play();
          if (o.ok) { b.classList.add('ok'); answer(true); }
          else { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); answer(false); }
        });
        row.appendChild(b);
      });
      oEl.appendChild(row);
    }
    var tries = 0;
    function answer(ok) {
      if (ok) {
        busy = true; if (tries === 0) star(); tries = 0;
        speak(['Isso! Muito bem!', 'Acertou!', 'Uau, que legal!', 'Parabéns!'][Math.floor(Math.random() * 4)]);
        setTimeout(function () { i++; show(); }, 1700);
      } else { tries++; speak('Quase! Tente de novo.'); }
    }
    if (rep) rep.addEventListener('click', function () { if (i < rounds.length) speak(rounds[i].say, rep); });
    var start = box.querySelector('.g-start');
    if (start) start.addEventListener('click', function () { start.parentNode.removeChild(start); box.querySelector('.g-play').hidden = false; show(); });
    else show();
  }

  document.addEventListener('visibilitychange', function () { if (document.hidden) stopSpeak(); });
  function init() { bindOuvir(); setupVideos(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.NidoKids = { speak: speak, stop: stopSpeak, bindOuvir: bindOuvir, StarGame: StarGame, hasVoice: hasVoice };
})();
