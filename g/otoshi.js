/* お年玉ページの下に貼りつく、勉強会への入口（2027-01-02 本人「ロイさんの申し込みを増やす施策を」）。1/4の21時と、100枠が埋まった時は出ない */
(function () {
  var END = Date.parse('2027-01-04T21:00:00+09:00');
  if (Date.now() > END || document.getElementById('kj-obi')) return;
  var LP = 'https://kajiyan.knowledge-force.app/lp/6f9a89ca-e961-416a-8ad4-6f3e13690a01';
  var roy = /[?&]from=roy(&|$)/.test(location.search);
  var url = LP + (roy ? '?from=roy' : '') + '#yoyaku';
  function put() {
    var h = document.createElement('div');
    h.id = 'kj-obi';
    h.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:45;margin:0;padding:0';
    var css = '*{box-sizing:border-box;margin:0;padding:0}a{display:flex;align-items:center;gap:10px;max-width:640px;margin:0 auto;padding:10px 12px calc(10px + env(safe-area-inset-bottom));text-decoration:none;color:#fff;font-family:"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP",Meiryo,sans-serif;background:linear-gradient(180deg,#b80f22,#7a0610);border-top:3px solid #f2c75c;box-shadow:0 -6px 20px rgba(60,0,6,.45)}'
      + '.t{flex:1;min-width:0;font-weight:800;line-height:1.4}.t small{display:block;font-size:12px;color:#ffe3a1;white-space:nowrap}.t b{display:block;font-size:15px;font-weight:900}.t i{font-style:normal;display:inline-block}'
      + '.b{flex:none;background:linear-gradient(180deg,#fff3c4,#f0bf45);color:#8a0715;font-weight:900;font-size:15px;line-height:1.25;text-align:center;border-radius:12px;padding:10px 12px;box-shadow:0 3px 0 #a8700f}';
    (h.attachShadow ? h.attachShadow({ mode: 'open' }) : h).innerHTML = '<style>' + css + '</style><a href="' + url + '" target="_blank" rel="noopener">'
      + '<span class="t"><small>1/3（日）・1/4（月）夜21時</small><b><i>お年玉の威力を</i><i>100倍にする勉強会</i></b></span>'
      + '<span class="b">申し込む ▶\uFE0E</span></a>';
    document.body.appendChild(h);
    document.body.style.paddingBottom = '96px';
    var s = document.createElement('style');
    s.textContent = '.totop{bottom:96px!important}.toast{bottom:100px!important}';
    document.head.appendChild(s);
    function full() {
      fetch('https://kajiayama.github.io/benkyokai/waku.json?t=' + Date.now()).then(function (r) { return r.json(); })
        .then(function (j) { h.style.display = (j.full == 1 || Date.now() > END) ? 'none' : ''; }).catch(function () {});
    }
    full(); setInterval(full, 60000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', put); else put();
})();
