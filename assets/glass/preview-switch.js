/* =====================================================================
   Preview-only scheme switcher — Neon (built-in) ⇄ Mine (mine.css).
   Remove this file and its <script> tag from the HTML files when you no
   longer need the floating pill; the site then always uses the scheme
   already set on <html data-theme="...">.
   Saves the choice in localStorage under "nhung-glass-scheme".
   ===================================================================== */
(function () {
  var KEY = 'nhung-glass-scheme';
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'neon' || saved === 'mine') root.dataset.theme = saved;

  function build() {
    if (document.getElementById('gk-preview-switch')) return;
    var box = document.createElement('div');
    box.id = 'gk-preview-switch';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Preview colour scheme');
    box.style.cssText = [
      'position:fixed', 'left:16px', 'bottom:16px', 'z-index:60',
      'display:flex', 'align-items:center', 'gap:2px', 'padding:3px',
      'border-radius:999px', 'background:var(--gk-glass)',
      'border:1px solid var(--gk-glass-edge)',
      '-webkit-backdrop-filter:blur(var(--gk-blur)) saturate(var(--gk-saturate))',
      'backdrop-filter:blur(var(--gk-blur)) saturate(var(--gk-saturate))',
      'box-shadow:var(--gk-shadow-sm)',
      'font-family:var(--gk-font)', 'font-size:11px', 'font-weight:700',
      'letter-spacing:.02em', 'line-height:1'
    ].join(';');

    ['neon', 'mine'].forEach(function (name) {
      var b = document.createElement('button');
      b.type = 'button';
      b.dataset.gkTheme = name;
      b.textContent = name === 'neon' ? 'Neon' : 'Mine';
      b.style.cssText = [
        'appearance:none', 'border:0', 'cursor:pointer',
        'padding:7px 12px', 'border-radius:999px',
        'font:inherit', 'letter-spacing:inherit',
        'color:var(--gk-ink-2)', 'background:transparent',
        'transition:background .18s ease, color .18s ease'
      ].join(';');
      box.appendChild(b);
    });

    box.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-gk-theme]');
      if (!btn) return;
      var name = btn.getAttribute('data-gk-theme');
      root.dataset.theme = name;
      try { localStorage.setItem(KEY, name); } catch (err) {}
      paint();
    });

    document.body.appendChild(box);
    paint();

    function paint() {
      var active = root.dataset.theme === 'mine' ? 'mine' : 'neon';
      box.querySelectorAll('button[data-gk-theme]').forEach(function (b) {
        var on = b.getAttribute('data-gk-theme') === active;
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.style.background = on ? 'var(--gk-accent)' : 'transparent';
        b.style.color = on ? 'var(--gk-accent-ink)' : 'var(--gk-ink-2)';
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
