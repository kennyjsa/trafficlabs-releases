// Tudo aqui é melhoria: sem script, a página segue completa e os links funcionam.

// Número da versão mais recente. Sem rede, fica o texto padrão.
fetch('https://api.github.com/repos/kennyjsa/trafficlabs-releases/releases/latest')
  .then(function (r) { return r.ok ? r.json() : null; })
  .then(function (d) {
    if (!d || !/^v?\d+(\.\d+)+$/.test(d.tag_name || '')) return;
    var note = document.getElementById('versao');
    var num = document.createElement('span');
    num.className = 'mono';
    num.textContent = d.tag_name.replace(/^v/, '');
    note.textContent = 'Versão atual: ';
    note.appendChild(num);
  })
  .catch(function () {});

// Captura ampliada na própria página, na imagem do tema em uso.
var zoom = document.getElementById('zoom');
if (zoom && typeof zoom.showModal === 'function') {
  // A imagem é criada aqui: sem script não há diálogo, e não sobra <img> vazio no HTML.
  var big = new Image(1120, 720);
  zoom.querySelector('.zoom-scroll').appendChild(big);
  document.querySelectorAll('a.shot').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      var thumb = a.querySelector('img');
      big.src = thumb.currentSrc || thumb.src;
      big.alt = thumb.alt;
      zoom.showModal();
    });
  });
  // Clique fora da imagem fecha.
  zoom.addEventListener('click', function (e) {
    if (e.target === zoom) zoom.close();
  });
}

// Marca no topo a seção que está sendo lida.
if ('IntersectionObserver' in window) {
  var links = {};
  document.querySelectorAll('.top nav a[href^="#"]').forEach(function (a) {
    links[a.getAttribute('href').slice(1)] = a;
  });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var link = links[en.target.id];
      if (!link) return;
      if (en.isIntersecting) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-40% 0px -59% 0px' });
  Object.keys(links).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) spy.observe(el);
  });
}

// Botão de copiar em cada comando.
if (navigator.clipboard) {
  document.querySelectorAll('.steps pre').forEach(function (pre) {
    var box = document.createElement('div');
    box.className = 'cmd';
    pre.parentNode.insertBefore(box, pre);
    box.appendChild(pre);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn copy';
    btn.textContent = 'Copiar';
    btn.setAttribute('aria-label', 'Copiar comando: ' + pre.textContent.trim());
    var timer;
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(pre.textContent.trim()).then(function () {
        btn.textContent = 'Copiado';
        btn.setAttribute('data-done', '');
        clearTimeout(timer);
        timer = setTimeout(function () {
          btn.textContent = 'Copiar';
          btn.removeAttribute('data-done');
        }, 1600);
      });
    });
    box.appendChild(btn);
  });
}
