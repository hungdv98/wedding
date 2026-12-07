/* Thiệp cưới: mã dùng chung cho nha-trai.html và nha-gai.html.
   Bên nào được chọn bởi thuộc tính data-side trên <body> ("groom" hoặc "bride"). */
(function(){
"use strict";
var C = window.INVITE;
var sideKey = document.body.getAttribute("data-side") === "bride" ? "bride" : "groom";
if(!C || !C.sides || !C.sides[sideKey]){ document.body.textContent = "Thiếu config.js hoặc thiếu mục sides." + sideKey + " trong config.js."; return; }
var S = C.sides[sideKey], otherKey = sideKey === "groom" ? "bride" : "groom";

var ART = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><linearGradient id="pk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E7819F"/><stop offset="1" stop-color="#FBE6EB"/></linearGradient><linearGradient id="pk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D4587F"/><stop offset="1" stop-color="#F6CCD7"/></linearGradient><path id="lf" d="M0 0C16-11 44-11 70 0C44 9 16 9 0 0Z"/></defs><symbol id="bamboo" viewBox="0 0 120 800" overflow="visible"><path d="M48 800V744M48 736V584M48 576V414M48 406V234M48 226V64M48 56V0" stroke="#8DB274" stroke-width="9" fill="none"/><path d="M22 800V764M22 756V604M22 596V434M22 426V274M22 266V124M22 116V0" stroke="#6E9A57" stroke-width="15" fill="none"/><path d="M18 800V0" stroke="#A9C98F" stroke-width="2" opacity=".6" fill="none"/><path d="M12 760h20M12 600h20M12 430h20M12 270h20M12 120h20M42 740h12M42 580h12M42 410h12M42 230h12M42 60h12" stroke="#2F5233" stroke-width="3" stroke-linecap="round" fill="none"/><g fill="#2F5233"><use href="#lf" transform="translate(28 270) rotate(-32) scale(.72)"/><use href="#lf" transform="translate(28 270) rotate(14) scale(.62)"/><use href="#lf" transform="translate(52 410) rotate(-46) scale(.6)"/><use href="#lf" transform="translate(28 600) rotate(-22) scale(.7)"/><use href="#lf" transform="translate(28 120) rotate(-38) scale(.64)"/></g><g fill="#4F7A43"><use href="#lf" transform="translate(28 270) rotate(-62) scale(.58)"/><use href="#lf" transform="translate(52 410) rotate(-4) scale(.52)"/><use href="#lf" transform="translate(28 600) rotate(24) scale(.6)"/><use href="#lf" transform="translate(52 230) rotate(-26) scale(.5)"/><use href="#lf" transform="translate(28 120) rotate(6) scale(.56)"/><use href="#lf" transform="translate(52 580) rotate(-54) scale(.5)"/></g></symbol><symbol id="lotus" viewBox="0 0 200 124"><path d="M100 112C68 122 28 114 4 90C40 84 78 92 100 112Z" fill="url(#pk)"/><path d="M100 112C132 122 172 114 196 90C160 84 122 92 100 112Z" fill="url(#pk)"/><path d="M100 110C62 108 30 86 18 54C54 58 86 80 100 110Z" fill="url(#pk2)"/><path d="M100 110C138 108 170 86 182 54C146 58 114 80 100 110Z" fill="url(#pk2)"/><path d="M100 110C70 98 52 62 60 28C84 46 98 78 100 110Z" fill="url(#pk)"/><path d="M100 110C130 98 148 62 140 28C116 46 102 78 100 110Z" fill="url(#pk)"/><path d="M100 8C80 40 80 82 100 110C120 82 120 40 100 8Z" fill="url(#pk2)"/></symbol><symbol id="pond" viewBox="0 0 400 210"><path d="M200 210V150M92 210C92 170 100 140 96 108M312 210C312 176 304 150 308 126" stroke="#4F7A43" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M96 110C84 92 86 66 96 48C106 66 108 92 96 110Z" fill="url(#pk2)"/><path d="M308 128C298 112 300 92 308 78C316 92 318 112 308 128Z" fill="url(#pk2)"/><ellipse cx="138" cy="196" rx="86" ry="16" fill="#4F7A43"/><ellipse cx="282" cy="200" rx="74" ry="13" fill="#2F5233"/><path d="M138 196L84 186M138 196L190 184M282 200L330 192M282 200L236 190" stroke="#8DB274" stroke-width="1.5" opacity=".6"/><use href="#lotus" x="110" y="52" width="180" height="112"/></symbol><symbol id="rule" viewBox="0 0 210 22"><path d="M0 11H84M126 11H210" stroke="currentColor" stroke-width="2"/><path d="M28 6v10M56 6v10M154 6v10M182 6v10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><use href="#lotus" x="89" y="1" width="32" height="20"/></symbol><symbol id="corner" viewBox="0 0 150 120" overflow="visible"><path d="M0 14C40 20 84 22 132 8" stroke="#6E9A57" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="currentColor"><use href="#lf" transform="translate(36 18) rotate(38)"/><use href="#lf" transform="translate(70 20) rotate(58) scale(.9)"/><use href="#lf" transform="translate(104 16) rotate(30) scale(.8)"/></g><g fill="#4F7A43"><use href="#lf" transform="translate(36 18) rotate(72) scale(.8)"/><use href="#lf" transform="translate(70 20) rotate(22) scale(.75)"/><use href="#lf" transform="translate(16 16) rotate(52) scale(.7)"/></g></symbol></svg>';

var PAGE = ''
+ '<svg class="side l" aria-hidden="true"><use href="#bamboo"/></svg><svg class="side r" aria-hidden="true"><use href="#bamboo"/></svg>'
+ '<div class="cover" id="cover">'
+   '<div class="door door-l"><div class="door-in paper"></div></div><div class="door door-r"><div class="door-in paper"></div></div>'
+   '<div class="cover-ui">'
+     '<p class="names"><b data-t="first.name"></b><span class="amp">&amp;</span><b data-t="second.name"></b></p>'
+     '<p class="when" data-t="dateLong"></p>'
+     '<p class="invite">Kính mời <span class="guest" data-t="guest"></span>đến dự buổi tiệc chung vui cùng gia đình</p>'
+     '<button class="btn" id="open" type="button">Mở thiệp</button>'
+   '</div>'
+ '</div>'
+ '<button class="music" id="music" type="button" aria-label="Nhạc nền" aria-pressed="false" hidden>'
+   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>'
+ '</button><audio id="bgm" loop preload="none"></audio>'
+ '<main class="card paper" id="card">'
+   '<section class="sec top">'
+     '<svg class="corner l" aria-hidden="true"><use href="#corner"/></svg><svg class="corner r" aria-hidden="true"><use href="#corner"/></svg>'
+     '<div class="seal" aria-hidden="true"><span>囍</span></div>'
+     '<p class="kind">Thiệp báo hỷ</p>'
+     '<h1 class="names" tabindex="-1"><b data-t="first.name"></b><span class="amp">&amp;</span><b data-t="second.name"></b></h1>'
+     '<p class="dmy" id="dmy" aria-hidden="true"></p>'
+     '<a class="cue" href="#hai-ho" aria-label="Xem tiếp nội dung thiệp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></a>'
+   '</section>'
+   '<section class="sec" id="hai-ho">__RULE__'
+     '<div class="fams">'
+       '<div><h3 data-t="hostFam.label"></h3><p data-t="hostFam.father"></p><p data-t="hostFam.mother"></p><p class="addr" data-t="hostFam.address"></p></div>'
+       '<div><h3 data-t="otherFam.label"></h3><p data-t="otherFam.father"></p><p data-t="otherFam.mother"></p><p class="addr" data-t="otherFam.address"></p></div>'
+     '</div>'
+   '</section>'
+   '<section class="sec">__RULE__'
+     '<p class="lead" data-t="announce"></p>'
+     '<div class="pair">'
+       '<div><strong data-t="first.name"></strong></div><span class="amp">&amp;</span>'
+       '<div><strong data-t="second.name"></strong></div>'
+     '</div>'
+     '<p class="lead">Trân trọng kính mời <span class="guest" data-t="guest"></span>tới dự bữa tiệc chung vui cùng gia đình chúng tôi</p>'
+   '</section>'
+   '<section class="sec">__RULE__'
+     '<h2 class="h" data-t="event.title"></h2>'
+     '<p class="time">được tổ chức vào hồi <b data-t="clock"></b></p>'
+     '<div class="tri"><span data-t="dowName"></span><b data-t="day"></b><span data-t="monthName"></span></div>'
+     '<p class="year" data-t="yearName"></p>'
+     '<p class="lunar" data-t="lunar"></p>'
+     '<div class="cal" id="cal" aria-hidden="true"></div>'
+     '<p class="acts"><a class="btn" id="ics" download="le-cuoi.ics">Lưu vào lịch</a><a class="btn ghost" id="gcal" target="_blank" rel="noopener">Google Calendar</a></p>'
+   '</section>'
+   '<section class="sec">__RULE__'
+     '<h2 class="h">Địa điểm tổ chức</h2>'
+     '<p class="place" data-t="venue.name"></p>'
+     '<p class="lead" data-t="venue.address"></p>'
+     '<iframe class="map" id="map" title="Bản đồ địa điểm tổ chức" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>'
+     '<p class="acts"><a class="btn" id="dir" target="_blank" rel="noopener">Chỉ đường</a><button class="btn ghost" id="copy-addr" type="button">Sao chép địa chỉ</button></p>'
+   '</section>'
+   '<section class="sec">__RULE__'
+     '<h2 class="h">Ảnh cưới</h2>'
+     '<p class="lead" data-t="coupleLine"></p>'
+     '<div class="album" id="album"></div>'
+     '<p class="note" id="album-note" hidden>Chưa có ảnh. Thêm đường dẫn ảnh vào mục gallery trong config.js.</p>'
+   '</section>'
+   '<section class="sec end">__RULE__'
+     '<p data-t="closing"></p>'
+     '<svg class="pond-end" viewBox="0 0 400 210" aria-hidden="true"><use href="#pond"/></svg>'
+   '</section>'
+ '</main>'
+ '<dialog class="box" id="box" aria-label="Xem ảnh">'
+   '<button class="x" type="button" data-close aria-label="Đóng">×</button>'
+   '<button class="pv" type="button" aria-label="Ảnh trước">‹</button><button class="nx" type="button" aria-label="Ảnh sau">›</button>'
+   '<img id="box-img" alt="" draggable="false"><p class="count" id="box-count" aria-live="polite"></p>'
+ '</dialog>';
var RULE = '<svg class="rule" aria-hidden="true"><use href="#rule"/></svg>';
var DOOR = '<svg class="bamboo l" aria-hidden="true"><use href="#bamboo"/></svg><svg class="bamboo r" aria-hidden="true"><use href="#bamboo"/></svg>'
  + '<svg class="pond" viewBox="0 0 400 210" aria-hidden="true"><use href="#pond"/></svg><div class="seal" aria-hidden="true"><span>囍</span></div>';
/* Chuỗi tĩnh do chính file này định nghĩa; mọi giá trị từ config và URL được gán bằng textContent ở dưới. */
document.body.insertAdjacentHTML("beforeend", ART + PAGE.split("__RULE__").join(RULE));

var $ = function(s, r){ return (r || document).querySelector(s); };
var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var pad = function(n){ return String(n).padStart(2, "0"); };
var el = function(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; };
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
  return "(Tức ngày " + L.d + " tháng " + L.m + (L.leap ? " nhuận" : "") + " năm " + can + " " + chi + ")"; }

/* ---------- Đổ nội dung: con của nhà mời đứng trước, nhà mời đứng bên trái ---------- */
var first = C[sideKey], second = C[otherKey];
var guest = (new URLSearchParams(location.search).get("to") || "").trim().slice(0, 60) || C.defaultGuest;
var view = {
  first: first, second: second, guest: guest, event: S.event, venue: S.venue, closing: C.closing,
  hostFam: C.families[sideKey], otherFam: C.families[otherKey],
  announce: "Gia đình " + C.families[sideKey].label.toLowerCase() + " trân trọng báo tin " + S.event.title.toLowerCase() + " của con chúng tôi",
  dateLong: D + " tháng " + M + " năm " + Y,
  clock: hh + " giờ" + (mi ? " " + pad(mi) : ""),
  dowName: DOW[dow], day: pad(D), monthName: "Tháng " + M, yearName: "Năm " + Y,
  lunar: lunarLine(), coupleLine: first.name + " & " + second.name
};
$$("[data-t]").forEach(function(n){
  var v = n.getAttribute("data-t").split(".").reduce(function(o, k){ return o == null ? o : o[k]; }, view);
  if(v == null || v === "") n.hidden = true; else n.textContent = v;
});
document.title = "Thiệp cưới " + first.name + " & " + second.name;
[pad(D), pad(M), String(Y).slice(2)].forEach(function(t){ $("#dmy").appendChild(el("span", "", t)); });

/* Lịch tháng, tuần bắt đầu từ thứ hai */
(function(){ var cal = $("#cal"); ["T2","T3","T4","T5","T6","T7","CN"].forEach(function(t){ cal.appendChild(el("div", "dow", t)); });
  var lead = (new Date(Date.UTC(Y, M - 1, 1)).getUTCDay() + 6) % 7, days = new Date(Date.UTC(Y, M, 0)).getUTCDate(), i;
  for(i = 0; i < lead; i++) cal.appendChild(el("div"));
  for(i = 1; i <= days; i++) cal.appendChild(el("div", i === D ? "on" : "", i)); })();

/* Lưu vào lịch: file .ics cho lịch của máy, và liên kết Google Calendar */
(function(){ if(isNaN(start)) { $("#ics").parentNode.hidden = true; return; }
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
$("#copy-addr").addEventListener("click", function(){ var b = this, label = "Sao chép địa chỉ", text = S.venue.name + ", " + S.venue.address;
  var done = function(t){ b.textContent = t; setTimeout(function(){ b.textContent = label; }, 2200); };
  (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(function(){ done("Đã sao chép"); }, function(){ done("Không sao chép được"); }); });

/* ---------- Bìa và nhạc ---------- */
var cover = $("#cover"), card = $("#card"), bgm = $("#bgm"), musicBtn = $("#music"), wasPlaying = false;
$$(".door-in").forEach(function(d){ d.insertAdjacentHTML("beforeend", DOOR); });
card.inert = true;
function setMusic(on){ if(on){ var p = bgm.play(); if(p) p.catch(function(){ setMusic(false); }); } else bgm.pause();
  musicBtn.classList.toggle("on", on); musicBtn.setAttribute("aria-pressed", on); }
if(C.music){ bgm.src = C.music; bgm.addEventListener("error", function(){ musicBtn.hidden = true; });
  musicBtn.addEventListener("click", function(){ setMusic(bgm.paused); });
  /* Rời tab hoặc khoá máy thì dừng nhạc, quay lại thì phát tiếp */
  document.addEventListener("visibilitychange", function(){ if(document.hidden){ wasPlaying = !bgm.paused; if(wasPlaying) setMusic(false); } else if(wasPlaying) setMusic(true); }); }
$("#open").addEventListener("click", function(){
  cover.classList.add("open"); document.body.classList.remove("locked"); card.inert = false;
  if(C.music){ musicBtn.hidden = false; setMusic(true); }
  petals(); $("h1").focus({ preventScroll: true });
  setTimeout(function(){ cover.hidden = true; }, reduced ? 450 : 1700);
});
$("#open").focus({ preventScroll: true });
function petals(){ if(reduced) return;
  for(var i = 0; i < 16; i++){ var p = el("i", "petal"), dur = 6 + Math.random() * 5;
    p.style.left = Math.random() * 100 + "vw"; p.style.setProperty("--dx", (Math.random() * 30 - 15) + "vw"); p.style.setProperty("--r", (Math.random() * 720 - 360) + "deg");
    p.style.animationDuration = dur + "s"; p.style.animationDelay = (0.6 + Math.random() * 3) + "s"; p.style.scale = 0.6 + Math.random() * 0.7;
    p.addEventListener("animationend", function(){ this.remove(); }); document.body.appendChild(p); } }

/* ---------- Album: bấm để xem lớn, vuốt hoặc phím mũi tên để chuyển ảnh ---------- */
var pics = C.gallery || [], album = $("#album"), cur = 0, box = $("#box"), x0 = null, swiped = false;
function show(i){ cur = (i + pics.length) % pics.length; $("#box-img").src = pics[cur]; $("#box-img").alt = "Ảnh cưới " + (cur + 1);
  $("#box-count").textContent = (cur + 1) + " / " + pics.length; new Image().src = pics[(cur + 1) % pics.length]; }
if(!pics.length){ $("#album-note").hidden = false;
  for(var j = 0; j < 5; j++){ var ph = el("div", "ph"); ph.innerHTML = '<svg viewBox="0 0 200 124" aria-hidden="true"><use href="#lotus"/></svg>'; album.appendChild(ph); } }
pics.forEach(function(src, i){ var b = el("button"), im = el("img"); b.type = "button"; b.setAttribute("aria-label", "Xem ảnh " + (i + 1));
  im.src = src; im.alt = "Ảnh cưới " + (i + 1); im.loading = "lazy"; im.decoding = "async"; b.appendChild(im);
  b.addEventListener("click", function(){ show(i); box.showModal(); }); album.appendChild(b); });
if(pics.length < 2){ $(".pv", box).hidden = true; $(".nx", box).hidden = true; $("#box-count").hidden = true; }
$(".pv", box).addEventListener("click", function(){ show(cur - 1); });
$(".nx", box).addEventListener("click", function(){ show(cur + 1); });
box.addEventListener("click", function(e){ if(swiped){ swiped = false; return; } if(e.target === box || e.target.hasAttribute("data-close")) box.close(); });
box.addEventListener("keydown", function(e){ if(e.key === "ArrowLeft") show(cur - 1); if(e.key === "ArrowRight") show(cur + 1); });
box.addEventListener("pointerdown", function(e){ x0 = e.clientX; });
box.addEventListener("pointerup", function(e){ if(x0 == null || pics.length < 2) return; var dx = e.clientX - x0; x0 = null; if(Math.abs(dx) > 45){ swiped = e.target === box; show(cur + (dx < 0 ? 1 : -1)); } });
})();
