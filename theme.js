/* Dark and light mode. Dark is the default. Light mode turns the black and white page over
   (the root filter keeps fixed and sticky parts working); photos are turned back so they look right. */
(function () {
  var KEY = 'loqsat-theme', root = document.documentElement;
  var saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  root.setAttribute('data-theme', saved === 'light' ? 'light' : 'dark');
  var css = 'html[data-theme="light"]{filter:invert(1);background:#000}' +
    'html[data-theme="light"] img,html[data-theme="light"] video,html[data-theme="light"] picture,html[data-theme="light"] .no-gl.globe-wrap{filter:invert(1) grayscale(1)}' +
    '.theme-toggle{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;padding:0;border-radius:999px;border:1px solid rgba(200,200,200,.35);background:transparent;color:inherit;cursor:pointer}' +
    '.theme-toggle:hover{border-color:rgba(230,230,230,.7)}.theme-toggle svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}' +
    '.theme-toggle .sun{display:none}html[data-theme="light"] .theme-toggle .sun{display:block}html[data-theme="light"] .theme-toggle .moon{display:none}' +
    '.nav-end{display:inline-flex;align-items:center;gap:10px}.theme-toggle.floating{position:fixed;right:16px;bottom:16px;z-index:9999;background:#0a0a0a}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function label() { return root.getAttribute('data-theme') === 'light' ? 'Switch to dark mode' : 'Switch to light mode'; }
  function mount() {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'theme-toggle'; b.setAttribute('aria-label', label()); b.title = label();
    b.innerHTML = '<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>' +
      '<svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    b.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next); try { localStorage.setItem(KEY, next); } catch (e) {}
      b.setAttribute('aria-label', label()); b.title = label();
    });
    var cta = document.querySelector('header.nav .container > .btn');
    if (cta) { var end = document.createElement('span'); end.className = 'nav-end'; cta.parentNode.insertBefore(end, cta); end.appendChild(b); end.appendChild(cta); }
    else { b.classList.add('floating'); document.body.appendChild(b); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
