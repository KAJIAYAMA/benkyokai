/* 特典ページの一番下に出す、勉強会の案内（12/27 本人の指示）。1/4の22時を過ぎると自動で消える */
(function () {
  var me = document.currentScript, B = 'https://kajiayama.github.io/benkyokai/g/';
  if (Date.now() > Date.parse('2027-01-04T22:00:00+09:00') || document.getElementById('kj-benkyokai')) return;
  var url = B + (me && me.getAttribute('data-from') === 'roy' ? '?r=roy' : '');
  function put() {
    var h = document.createElement('div');
    h.id = 'kj-benkyokai';
    h.style.cssText = 'display:block;clear:both;position:relative;z-index:1;width:100%;flex:0 0 100%;grid-column:1/-1;margin:0;padding:0;background:#160a08';
    var css = '*{box-sizing:border-box;margin:0;padding:0}.w{max-width:640px;margin:0 auto;padding:0 0 46px;text-align:center;color:#fff;font-family:"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP",Meiryo,sans-serif;font-weight:700;letter-spacing:0;line-height:1.6}'
      + 'a{color:#fff;text-decoration:none}img{display:block;width:100%;height:auto}.x{font-size:17px;padding:10px 20px 0;line-height:1.75}.x span{display:inline-block}.r{font-size:17px;color:#ffd58f;padding:16px 16px 0;font-weight:800}'
      + '.b{display:block;margin:14px 18px 0;padding:21px 8px 20px;border-radius:60px;font-size:20px;font-weight:900;line-height:1.25;background:linear-gradient(180deg,#ff9a6b,#f0573f);box-shadow:0 0 26px rgba(255,150,90,.7),inset 0 2px 0 rgba(255,255,255,.55);animation:p 1.6s ease-in-out infinite}'
      + '.s{font-size:15px;padding:16px 16px 0;color:#ffe9c9}@keyframes p{50%{transform:scale(1.03)}}@media(prefers-reduced-motion:reduce){.b{animation:none}}@media print{.b{animation:none}}';
    var a = '<a href="' + url + '" target="_blank" rel="noopener"';
    (h.attachShadow ? h.attachShadow({ mode: 'open' }) : h).innerHTML = '<style>' + css + '</style><div class="w">'
      + a + '><img src="' + B + 'saigo_v1.jpg" width="1080" height="1080" alt="この特典の威力を100倍にする、勉強会を開催"></a>'
      + '<p class="x"><span>もらって終わりにしない。</span><span>AIを使いこなして、</span><span>月30万円を自動化する勉強会です。</span></p>'
      + '<p class="r">⚠️ 申し込みが殺到しています</p>' + a + ' class="b">プレミアム講義を受け取る ▶\uFE0E</a>'
      + '<p class="s">2日とも参加した方に、30大特典</p></div>';
    document.body.appendChild(h);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', put); else put();
})();
