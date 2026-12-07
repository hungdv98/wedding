/* Thiệp cưới: mã dùng chung cho nha-trai.html và nha-gai.html.
   Bên nào được chọn bởi thuộc tính data-side trên <body> ("groom" hoặc "bride"). */
(function(){
"use strict";
var C = window.INVITE;
var sideKey = document.body.getAttribute("data-side") === "bride" ? "bride" : "groom";
if(!C || !C.sides || !C.sides[sideKey]){ document.body.textContent = "Thiếu config.js hoặc thiếu mục sides." + sideKey + " trong config.js."; return; }
var S = C.sides[sideKey], otherKey = sideKey === "groom" ? "bride" : "groom", P = C.photos || {};

/* ---------- Hình vẽ (SVG tự vẽ): cúc trắng, hoa năm cánh, lá ---------- */
function ring(n, fn){ var s = ""; for(var i = 0; i < n; i++) s += fn((i * 360 / n).toFixed(1)); return s; }
function leafAt(x, y, r, k, fill, o){ return '<path d="M0 0C14-20 46-22 64 0C46 16 14 16 0 0Z" transform="translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + k + ')" fill="' + fill + '"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
function use(id, x, y, w){ return '<use href="#' + id + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '"/>'; }
var ART = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">'
+ '<symbol id="daisy" viewBox="-50 -50 100 100"><g fill="#fff" stroke="#D8D4CB" stroke-width=".9">' + ring(14, function(a){ return '<ellipse cy="-27" rx="6.6" ry="19" transform="rotate(' + a + ')"/>'; }) + '</g><circle r="11" fill="#E9B949"/><circle r="6.5" fill="#D9A02E"/></symbol>'
+ '<symbol id="flower5" viewBox="-50 -50 100 100"><g fill="#fff" stroke="#E4DFD6">' + ring(5, function(a){ return '<ellipse cy="-23" rx="16" ry="23" transform="rotate(' + a + ')"/>'; }) + '</g><circle r="7.5" fill="#EFCB5B"/><g fill="#D9A02E">' + ring(7, function(a){ return '<circle cy="-11" r="1.6" transform="rotate(' + a + ')"/>'; }) + '</g></symbol>'
+ '<symbol id="blossoms" viewBox="0 0 200 260"><g opacity=".88"><path d="M-4-6C40 40 62 110 52 232" stroke="#8C7B5E" stroke-width="2.5" fill="none" opacity=".45"/>'
+   leafAt(28, 22, 52, 1.55, "#A9C18F", .7) + leafAt(86, 10, 78, 1.25, "#BFD0A8", .7) + leafAt(6, 104, 64, 1.6, "#9DB884", .65) + leafAt(58, 150, 98, 1.35, "#B7CBA0", .6) + leafAt(124, 34, 24, 1.05, "#C9D8B6", .7) + leafAt(22, 188, 84, 1.15, "#C9D8B6", .55)
+   '<ellipse cx="152" cy="20" rx="7" ry="11" fill="#F6F4EE" stroke="#E4DFD6" transform="rotate(30 152 20)"/><ellipse cx="96" cy="176" rx="6" ry="10" fill="#F6F4EE" stroke="#E4DFD6" transform="rotate(-20 96 176)"/>'
+   use("flower5", 28, 52, 96) + use("flower5", 104, 44, 62) + use("flower5", 6, 10, 58) + '</g></symbol>'
+ '<symbol id="sprig" viewBox="0 0 160 220"><path d="M80 220C78 170 60 120 48 66M80 220C86 160 100 112 114 80M80 220C80 180 86 150 86 128M80 220C74 190 40 160 26 140" stroke="#5C7A4C" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
+   leafAt(72, 178, -150, .5, "#6E8E5C") + leafAt(88, 172, -30, .5, "#6E8E5C") + leafAt(68, 142, -160, .42, "#86A374")
+   use("daisy", 10, 26, 78) + use("daisy", 86, 50, 58) + use("daisy", 66, 106, 42) + use("daisy", 8, 122, 36) + '</symbol>'
+ '<symbol id="posy" viewBox="0 0 120 100">' + leafAt(16, 72, -150, .7, "#6E8E5C") + leafAt(98, 78, -20, .6, "#6E8E5C") + leafAt(60, 96, -90, .6, "#86A374")
+   use("daisy", 16, 24, 56) + use("daisy", 58, 32, 50) + use("daisy", 38, 4, 46) + '</symbol>'
+ '<symbol id="lf" viewBox="0 0 64 40"><path d="M0 22C14 2 46 0 64 22C46 38 14 38 0 22Z" fill="currentColor"/><path d="M4 22H58" stroke="rgba(0,0,0,.25)" fill="none"/></symbol>'
+ '<symbol id="heart" viewBox="0 0 24 24"><path d="M12 21C5 15.500 2 12.200 2 8.500 2 5.900 4 4 6.500 4c1.700 0 3.400.900 4.500 2.500C12.100 4.900 13.800 4 15.500 4 18 4 20 5.900 20 8.500c0 3.700-3 7-8 12.500z" fill="currentColor"/></symbol>'
+ '</svg>';

var PAGE = ''
+ '<div class="cover" id="cover"><div class="cv-card">'
+   '<svg class="cv-fl tl" aria-hidden="true"><use href="#blossoms"/></svg><svg class="cv-fl br" aria-hidden="true"><use href="#blossoms"/></svg>'
+   '<div class="cv-heart" aria-hidden="true"><svg><use href="#heart"/></svg></div>'
+   '<p class="cv-names"><b data-t="first.name"></b><span>&amp;</span><b data-t="second.name"></b></p>'
+   '<div class="cv-div" aria-hidden="true"><svg><use href="#heart"/></svg></div>'
+   '<p class="cv-date" data-t="dateComma"></p>'
+   '<p class="cv-kinh">Kính mời</p>'
+   '<p class="cv-guest" data-t="guest"></p>'
+   '<p class="cv-sub">đến dự buổi tiệc chung vui cùng gia đình</p>'
+   '<button class="pill" id="open" type="button">Mở thiệp</button>'
+ '</div></div>'
+ '<button class="music" id="music" type="button" aria-label="Nhạc nền" aria-pressed="false" hidden>'
+   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>'
+ '</button><audio id="bgm" loop preload="none"></audio>'
+ '<main class="card" id="card">'
+   '<section class="sec hero">'
+     '<div class="env" aria-hidden="true">'
+       '<div class="env-shadow"></div><div class="env-flap"></div>'
+       '<div class="env-ph a"></div><div class="env-ph b"></div>'
+       '<div class="env-front"></div>'
+       '<div class="env-seal"><span data-t="mono"></span></div>'
+       '<svg class="env-sprig"><use href="#sprig"/></svg><svg class="env-posy"><use href="#posy"/></svg>'
+     '</div>'
+     '<h1 tabindex="-1"><span data-t="first.name"></span> &amp; <span data-t="second.name"></span></h1>'
+     '<p class="hero-date" data-t="dateDots"></p>'
+     '<a class="cue" href="#lich" aria-label="Xem tiếp nội dung thiệp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></a>'
+   '</section>'
+   '<section class="panel calp" id="lich">'
+     '<div class="calp-left" id="calp-left"><span data-t="dowName"></span><b data-t="day"></b><span class="clock" data-t="clock"></span></div>'
+     '<div><p class="calp-month" data-t="monthDot"></p><div class="cal" id="cal" aria-hidden="true"></div></div>'
+   '</section>'
+   '<section class="sec invite">'
+     '<p class="caps">Trân trọng kính mời</p>'
+     '<p class="script guest" data-t="guest"></p>'
+     '<p class="caps" data-t="attend"></p>'
+     '<div class="duo"><span class="script n1" data-t="first.name"></span><span class="script amp" aria-hidden="true">&amp;</span><span class="script n2" data-t="second.name"></span></div>'
+     '<div class="portraits" id="portraits" hidden></div>'
+     '<p class="quote" id="quote" data-t="quote"></p>'
+   '</section>'
+   '<section class="sec fams">'
+     '<div><h3 data-t="hostFam.label"></h3><p data-t="hostFam.father"></p><p data-t="hostFam.mother"></p><p class="addr" data-t="hostFam.address"></p></div>'
+     '<div><h3 data-t="otherFam.label"></h3><p data-t="otherFam.father"></p><p data-t="otherFam.mother"></p><p class="addr" data-t="otherFam.address"></p></div>'
+   '</section>'
+   '<section class="panel evp">'
+     '<h2 data-t="event.title"></h2>'
+     '<p class="at">Vào lúc</p>'
+     '<p class="time" data-t="timeDow"></p>'
+     '<p class="date" data-t="dateSpaced"></p>'
+     '<p class="lunar" data-t="lunar"></p>'
+     '<p class="venue" data-t="venue.name"></p>'
+     '<p class="addr" data-t="venue.address"></p>'
+     '<p class="acts"><a class="pill light" id="dir" target="_blank" rel="noopener">Xem chỉ đường</a><a class="pill line" id="ics" download="le-cuoi.ics">Lưu vào lịch</a></p>'
+     '<a class="gcal" id="gcal" target="_blank" rel="noopener">hoặc mở bằng Google Calendar</a>'
+     '<iframe class="map" id="map" title="Bản đồ địa điểm tổ chức" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>'
+   '</section>'
+   '<section class="sec">'
+     '<h2 class="album-h">Album cưới</h2>'
+     '<div class="album" id="album"></div>'
+   '</section>'
+   '<section class="sec thanks">'
+     '<svg viewBox="0 0 120 100" aria-hidden="true"><use href="#posy"/></svg>'
+     '<p class="wish">Sự hiện diện của Quý khách là niềm vinh hạnh cho gia đình chúng tôi</p>'
+     '<p class="script" data-t="closing"></p>'
+   '</section>'
+ '</main>'
+ '<dialog class="box" id="box" aria-label="Xem ảnh">'
+   '<button class="x" type="button" data-close aria-label="Đóng">×</button>'
+   '<button class="pv" type="button" aria-label="Ảnh trước">‹</button><button class="nx" type="button" aria-label="Ảnh sau">›</button>'
+   '<img id="box-img" alt="" draggable="false"><p class="count" id="box-count" aria-live="polite"></p>'
+ '</dialog>';
/* Chuỗi tĩnh do chính file này định nghĩa; mọi giá trị từ config và URL được gán bằng textContent ở dưới. */
document.body.insertAdjacentHTML("beforeend", ART + PAGE);

var $ = function(s, r){ return (r || document).querySelector(s); };
var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var pad = function(n){ return String(n).padStart(2, "0"); };
var el = function(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; };
var photo = function(src, alt){ var im = el("img"); im.src = src; im.alt = alt || ""; im.loading = "lazy"; im.decoding = "async"; return im; };
var reduced = window.matchMedia("(prefers-reduced-motion:reduce)").matches;

/* ---------- Ngày giờ (luôn theo giờ ghi trong config, không theo múi giờ người xem) ---------- */
var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(S.event.datetime) || [];
var Y = +m[1], M = +m[2], D = +m[3], hh = +m[4], mi = +m[5];
var DOW = ["Chủ nhật","Thứ hai","Thứ ba","Thứ tư","Thứ năm","Thứ sáu","Thứ bảy"];
var dow = new Date(Date.UTC(Y, M - 1, D)).getUTCDay();
var start = new Date(S.event.datetime).getTime();

/* Âm lịch Việt Nam (thuật toán Hồ Ngọc Đức, múi giờ +7) */
function jd(d, mo, y){ var a = Math.floor((14 - mo) / 12); y = y + 4800 - a; mo = mo + 12 * a - 3;
  return d + Math.floor((153 * mo + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045; }
function newMoon(k){ var T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = Math.PI / 180;
  var J = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
  var Ms = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  var Mp = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  var F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  var c = (0.1734 - 0.000393 * T) * Math.sin(Ms * dr) + 0.0021 * Math.sin(2 * dr * Ms) - 0.4068 * Math.sin(Mp * dr) + 0.0161 * Math.sin(2 * dr * Mp)
    - 0.0004 * Math.sin(3 * dr * Mp) + 0.0104 * Math.sin(2 * dr * F) - 0.0051 * Math.sin(dr * (Ms + Mp)) - 0.0074 * Math.sin(dr * (Ms - Mp))
    + 0.0004 * Math.sin(dr * (2 * F + Ms)) - 0.0004 * Math.sin(dr * (2 * F - Ms)) - 0.0006 * Math.sin(dr * (2 * F + Mp))
    + 0.0010 * Math.sin(dr * (2 * F - Mp)) + 0.0005 * Math.sin(dr * (2 * Mp + Ms));
  var dt = T < -11 ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3 : -0.000278 + 0.000265 * T + 0.000262 * T2;
  return Math.floor(J + c - dt + 0.5 + 7 / 24); }
function sunLong(j){ var T = (j - 2451545.5 - 7 / 24) / 36525, T2 = T * T, dr = Math.PI / 180;
  var Ms = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2, L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  var L = (L0 + (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * Ms) + (0.019993 - 0.000101 * T) * Math.sin(2 * dr * Ms) + 0.000290 * Math.sin(3 * dr * Ms)) * dr;
  L = L - Math.PI * 2 * Math.floor(L / (Math.PI * 2)); return Math.floor(L / Math.PI * 6); }
function month11(y){ var k = Math.floor((jd(31, 12, y) - 2415021) / 29.530588853), nm = newMoon(k); return sunLong(nm) >= 9 ? newMoon(k - 1) : nm; }
function leapOffset(a11){ var k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5), last, i = 1, arc = sunLong(newMoon(k + i));
  do { last = arc; i++; arc = sunLong(newMoon(k + i)); } while(arc !== last && i < 14); return i - 1; }
function toLunar(d, mo, y){ var n = jd(d, mo, y), k = Math.floor((n - 2415021.076998695) / 29.530588853), ms = newMoon(k + 1);
  if(ms > n) ms = newMoon(k);
  var a11 = month11(y), b11 = a11, ly;
  if(a11 >= ms){ ly = y; a11 = month11(y - 1); } else { ly = y + 1; b11 = month11(y + 1); }
  var diff = Math.floor((ms - a11) / 29), leap = 0, lm = diff + 11;
  if(b11 - a11 > 365){ var lo = leapOffset(a11); if(diff >= lo){ lm = diff + 10; if(diff === lo) leap = 1; } }
  if(lm > 12) lm -= 12; if(lm >= 11 && diff < 4) ly -= 1;
  return { d: n - ms + 1, m: lm, y: ly, leap: leap }; }
function lunarLine(){ if(S.event.lunarText) return S.event.lunarText;
  var L = toLunar(D, M, Y), can = ["Giáp","Ất","Bính","Đinh","Mậu","Kỷ","Canh","Tân","Nhâm","Quý"][(L.y + 6) % 10],
      chi = ["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"][(L.y + 8) % 12];
  return "Tức ngày " + L.d + " tháng " + L.m + (L.leap ? " nhuận" : "") + " năm " + can + " " + chi; }

/* ---------- Đổ nội dung: con của nhà mời đứng trước, nhà mời đứng bên trái ---------- */
var first = C[sideKey], second = C[otherKey];
var guest = (new URLSearchParams(location.search).get("to") || "").trim().slice(0, 60) || C.defaultGuest;
var initial = function(name){ var w = String(name).trim().split(/\s+/).pop() || ""; return w.charAt(0).toUpperCase(); };
var view = {
  first: first, second: second, guest: guest, event: S.event, venue: S.venue, closing: C.closing, quote: C.quote,
  hostFam: C.families[sideKey], otherFam: C.families[otherKey],
  mono: C.monogram || initial(first.name) + " " + initial(second.name),
  attend: "tham dự tiệc mừng " + S.event.title.toLowerCase() + " của",
  dateComma: D + " tháng " + M + ", " + Y,
  dateDots: pad(D) + "." + pad(M) + "." + Y,
  dateSpaced: pad(D) + " . " + pad(M) + " . " + Y,
  monthDot: "Tháng " + M + "." + Y,
  clock: pad(hh) + ":" + pad(mi),
  timeDow: pad(hh) + " : " + pad(mi) + " , " + DOW[dow],
  dowName: DOW[dow], day: pad(D), lunar: lunarLine()
};
$$("[data-t]").forEach(function(n){
  var v = n.getAttribute("data-t").split(".").reduce(function(o, k){ return o == null ? o : o[k]; }, view);
  if(v == null || v === "") n.hidden = true; else n.textContent = v;
});
document.title = "Thiệp cưới " + first.name + " & " + second.name;

/* Ảnh tuỳ chọn (mục photos trong config.js). Không có ảnh thì dùng hình vẽ thay thế. */
(function(){
  var env = P.envelope || [];
  $$(".env-ph").forEach(function(box, i){
    if(env[i]) box.appendChild(photo(env[i]));
    else { box.classList.add("blank"); box.innerHTML = '<svg viewBox="-50 -50 100 100"><use href="#daisy"/></svg>'; } });
  if(P.calendar){ var left = $("#calp-left"); left.textContent = ""; left.classList.add("photo"); left.appendChild(photo(P.calendar, "Ảnh cưới")); }
  var a = P[sideKey], b = P[otherKey];
  if(a && b){ var box = $("#portraits"), strip = el("div", "strip"); box.hidden = false;
    box.appendChild(photo(a, first.name)); if(C.quote) strip.appendChild(el("p", "", C.quote)); box.appendChild(strip); box.appendChild(photo(b, second.name));
    $("#quote").hidden = true; }
})();

/* Lịch tháng, tuần bắt đầu từ thứ hai */
(function(){ var cal = $("#cal"); ["T2","T3","T4","T5","T6","T7","CN"].forEach(function(t){ cal.appendChild(el("div", "dow", t)); });
  var lead = (new Date(Date.UTC(Y, M - 1, 1)).getUTCDay() + 6) % 7, days = new Date(Date.UTC(Y, M, 0)).getUTCDate(), i;
  for(i = 0; i < lead; i++) cal.appendChild(el("div"));
  for(i = 1; i <= days; i++) cal.appendChild(el("div", i === D ? "on" : "", i)); })();

/* Lưu vào lịch: file .ics cho lịch của máy, và liên kết Google Calendar */
(function(){ if(isNaN(start)) { $("#ics").hidden = true; $("#gcal").hidden = true; return; }
  var end = start + (S.event.hours || 3) * 3600000, where = S.venue.name + ", " + S.venue.address, what = S.event.title + " " + first.name + " & " + second.name;
  var stamp = function(ms){ return new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); };
  var esc = function(t){ return String(t).replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\r?\n/g, "\\n"); };
  var ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//thiep-cuoi//VI", "BEGIN:VEVENT", "UID:" + stamp(start) + "-" + sideKey + "@thiep-cuoi",
    "DTSTAMP:" + stamp(Date.now()), "DTSTART:" + stamp(start), "DTEND:" + stamp(end), "SUMMARY:" + esc(what), "LOCATION:" + esc(where), "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  $("#ics").href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  $("#gcal").href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(what) + "&dates=" + stamp(start) + "/" + stamp(end) + "&location=" + encodeURIComponent(where); })();

/* Bản đồ */
var q = encodeURIComponent(S.venue.mapQuery || S.venue.name + ", " + S.venue.address);
$("#map").src = "https://maps.google.com/maps?q=" + q + "&z=15&ie=UTF8&output=embed";
$("#dir").href = "https://www.google.com/maps/search/?api=1&query=" + q;

/* ---------- Bìa và nhạc ---------- */
var cover = $("#cover"), card = $("#card"), bgm = $("#bgm"), musicBtn = $("#music"), wasPlaying = false;
card.inert = true;
(function(){ for(var i = 0; i < (reduced ? 5 : 11); i++){ var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"), dur = 9 + Math.random() * 9;
    s.setAttribute("class", "leaf"); s.setAttribute("viewBox", "0 0 64 40"); s.setAttribute("aria-hidden", "true"); s.innerHTML = '<use href="#lf"/>';
    s.style.left = Math.random() * 100 + "%"; s.style.setProperty("--dx", (Math.random() * 30 - 15) + "vw"); s.style.setProperty("--r", (Math.random() * 540 - 270) + "deg");
    s.style.animationDuration = dur + "s"; s.style.animationDelay = (-Math.random() * dur) + "s"; s.style.scale = 0.6 + Math.random() * 0.8;
    if(reduced){ s.style.top = (8 + Math.random() * 80) + "%"; s.style.rotate = (Math.random() * 360) + "deg"; }
    cover.insertBefore(s, cover.firstChild); } })();
function setMusic(on){ if(on){ var p = bgm.play(); if(p) p.catch(function(){ setMusic(false); }); } else bgm.pause();
  musicBtn.classList.toggle("on", on); musicBtn.setAttribute("aria-pressed", on); }
if(C.music){ bgm.src = C.music; bgm.addEventListener("error", function(){ musicBtn.hidden = true; });
  musicBtn.addEventListener("click", function(){ setMusic(bgm.paused); });
  /* Rời tab hoặc khoá máy thì dừng nhạc, quay lại thì phát tiếp */
  document.addEventListener("visibilitychange", function(){ if(document.hidden){ wasPlaying = !bgm.paused; if(wasPlaying) setMusic(false); } else if(wasPlaying) setMusic(true); }); }
$("#open").addEventListener("click", function(){
  cover.classList.add("open"); document.body.classList.remove("locked"); card.inert = false;
  if(C.music){ musicBtn.hidden = false; setMusic(true); }
  $("h1").focus({ preventScroll: true });
  setTimeout(function(){ cover.hidden = true; }, reduced ? 350 : 1000);
});

/* ---------- Album: bấm để xem lớn, vuốt hoặc phím mũi tên để chuyển ảnh ---------- */
var pics = C.gallery || [], album = $("#album"), cur = 0, box = $("#box"), x0 = null, swiped = false;
function show(i){ cur = (i + pics.length) % pics.length; $("#box-img").src = pics[cur]; $("#box-img").alt = "Ảnh cưới " + (cur + 1);
  $("#box-count").textContent = (cur + 1) + " / " + pics.length; new Image().src = pics[(cur + 1) % pics.length]; }
/* Chưa có ảnh trong config.js thì ẩn cả mục Album cưới */
if(!pics.length) album.closest("section").hidden = true;
pics.forEach(function(src, i){ var b = el("button"); b.type = "button"; b.setAttribute("aria-label", "Xem ảnh " + (i + 1));
  b.appendChild(photo(src, "Ảnh cưới " + (i + 1))); b.addEventListener("click", function(){ show(i); box.showModal(); }); album.appendChild(b); });
if(pics.length < 2){ $(".pv", box).hidden = true; $(".nx", box).hidden = true; $("#box-count").hidden = true; }
$(".pv", box).addEventListener("click", function(){ show(cur - 1); });
$(".nx", box).addEventListener("click", function(){ show(cur + 1); });
box.addEventListener("click", function(e){ if(swiped){ swiped = false; return; } if(e.target === box || e.target.hasAttribute("data-close")) box.close(); });
box.addEventListener("keydown", function(e){ if(e.key === "ArrowLeft") show(cur - 1); if(e.key === "ArrowRight") show(cur + 1); });
box.addEventListener("pointerdown", function(e){ x0 = e.clientX; });
box.addEventListener("pointerup", function(e){ if(x0 == null || pics.length < 2) return; var dx = e.clientX - x0; x0 = null; if(Math.abs(dx) > 45){ swiped = e.target === box; show(cur + (dx < 0 ? 1 : -1)); } });
})();
