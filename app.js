/* Thiệp cưới: mã dùng chung cho mọi bản thiệp (nha-trai.html, nha-gai.html, nha-gai-ngay.html).
   Bên nào được chọn bởi thuộc tính data-side trên <body> ("groom" hoặc "bride").
   Thêm data-time="off" trên <body> thì bản đó chỉ ghi ngày, không ghi giờ. */
(function(){
"use strict";
var C = window.INVITE;
var sideKey = document.body.getAttribute("data-side") === "bride" ? "bride" : "groom";
if(!C || !C.sides || !C.sides[sideKey]){ document.body.textContent = "Thiếu config.js hoặc thiếu mục sides." + sideKey + " trong config.js."; return; }
var S = C.sides[sideKey], otherKey = sideKey === "groom" ? "bride" : "groom", P = C.photos || {};
var showTime = document.body.getAttribute("data-time") !== "off";

/* ---------- Hình vẽ (SVG tự vẽ): hoa màu nước, nét phác hoa tulip ----------
   Bộ lọc "wc" làm mép hình loang như màu nước; "wash" tạo mảng màu loang rộng. */
function ring(n, fn){ var s = ""; for(var i = 0; i < n; i++) s += fn((i * 360 / n).toFixed(1)); return s; }
function use(id, x, y, w){ return '<use href="#' + id + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '"/>'; }
function leaf(x, y, r, k, fill){ return '<path d="M0 0C14-20 46-22 64 0C46 16 14 16 0 0Z" transform="translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + k + ')" fill="' + fill + '"/>'; }
var petal = function(a){ return '<ellipse cy="-27" rx="19" ry="27" transform="rotate(' + a + ')"/>'; };
var ART = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>'
+ '<filter id="wc" x="-25%" y="-25%" width="150%" height="150%"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="3" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="15" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="1.1"/></filter>'
+ '<filter id="wash" x="-35%" y="-35%" width="170%" height="170%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="42" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="8"/></filter>'
+ '</defs>'
+ '<symbol id="wb" viewBox="-70 -70 140 140" overflow="visible"><g filter="url(#wc)"><g fill="#F2AFBE" opacity=".6">' + ring(5, petal) + '</g><g fill="#E98BA2" opacity=".34" transform="rotate(16) scale(.7)">' + ring(5, petal) + '</g><circle r="9" fill="#C9506C" opacity=".5"/></g>'
+   '<g fill="#8E2F47" opacity=".7">' + ring(8, function(a){ return '<circle cy="-13" r="1.5" transform="rotate(' + a + ')"/>'; }) + '</g></symbol>'
+ '<symbol id="wcl" viewBox="0 0 300 260" overflow="visible">'
+   '<g filter="url(#wash)" opacity=".85"><ellipse cx="120" cy="104" rx="104" ry="74" fill="#FADFE5"/><ellipse cx="204" cy="150" rx="74" ry="56" fill="#F6CCD5"/><ellipse cx="70" cy="170" rx="50" ry="40" fill="#FBE9EC"/></g>'
+   '<g filter="url(#wc)" opacity=".62">' + leaf(40, 150, -150, 1.1, "#BFCDB6") + leaf(214, 60, -30, 1.0, "#C8D4BF") + leaf(150, 206, 60, .9, "#BFCDB6") + leaf(252, 170, 20, .8, "#D3DCCB") + '</g>'
+   '<g filter="url(#wc)" fill="#EFA3B4" opacity=".6"><circle cx="246" cy="74" r="12"/><circle cx="52" cy="76" r="10"/><circle cx="116" cy="226" r="9"/></g>'
+   use("wb", 60, 44, 150) + use("wb", 170, 104, 104) + use("wb", 150, 14, 78) + '</symbol>'
+ '<symbol id="tulip" viewBox="0 0 120 262"><g fill="none" stroke="#D49AA7" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">'
+   '<path d="M60 20C40 30 36 70 60 92C84 70 80 30 60 20Z"/><path d="M60 92C36 86 28 52 40 30C48 40 54 52 56 62"/><path d="M60 92C84 86 92 52 80 30C72 40 66 52 64 62"/>'
+   '<path d="M60 92C58 150 62 200 56 258"/><path d="M58 190C30 170 22 130 30 104C44 130 54 160 58 190Z"/><path d="M60 212C86 198 96 166 92 142C78 162 66 186 60 212Z"/></g></symbol>'
+ '<symbol id="heart" viewBox="0 0 24 24"><path d="M12 21C5 15.5 2 12.200 2 8.500 2 5.900 4 4 6.500 4c1.700 0 3.400.9 4.500 2.500C12.100 4.900 13.800 4 15.500 4 18 4 20 5.900 20 8.500c0 3.700-3 7-8 12.500z" fill="currentColor"/></symbol>'
+ '</svg>';
var CL = '<svg class="DECO" viewBox="0 0 300 260" aria-hidden="true"><use href="#wcl"/></svg>';
var deco = function(cls){ return CL.replace("DECO", "deco " + cls); };
var TULIP = function(cls){ return '<svg class="deco tulip' + (cls || "") + '" viewBox="0 0 120 262" aria-hidden="true"><use href="#tulip"/></svg>'; };

var PAGE = ''
+ '<div class="cover" id="cover"><div class="cv" id="cv">'
+   '<svg class="cv-art a" viewBox="0 0 300 260" aria-hidden="true"><use href="#wcl"/></svg><svg class="cv-art b" viewBox="0 0 300 260" aria-hidden="true"><use href="#wcl"/></svg><svg class="cv-art t" viewBox="0 0 120 262" aria-hidden="true"><use href="#tulip"/></svg>'
+   '<div class="cv-text">'
+     '<p class="caps">Trân trọng kính mời</p>'
+     '<p class="cv-guest" data-t="guest"></p>'
+     '<p class="caps" data-t="attend"></p>'
+     '<p class="cv-names"><b data-t="first.name"></b><b><i>&amp;</i><span data-t="second.name"></span></b></p>'
+   '</div>'
+   '<button class="pill" id="open" type="button">Xem thiệp</button>'
+ '</div></div>'
+ '<button class="music" id="music" type="button" aria-label="Nhạc nền" aria-pressed="false" hidden>'
+   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>'
+ '</button><audio id="bgm" loop preload="none"></audio>'
+ '<main class="card" id="card">'
+   '<section class="sec std">' + deco("tr") + TULIP()
+     '<h2 lang="en">Save the Date</h2>'
+     '<h1 tabindex="-1"><span data-t="first.name"></span> &amp; <span data-t="second.name"></span></h1>'
+     '<div id="main"></div>'
+     '<div class="when"><p class="l"><span data-t="clock"></span><span data-t="dowName"></span></p><p class="m" data-t="dayMonth"></p><p class="r"><span data-t="yy1"></span><span data-t="yy2"></span></p></div>'
+     '<p class="lunar" data-t="lunarP"></p>'
+     '<p class="quote" data-t="quote"></p>'
+   '</section>'
+   '<section class="sec fam">' + deco("bl")
+     '<div class="fam-row" data-who="first"></div><div class="fam-row flip" data-who="second"></div>'
+   '</section>'
+   '<section class="sec letter">' + deco("tr")
+     '<h2 class="head">Thư mời</h2>'
+     '<p class="caps" data-t="attendFull"></p>'
+     '<div class="trio" id="trio" hidden></div>'
+     '<p class="caps invite-top">Trân trọng kính mời</p>'
+     '<p class="guest" data-t="guest"></p>'
+     '<p class="caps">Tới dự bữa cơm thân mật<br>chung vui cùng gia đình chúng tôi</p>'
+   '</section>'
+   '<section class="sec ev">' + TULIP(" r")
+     '<h2 data-t="event.title"></h2>'
+     '<p class="at" data-t="atLine"></p>'
+     '<div class="tri"><div><span data-t="clockH"></span><span data-t="dowName"></span></div><b data-t="day"></b><div><span data-t="monthName"></span><span data-t="yearName"></span></div></div>'
+     '<p class="lunar" data-t="lunarP"></p>'
+   '</section>'
+   '<section class="sec venue">'
+     '<p class="lbl">Địa điểm tổ chức</p>'
+     '<h2 data-t="venue.name"></h2>'
+     '<p class="addr" data-t="venue.address"></p>'
+     '<p class="tags"><a class="tag" id="dir" target="_blank" rel="noopener">Xem chỉ đường</a><a class="tag" id="ics" download="le-cuoi.ics">Lưu vào lịch</a></p>'
+     '<iframe class="map" id="map" title="Bản đồ địa điểm tổ chức" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>'
+     '<a class="gcal" id="gcal" target="_blank" rel="noopener">hoặc lưu bằng Google Calendar</a>'
+   '</section>'
+   '<div class="sched" id="sched" hidden></div>'
+   '<section class="sec month">' + deco("br")
+     '<p class="ttl" data-t="monthDot"></p><p class="sub" data-t="lunarYear"></p>'
+     '<div class="cal" id="cal" aria-hidden="true"></div>'
+   '</section>'
+   '<section class="sec">'
+     '<h2 class="head left">Album ảnh cưới</h2>'
+     '<div class="album" id="album"></div>'
+   '</section>'
+   '<section class="sec end">' + deco("tl") + deco("br")
+     '<p class="wish">Sự hiện diện của Quý khách là niềm vinh hạnh cho gia đình chúng tôi</p>'
+     '<p class="script" data-t="closing"></p>'
+   '</section>'
+   '<section class="sec rsvp" id="rsvp" hidden>'
+     '<form class="rsvp-card" id="rsvp-form">'
+       '<h2>Xác nhận tham dự</h2>'
+       '<p class="rsvp-note" id="rsvp-note" hidden></p>'
+       '<label class="fld">Họ và tên<input name="name" required maxlength="60" autocomplete="name" placeholder="Nhập tên của bạn"></label>'
+       '<fieldset class="fld"><legend>Bạn sẽ tham dự chứ?</legend>'
+         '<label class="opt"><input type="radio" name="attend" value="yes" checked>Có, tôi sẽ tham dự</label>'
+         '<label class="opt"><input type="radio" name="attend" value="no">Tôi bận, rất tiếc không thể tham dự</label>'
+       '</fieldset>'
+       '<label class="fld" id="rsvp-count">Số lượng người tham dự<select name="guests" required><option value="">Chọn số người tham dự</option></select></label>'
+       '<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">'
+       '<button class="send" type="submit">Gửi xác nhận</button>'
+       '<p class="rsvp-msg" id="rsvp-msg" role="status" aria-live="polite"></p>'
+     '</form>'
+     '<div class="rsvp-card done" id="rsvp-done" tabindex="-1" hidden><h2>Đã gửi xác nhận</h2><p id="rsvp-thanks"></p><button class="tag" type="button" id="rsvp-again">Sửa xác nhận</button></div>'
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
var photo = function(src, alt, cls){ var im = el("img", cls); im.src = src; im.alt = alt || ""; im.loading = "lazy"; im.decoding = "async"; return im; };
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
var CAN = ["Giáp","Ất","Bính","Đinh","Mậu","Kỷ","Canh","Tân","Nhâm","Quý"], CHI = ["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"];
var LD = toLunar(D, M, Y), lunarYear = "Năm " + CAN[(LD.y + 6) % 10] + " " + CHI[(LD.y + 8) % 12];
function lunarLine(){ if(S.event.lunarText) return S.event.lunarText;
  return "Tức ngày " + LD.d + " tháng " + LD.m + (LD.leap ? " nhuận" : "") + " năm " + CAN[(LD.y + 6) % 10] + " " + CHI[(LD.y + 8) % 12]; }

/* ---------- Đổ nội dung: con của nhà mời đứng trước ---------- */
var first = C[sideKey], second = C[otherKey];
var guest = (new URLSearchParams(location.search).get("to") || "").trim().slice(0, 60) || C.defaultGuest;
var initial = function(name){ var w = String(name).trim().split(/\s+/).pop() || ""; return w.charAt(0).toUpperCase(); };
var mono = C.monogram || initial(first.name) + " & " + initial(second.name);
var view = {
  first: first, second: second, guest: guest, event: S.event, venue: S.venue, closing: C.closing, quote: C.quote,
  attend: "tham dự " + S.event.title.toLowerCase() + " của",
  attendFull: "Tham dự " + S.event.title.toLowerCase() + " của " + first.name + " & " + second.name,
  /* Bản không ghi giờ: để rỗng thì các ô giờ tự ẩn */
  clock: showTime ? pad(hh) + ":" + pad(mi) : "", clockH: showTime ? pad(hh) + "h" + pad(mi) : "",
  atLine: showTime ? "Được tổ chức vào lúc" : "Được tổ chức vào ngày",
  dowName: DOW[dow], day: pad(D), dayMonth: pad(D) + "." + pad(M),
  yy1: String(Y).slice(0, 2), yy2: String(Y).slice(2),
  monthName: "Tháng " + pad(M), yearName: "Năm " + Y, monthDot: "Tháng " + M + " · " + Y,
  lunarP: "(" + lunarLine() + ")", lunarYear: lunarYear
};
$$("[data-t]").forEach(function(n){
  var v = n.getAttribute("data-t").split(".").reduce(function(o, k){ return o == null ? o : o[k]; }, view);
  if(v == null || v === "") n.hidden = true; else n.textContent = v;
});
document.title = "Thiệp cưới " + first.name + " & " + second.name;
/* Tên địa điểm: "\n" trong config tách thành hai dòng; dòng đầu là loại địa điểm, dòng sau là tên riêng */
var venueFlat = String(S.venue.name).replace(/\s*\n\s*/g, " ");
(function(){ var h = $(".venue h2"), lines = String(S.venue.name).split("\n"); if(lines.length < 2) return; h.textContent = "";
  lines.forEach(function(t, i){ h.appendChild(el("span", i === 0 ? "kind" : "", t.trim())); }); })();

/* ---------- Ảnh tuỳ chọn (mục photos trong config.js). Không có ảnh thì dùng tranh màu nước thay thế. ---------- */
var CLUSTER = '<svg viewBox="0 0 300 260" aria-hidden="true"><use href="#wcl"/></svg>';
(function(){
  if(P.cover){ var cv = $("#cv"); cv.classList.add("has-photo"); $$(".cv-art", cv).forEach(function(a){ a.remove(); }); var im = photo(P.cover, "", "cv-photo"); im.loading = "eager"; cv.insertBefore(im, cv.firstChild); }
  var main = $("#main");
  if(P.main) main.appendChild(photo(P.main, first.name + " và " + second.name, "main-photo"));
  else { main.className = "main-art"; main.innerHTML = CLUSTER + CLUSTER; main.appendChild(el("span", "", mono)); }
  var trio = (P.trio || []).filter(Boolean);
  if(trio.length === 3){ var t = $("#trio"); t.hidden = false; trio.forEach(function(src){ t.appendChild(photo(src, "Ảnh cưới")); }); }
})();

/* Hai họ: mỗi hàng một nhà, kèm ảnh (hoặc ô vòm màu nước) của cô dâu, chú rể */
[[sideKey, first], [otherKey, second]].forEach(function(pair, i){
  var key = pair[0], person = pair[1], fam = C.families[key], row = $$(".fam-row")[i];
  var text = el("div", "fam-text"), pic = el("div", "fam-pic"), who = el("div", "who");
  text.appendChild(el("h3", "", fam.label));
  [fam.father, fam.mother].forEach(function(n){ if(n) text.appendChild(el("p", "", n)); });
  if(fam.address) text.appendChild(el("p", "addr", fam.address));
  who.appendChild(el("small", "", key === "groom" ? "Chú rể" : "Cô dâu")); who.appendChild(el("b", "", person.name));
  if(P[key]){ pic.appendChild(photo(P[key], person.name)); text.appendChild(who); }
  else { pic.classList.add("blank"); pic.innerHTML = CLUSTER; pic.appendChild(who); }
  row.appendChild(text); row.appendChild(pic);
});

/* Lịch tháng có ngày âm, tuần bắt đầu từ thứ hai */
(function(){ var cal = $("#cal"); ["T2","T3","T4","T5","T6","T7","CN"].forEach(function(t, i){ cal.appendChild(el("div", "dow" + (i === 6 ? " sun" : ""), t)); });
  var lead = (new Date(Date.UTC(Y, M - 1, 1)).getUTCDay() + 6) % 7, days = new Date(Date.UTC(Y, M, 0)).getUTCDate(), i;
  for(i = 0; i < lead; i++) cal.appendChild(el("div"));
  for(i = 1; i <= days; i++){ var L = toLunar(i, M, Y), c = el("div", "d" + (i === D ? " on" : "") + ((lead + i) % 7 === 0 ? " sun" : ""), i);
    c.appendChild(el("small", "", L.d === 1 || i === 1 ? L.d + "/" + L.m : L.d));
    if(i === D) c.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 24 24"><use href="#heart"/></svg>');
    cal.appendChild(c); } })();

/* Lịch trình trong ngày (tuỳ chọn): sides.<bên>.schedule = [{ time: "11h00", label: "Đón khách" }, ...] */
(function(){ var list = S.schedule || [], box = $("#sched"); if(!list.length || !showTime) return; box.hidden = false;
  list.forEach(function(it){ var d = el("div"); d.appendChild(el("b", "", it.time)); d.appendChild(el("span", "", it.label)); box.appendChild(d); }); })();

/* Lưu vào lịch: file .ics cho lịch của máy, và liên kết Google Calendar */
(function(){ if(isNaN(start)) { $("#ics").hidden = true; $("#gcal").hidden = true; return; }
  var end = start + (S.event.hours || 3) * 3600000, where = venueFlat + ", " + S.venue.address, what = S.event.title + " " + first.name + " & " + second.name;
  var stamp = function(ms){ return new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); };
  var esc = function(t){ return String(t).replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\r?\n/g, "\\n"); };
  /* Bản không ghi giờ: sự kiện cả ngày (chỉ có ngày, không có giờ) */
  var ymd = function(ms){ var d = new Date(ms); return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()); };
  var day0 = ymd(Date.UTC(Y, M - 1, D)), day1 = ymd(Date.UTC(Y, M - 1, D + 1));
  var dt = showTime ? ["DTSTART:" + stamp(start), "DTEND:" + stamp(end)] : ["DTSTART;VALUE=DATE:" + day0, "DTEND;VALUE=DATE:" + day1];
  var ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//thiep-cuoi//VI", "BEGIN:VEVENT", "UID:" + stamp(start) + "-" + sideKey + (showTime ? "" : "-ngay") + "@thiep-cuoi",
    "DTSTAMP:" + stamp(Date.now()), dt[0], dt[1], "SUMMARY:" + esc(what), "LOCATION:" + esc(where), "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  $("#ics").href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  $("#gcal").href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(what) + "&dates=" + (showTime ? stamp(start) + "/" + stamp(end) : day0 + "/" + day1) + "&location=" + encodeURIComponent(where); })();

/* Bản đồ */
var q = encodeURIComponent(S.venue.mapQuery || venueFlat + ", " + S.venue.address);
$("#map").src = "https://maps.google.com/maps?q=" + q + "&z=15&ie=UTF8&output=embed";
$("#dir").href = "https://www.google.com/maps/search/?api=1&query=" + q;

/* ---------- Xác nhận tham dự: gửi JSON tới rsvpEndpoint (Google Apps Script ghi vào Google Sheet) ---------- */
(function(){
  var sec = $("#rsvp"), form = $("#rsvp-form"), msg = $("#rsvp-msg"), done = $("#rsvp-done"), btn = $(".send", form), url = String(C.rsvpEndpoint || "").trim();
  var local = location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  /* Chưa có nơi nhận dữ liệu thì không hiện form trên trang thật: khách sẽ tưởng đã xác nhận trong khi không ai nhận được. */
  if(!url && !local) return;
  sec.hidden = false;
  if(!url){ var note = $("#rsvp-note"); note.hidden = false; note.textContent = "Bản xem thử: chưa điền rsvpEndpoint trong config.js nên form chưa gửi đi đâu, và mục này đang ẩn trên trang thật."; }
  var sel = form.elements.guests, count = $("#rsvp-count"), i;
  for(i = 1; i <= 10; i++) sel.appendChild(el("option", "", i));
  if(new URLSearchParams(location.search).get("to")) form.elements.name.value = guest;
  $$("[name=attend]", form).forEach(function(r){ r.addEventListener("change", function(){ var yes = form.elements.attend.value === "yes"; count.hidden = !yes; sel.required = yes; }); });
  form.addEventListener("submit", function(e){ e.preventDefault(); if(form.elements.website.value) return;
    var name = form.elements.name.value.trim(), yes = form.elements.attend.value === "yes";
    if(!name){ form.elements.name.focus(); return; }
    if(!url){ msg.textContent = "Chưa gửi đi: thiếu rsvpEndpoint trong config.js."; return; }
    var data = { type: "rsvp", side: C.families[sideKey].label + (showTime ? "" : " (không giờ)"), name: name.slice(0, 60), attend: yes ? "yes" : "no", guests: yes ? +sel.value : 0 };
    btn.disabled = true; btn.textContent = "Đang gửi…"; msg.textContent = "";
    /* text/plain để trình duyệt không gửi yêu cầu preflight mà Apps Script không trả lời */
    fetch(url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data) })
      .then(function(r){ if(!r.ok) throw new Error(r.status); return r.text(); })
      .then(function(){ form.hidden = true; done.hidden = false;
        $("#rsvp-thanks").textContent = yes ? "Cảm ơn " + name + ". Hẹn gặp tại buổi lễ!" : "Cảm ơn " + name + " đã báo tin. Rất tiếc vì không được đón tiếp.";
        done.focus({ preventScroll: true }); },
        function(){ msg.textContent = "Chưa gửi được. Kiểm tra kết nối mạng rồi bấm gửi lại."; })
      .then(function(){ btn.disabled = false; btn.textContent = "Gửi xác nhận"; });
  });
  $("#rsvp-again").addEventListener("click", function(){ done.hidden = true; form.hidden = false; form.elements.name.focus(); });
})();

/* ---------- Bìa và nhạc ---------- */
var cover = $("#cover"), card = $("#card"), bgm = $("#bgm"), musicBtn = $("#music"), wasPlaying = false;
card.inert = true;
/* Nút nhạc luôn phản ánh trạng thái thật của trình phát (kể cả khi bị dừng từ tai nghe, cuộc gọi hay trình duyệt chặn phát) */
function syncMusic(){ var on = !bgm.paused; musicBtn.classList.toggle("on", on); musicBtn.setAttribute("aria-pressed", on); musicBtn.title = on ? "Tắt nhạc" : "Bật nhạc"; }
function setMusic(on){ if(on){ var p = bgm.play(); if(p) p.catch(syncMusic); } else bgm.pause(); }
if(C.music){ bgm.src = C.music; bgm.addEventListener("error", function(){ musicBtn.hidden = true; });
  bgm.addEventListener("play", syncMusic); bgm.addEventListener("pause", syncMusic); syncMusic();
  musicBtn.addEventListener("click", function(){ setMusic(bgm.paused); });
  /* Rời tab hoặc khoá máy thì dừng nhạc, quay lại thì phát tiếp */
  document.addEventListener("visibilitychange", function(){ if(document.hidden){ wasPlaying = !bgm.paused; if(wasPlaying) setMusic(false); } else if(wasPlaying) setMusic(true); }); }
$("#open").addEventListener("click", function(){
  cover.classList.add("open"); document.body.classList.remove("locked"); card.inert = false;
  if(C.music){ musicBtn.hidden = false; setMusic(true); }
  $("h1").focus({ preventScroll: true });
  setTimeout(function(){ cover.hidden = true; }, reduced ? 350 : 950);
});

/* ---------- Album: bấm để xem lớn, vuốt hoặc phím mũi tên để chuyển ảnh ---------- */
var pics = C.gallery || [], album = $("#album"), cur = 0, box = $("#box"), x0 = null, swiped = false;
function show(i){ cur = (i + pics.length) % pics.length; $("#box-img").src = pics[cur]; $("#box-img").alt = "Ảnh cưới " + (cur + 1);
  $("#box-count").textContent = (cur + 1) + " / " + pics.length; new Image().src = pics[(cur + 1) % pics.length]; }
/* Chưa có ảnh trong config.js thì ẩn cả mục Album */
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
