/* Brand guidelines page: draws every logo with the website's own builder,
   lists the logo files, shows the island's five lands and six hours, the
   colours read live from tokens.css (with contrast), and the icon set. */
(function () {
  'use strict';
  var GG = window.GG, h = GG.h;
  var css = getComputedStyle(document.documentElement);
  function token(name) { return css.getPropertyValue(name).trim(); }

  var BRANCHES = [
    ['group', 'GROUP', 'GHANSHYAM GROUP'],
    ['silica-sand', 'SILICA SAND', 'Ghanshyam Silica Sand'],
    ['kaolin', 'KAOLIN', 'Ghanshyam Kaolin'],
    ['minerals', 'MINERALS', 'Ghanshyam Minerals'],
    ['processors', 'PROCESSORS', 'Ghanshyam Processors'],
    ['farm-house', 'FARM HOUSE', 'Ghanshyam Farm House']
  ];

  /* logos placed in the markup */
  document.querySelectorAll('[data-logo]').forEach(function (el) {
    var logo = GG.logo({ label: el.getAttribute('data-logo'), layout: el.getAttribute('data-layout') || 'stacked' });
    if (el.hasAttribute('data-clear')) logo.style.setProperty('--lw', 'var(--cl)');
    if (el.getAttribute('data-size')) logo.style.setProperty('--lw', el.getAttribute('data-size') + 'px');
    if (el.tagName === 'A') { logo.removeAttribute('role'); logo.setAttribute('aria-hidden', 'true'); }
    el.appendChild(logo);
  });

  /* the family, light and reversed */
  function family(target) {
    BRANCHES.forEach(function (b) {
      var logo = GG.logo({ label: b[1], name: b[2] });
      logo.style.setProperty('--lw', 'min(250px, 62vw)');
      target.appendChild(h('li', { class: 'bg-family__item' }, logo));
    });
  }
  family(document.querySelector('[data-family]'));
  family(document.querySelector('[data-family-dark]'));

  /* the seal and the small marks */
  var marks = document.querySelector('[data-marks]');
  function markItem(art, name, note) {
    return h('li', { class: 'bg-mark' },
      h('span', { class: 'bg-mark__art' }, art),
      h('strong', null, name),
      h('span', { class: 'bg-mark__note' }, note));
  }
  function icon(src, size, alt) { return h('img', { src: src, width: size, height: size, alt: alt, loading: 'lazy' }); }
  var seal = GG.seal();
  seal.setAttribute('role', 'img');
  seal.removeAttribute('aria-hidden');
  seal.setAttribute('aria-label', 'The GHANSHYAM GROUP monogram seal');
  seal.style.width = seal.style.height = '120px';
  marks.appendChild(markItem(seal, 'The seal', 'Round places, stamps, the end of the journey line'));
  var darkSeal = h('span', { class: 'bg-mark__dark' }, (function () { var s = GG.seal(); s.style.width = s.style.height = '88px'; return s; })());
  marks.appendChild(markItem(darkSeal, 'On dark', 'It keeps its own colours on any surface'));
  marks.appendChild(markItem(h('span', { class: 'bg-mark__row' },
    icon('assets/img/brand/favicon.svg', 48, 'The browser icon at 48 pixels'),
    icon('assets/img/brand/favicon.svg', 32, 'The browser icon at 32 pixels'),
    icon('assets/img/brand/favicon.svg', 16, 'The browser icon at 16 pixels')), 'Browser icon', 'The G on deep emerald, sharp down to 16 px'));
  marks.appendChild(markItem(icon('assets/img/brand/icon-192.png', 96, 'The phone home screen icon'), 'Phone icon', 'A full square: the phone rounds the corners'));

  /* downloads */
  var dl = document.querySelector('[data-downloads]');
  var files = BRANCHES.map(function (b) { return ['ghanshyam-' + b[0], b[2]]; })
    .concat([['ghanshyam-group-horizontal', 'Group, horizontal'], ['ghanshyam-mark', 'The mark on its own']]);
  files.forEach(function (f) {
    var base = 'assets/img/brand/' + f[0];
    dl.appendChild(h('li', { class: 'bg-dl' },
      h('span', { class: 'bg-dl__name' }, f[1]),
      h('span', { class: 'bg-dl__links' },
        h('a', { class: 'link', href: base + '.svg', download: '' }, 'SVG'),
        h('a', { class: 'link', href: base + '.png', download: '' }, 'PNG'),
        h('a', { class: 'link', href: base + '-white.svg', download: '' }, 'SVG, reversed'),
        h('a', { class: 'link', href: base + '-white.png', download: '' }, 'PNG, reversed'))));
  });
  dl.appendChild(h('li', { class: 'bg-dl' },
    h('span', { class: 'bg-dl__name' }, 'The seal'),
    h('span', { class: 'bg-dl__links' },
      h('a', { class: 'link', href: 'assets/img/brand/ghanshyam-seal.svg', download: '' }, 'SVG'),
      h('a', { class: 'link', href: 'assets/img/brand/ghanshyam-seal.png', download: '' }, 'PNG'))));

  /* the don'ts, drawn from the real logo */
  var donts = [
    ['Recolour any part', function (l) {
      ['--logo-ink', '--logo-ink-light', '--logo-ink-deep', '--logo-label'].forEach(function (t) { l.style.setProperty(t, '#7E5F4A'); });
      ['--logo-wave', '--logo-wave-light', '--logo-wave-deep'].forEach(function (t) { l.style.setProperty(t, '#C2410C'); });
    }],
    ['Stretch or squash it', function (l) { l.style.transform = 'scaleX(1.35)'; }],
    ['Rotate it', function (l) { l.style.transform = 'rotate(-12deg)'; }],
    ['Change the label typeface', function (l) { l.querySelector('.logo__label b').style.cssText = 'font-family:Georgia,serif;font-style:italic;letter-spacing:0.05em;margin-right:0'; }],
    ['Add shadows or effects', function (l) { l.style.filter = 'drop-shadow(4px 6px 3px rgba(0,0,0,.45))'; }],
    ['Place it on a busy picture', null, true]
  ];
  var dt = document.querySelector('[data-donts]');
  donts.forEach(function (d) {
    var logo = GG.logo({ label: 'SILICA SAND', layout: 'compact' });
    logo.style.setProperty('--lw', '120px');
    logo.removeAttribute('role');
    logo.setAttribute('aria-hidden', 'true');
    if (d[1]) d[1](logo);
    dt.appendChild(h('li', null, h('span', { class: 'bg-dont__art' + (d[2] ? ' bg-dont__art--busy' : '') }, logo), h('span', null, d[0])));
  });

  /* contrast helper */
  function lum(hex) {
    hex = hex.replace('#', '');
    var rgb = [0, 2, 4].map(function (i) { return parseInt(hex.substr(i, 2), 16) / 255; });
    var f = function (v) { return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(rgb[0]) + 0.7152 * f(rgb[1]) + 0.0722 * f(rgb[2]);
  }
  function ratio(a, b) {
    var x = lum(a), y = lum(b);
    return ((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(1);
  }
  function swatch(name, varName, role, against, againstName) {
    var hex = token(varName);
    return h('li', { class: 'bg-swatch', style: { '--c': hex, '--on': lum(hex) > .32 ? '#0A2A32' : '#FFFFFF' } },
      h('span', { class: 'bg-swatch__chip' }, h('span', { class: 'bg-swatch__hex' }, hex.toUpperCase())),
      h('span', { class: 'bg-swatch__name' }, name),
      role ? h('span', { class: 'bg-swatch__role' }, role) : null,
      against ? h('span', { class: 'bg-swatch__role' }, ratio(hex, token(against)) + ':1 on ' + againstName) : null);
  }
  function fill(q, list, make) { var el = document.querySelector(q); list.forEach(function (x) { el.appendChild(make(x)); }); }

  fill('[data-logo-colours]', [
    ['Emerald', '--logo-ink', 'The G, the GHANSHYAM wordmark and the label'],
    ['Gold', '--logo-wave', 'The sand wave, the rules and the peaks in the A'],
    ['Deep Gold', '--logo-tag-gold', 'The gold words of the tagline'],
    ['Quartz White', '--logo-ink-rev', 'Reversed: G, wordmark and label'],
    ['Gold, lifted', '--logo-wave-rev', 'Reversed: wave, rules and gold words']
  ], function (s) { return swatch(s[0], s[1], s[2]); });

  fill('[data-swatches]', [
    ['Salt', '--salt', 'The page'],
    ['Salt, shaded', '--salt-2', 'A quieter band of the page'],
    ['Ink', '--ink', 'Headlines and text', '--salt', 'Salt'],
    ['Ink, softer', '--ink-2', 'Supporting text', '--salt', 'Salt'],
    ['Emerald', '--emerald', 'The one main button, links and focus', '--salt', 'Salt'],
    ['Gold', '--gold', 'A thin line under the thing you are looking at'],
    ['Gold, bright', '--gold-bright', 'The chosen flag on the land, focus at night'],
    ['Night', '--night', 'The same desert after dark'],
    ['Mint', '--mint', 'Emerald, lifted for the night', '--night', 'Night'],
    ['Dawn', '--dawn', 'The warm edge of the morning sky']
  ], function (s) { return swatch(s[0], s[1], s[2], s[3], s[4]); });

  fill('[data-tints]', [['Silica Sand', '--tint-silica'], ['Kaolin', '--tint-kaolin'], ['Minerals', '--tint-minerals'], ['Processors', '--tint-processors'], ['Farm House', '--tint-farm']], function (t) { return swatch(t[0], t[1]); });
  fill('[data-strata]', [['White silica', '--stratum-1'], ['Cream kaolin', '--stratum-2'], ['Pink feldspar', '--stratum-3'], ['Grey stone', '--stratum-4'], ['Olive topsoil', '--stratum-5']], function (t) { return swatch(t[0], t[1]); });

  /* the island: five pieces of land, six hours */
  fill('[data-lands]', [['silica', 'Silica Sand'], ['kaolin', 'Kaolin'], ['minerals', 'Minerals'], ['processors', 'Processors'], ['farm', 'Farm House']], function (l) {
    return h('li', null, h('img', { src: 'assets/img/land/' + l[0] + '-960.webp', srcset: 'assets/img/land/' + l[0] + '-480.webp 480w, assets/img/land/' + l[0] + '-960.webp 960w', sizes: '(max-width: 760px) 46vw, 20vw', width: 960, height: 720, alt: 'The land of Ghanshyam ' + l[1], loading: 'lazy' }), h('span', null, l[1]));
  });
  fill('[data-hours]', [['dawn', 'Dawn', 'The home page'], ['morning', 'Morning', 'Silica Sand'], ['noon', 'Noon', 'Kaolin'], ['sunset', 'Sunset', 'Minerals'], ['night', 'Night', 'Processors'], ['sunrise', 'Sunrise', 'Farm House']], function (l) {
    return h('li', null, h('img', { src: 'assets/img/world/hour-' + l[0] + '.webp', width: 960, height: 640, alt: '', loading: 'lazy' }), h('strong', null, l[1]), h('span', null, l[2]));
  });

  /* icon set */
  var icons = document.querySelector('[data-icons]');
  Object.keys(GG.ICONS).forEach(function (name) {
    icons.appendChild(h('li', { class: 'bg-icon' }, GG.icon(name), h('span', null, name)));
  });

  requestAnimationFrame(function () { document.body.classList.add('is-ready'); });
})();
