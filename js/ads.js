/* Google AdSense loader. Settings are in js/config.js */
(function () {
  var C = window.SITE || {}, id = C.ADSENSE_CLIENT || "", slots = C.ADSENSE_SLOTS || {};
  var ready = /^ca-pub-\d{10,}$/.test(id);
  if (!ready) { document.body.classList.add("no-ads"); return; }
  var s = document.createElement("script");
  s.async = true; s.crossOrigin = "anonymous";
  s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + id;
  document.head.appendChild(s);
  var boxes = document.querySelectorAll(".ad-box[data-ad]"), any = false;
  boxes.forEach(function (box) {
    var slot = slots[box.dataset.ad];
    var wrap = box.parentElement;
    if (!slot || getComputedStyle(wrap).display === "none") { if (!slot) wrap.style.display = "none"; return; }
    var ins = document.createElement("ins");
    ins.className = "adsbygoogle"; ins.style.display = "block";
    ins.setAttribute("data-ad-client", id); ins.setAttribute("data-ad-slot", slot);
    if (box.dataset.ad === "side") { ins.style.width = "300px"; ins.style.height = "600px"; }
    else { ins.setAttribute("data-ad-format", "auto"); ins.setAttribute("data-full-width-responsive", "true"); }
    box.appendChild(ins); any = true;
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  });
})();
