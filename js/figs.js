/* Konu kartlarındaki şekiller. Kitaptaki şekiller bu uygulama için yeniden çizildi (SVG, tema renkleriyle).
   Veri grafikleri yaklaşık değerlerle çizilmiştir; başlıklarında "yaklaşık" yazar.
   Kartta kullanım: tek başına bir satırda "@fig kimlik". */
(function (root) {
  'use strict';
  const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const n1 = (v) => Math.round(v * 10) / 10;
  const T = (x, y, s, o) => { o = o || {}; return `<text x="${n1(x)}" y="${n1(y)}"${o.a ? ` text-anchor="${o.a}"` : ''}${o.c ? ` class="${o.c}"` : ''}${o.r ? ` transform="rotate(${o.r} ${n1(x)} ${n1(y)})"` : ''}>${e(s)}</text>`; };
  const L = (x1, y1, x2, y2, c) => `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" class="${c || 'ax'}"/>`;
  const PL = (pts, c) => `<polyline points="${pts.map(p => n1(p[0]) + ',' + n1(p[1])).join(' ')}" class="${c}"/>`;
  const PG = (pts, c) => `<polygon points="${pts.map(p => n1(p[0]) + ',' + n1(p[1])).join(' ')}" class="${c}"/>`;
  const RC = (x, y, w, h, c, rx) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${rx == null ? 8 : rx}" class="${c}"/>`;
  const CI = (x, y, r, c) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" class="${c}"/>`;
  function AR(x1, y1, x2, y2, c, hs) {
    c = c || 'ar'; hs = hs || 10;
    const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - hs * Math.cos(a), by = y2 - hs * Math.sin(a), px = Math.sin(a) * hs * 0.55, py = -Math.cos(a) * hs * 0.55;
    return L(x1, y1, bx, by, c) + `<polygon points="${n1(x2)},${n1(y2)} ${n1(bx + px)},${n1(by + py)} ${n1(bx - px)},${n1(by - py)}" class="${c}h"/>`;
  }
  const TM = (x, y, lines, o) => lines.map((s, k) => T(x, y + k * ((o && o.lh) || 17), s, Object.assign({ a: 'middle' }, o || {}))).join('');
  const BOX = (x, y, w, h, lines, c, tc) => RC(x, y, w, h, c || 'bx') + TM(x + w / 2, y + h / 2 - (lines.length - 1) * 8.5 + 5, lines, { c: tc || '' });
  const SVG = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" focusable="false">${body}</svg>`;
  const LEG = (x, y, items, dx) => items.map((it, k) => { const xx = x + (dx ? k * dx : 0), yy = y + (dx ? 0 : k * 19); return L(xx, yy - 5, xx + 22, yy - 5, it[0]) + T(xx + 28, yy, it[1], { c: 'lg' }); }).join('');
  const smp = (fn, a, b, n) => Array.from({ length: (n || 60) + 1 }, (_, k) => { const t = a + (b - a) * k / (n || 60); return fn(t); });

  // Zaman/veri grafikleri için koordinat sistemi
  function frame(o) {
    const W = o.w || 520, H = o.h || 300, m = Object.assign({ l: 46, r: 14, t: 14, b: 44 }, o.m || {});
    const X = (v) => m.l + (v - o.x[0]) / (o.x[1] - o.x[0]) * (W - m.l - m.r);
    const Y = (v) => H - m.b - (v - o.y[0]) / (o.y[1] - o.y[0]) * (H - m.t - m.b);
    let s = '';
    (o.shade || []).forEach(b => { s += RC(X(b[0]), m.t, X(b[1]) - X(b[0]), H - m.b - m.t, 'sh', 0); });
    (o.yt || []).forEach(v => { s += L(m.l, Y(v), W - m.r, Y(v), 'gr') + T(m.l - 6, Y(v) + 4.5, (o.yf || String)(v), { a: 'end', c: 'tk' }); });
    (o.xt || []).forEach(v => { s += L(X(v), H - m.b, X(v), H - m.b + 5, 'ax') + T(X(v), H - m.b + 19, (o.xf || String)(v), { a: 'middle', c: 'tk' }); });
    s += L(m.l, m.t - 4, m.l, H - m.b, 'ax') + L(m.l, H - m.b, W - m.r + 4, H - m.b, 'ax');
    if (o.xl) s += T((m.l + W - m.r) / 2, H - 5, o.xl, { a: 'middle', c: 'lb' });
    if (o.yl) s += T(13, (m.t + H - m.b) / 2, o.yl, { a: 'middle', c: 'lb', r: -90 });
    return { X, Y, W, H, m, s, line: (pts, c) => PL(pts.map(p => [X(p[0]), Y(p[1])]), c) };
  }
  // İktisat diyagramı ekseni: oklu eksenler, uç etiketleri, isteğe bağlı işaretler
  function E(o) {
    const W = o.w || 520, H = o.h || 336, m = Object.assign({ l: 54, r: 26, t: 30, b: 50 }, o.m || {});
    const X = (v) => m.l + v / o.xm * (W - m.l - m.r), Y = (v) => H - m.b - v / o.ym * (H - m.t - m.b);
    let s = AR(m.l, H - m.b, m.l, m.t - 16, 'ax', 8) + AR(m.l, H - m.b, W - m.r + 14, H - m.b, 'ax', 8);
    s += T(m.l + 8, m.t - 10, o.yl || '', { c: 'lb' }) + T(W - m.r + 12, H - m.b + 38, o.xl || '', { a: 'end', c: 'lb' }) + T(m.l - 8, H - m.b + 16, '0', { a: 'end', c: 'tk' });
    (o.xt || []).forEach(t => { s += L(X(t[0]), H - m.b, X(t[0]), H - m.b + 5, 'ax') + T(X(t[0]), H - m.b + 18, t[1], { a: 'middle', c: 'tk' }); });
    (o.yt || []).forEach(t => { s += L(m.l - 5, Y(t[0]), m.l, Y(t[0]), 'ax') + T(m.l - 8, Y(t[0]) + 4.5, t[1], { a: 'end', c: 'tk' }); });
    const P = (pts, c) => PL(pts.map(p => [X(p[0]), Y(p[1])]), c);
    const D = (x, y, lab, dx, dy, c) => CI(X(x), Y(y), 5, c || 'pt') + (lab ? T(X(x) + (dx == null ? 9 : dx), Y(y) + (dy == null ? -8 : dy), lab, { c: 'hd' }) : '');
    const G = (x, y) => L(X(x), Y(y), X(x), Y(0), 'gd') + L(X(x), Y(y), X(0), Y(y), 'gd');
    return { X, Y, W, H, m, s, P, D, G };
  }
  // tanjant noktasında verilen eğimde kayıtsızlık eğrisi: y = A x^(-a)
  function ic(x0, y0, slope, x1, x2) { const a = slope * x0 / y0, A = y0 * Math.pow(x0, a); return smp(x => [x, A * Math.pow(x, -a)], x1, x2, 50); }
  // içbükey PPF (çeyrek elips): yatay uç a, dikey uç b
  const ppfE = (a, b) => smp(t => [a * Math.cos(t), b * Math.sin(t)], 0, Math.PI / 2, 60);
  const ppfAt = (a, b, slope) => { const t = Math.atan(b / (a * slope)); return [a * Math.cos(t), b * Math.sin(t)]; };   // |eğim| = slope olan nokta
  const clipY = (pts, lo, hi) => pts.filter(p => p[1] >= lo && p[1] <= hi);
  // sayı doğrusu: değerleri sıralı gösterir
  function numline(items, o) {
    o = o || {}; const W = 520, H = o.h || 110, lo = o.lo, hi = o.hi, x = (v) => 30 + (v - lo) / (hi - lo) * (W - 60), y = 52;
    let s = AR(16, y, W - 10, y, 'ax', 8) + L(x(0), y - 8, x(0), y + 8, 'ax') + T(x(0), y + 26, '0', { a: 'middle', c: 'tk' });
    items.forEach((it, k) => { s += CI(x(it[0]), y, 6, it[2] || 'pt') + T(x(it[0]), y - 16 - (k % 2) * 0, it[1], { a: 'middle', c: 'hd' }) + T(x(it[0]), y + 26, (it[0] > 0 ? '+' : '') + it[0] + '%', { a: 'middle', c: 'tk' }) + (it[3] ? T(x(it[0]), y + 44, it[3], { a: 'middle', c: 'lg' }) : ''); });
    if (o.cap) s += T(W / 2, H - 6, o.cap, { a: 'middle', c: 'lb' });
    return SVG(W, H, s);
  }
  // yatay çubuk grafik
  function hbars(rows, o) {
    o = o || {}; const W = 520, rh = o.rh || 24, H = 20 + rows.length * rh + 20, lw = o.lw || 170, mx = o.max || Math.max(...rows.map(r => r[1]));
    let s = '';
    rows.forEach((r, k) => { const y = 14 + k * rh, w = (W - lw - 60) * r[1] / mx; s += T(lw - 8, y + rh / 2 + 4, r[0], { a: 'end', c: 'lg' }) + RC(lw, y + 3, w, rh - 8, r[2] || 'b1', 3) + T(lw + w + 6, y + rh / 2 + 4, r[1] + (o.unit || ''), { c: 'tk' }); });
    if (o.cap) s += T(W / 2, H - 4, o.cap, { a: 'middle', c: 'lb' });
    return SVG(W, H, s);
  }

  const F = {};
  const HL = (A, y, x2, lab) => L(A.X(0), A.Y(y), A.X(x2), A.Y(y), 'gd') + (lab ? T(A.X(0) - 8, A.Y(y) + 4.5, lab, { a: 'end', c: 'tk' }) : '');
  const VL = (A, x, y2, lab) => L(A.X(x), A.Y(0), A.X(x), A.Y(y2), 'gd') + (lab ? T(A.X(x), A.Y(0) + 18, lab, { a: 'middle', c: 'tk' }) : '');
  // akış şeması: kutular soldan sağa oklarla
  function flow(items, o) {
    o = o || {}; const W = 520, bw = o.bw || 112, bh = o.bh || 64, n = items.length, gap = (W - 20 - n * bw) / Math.max(1, n - 1), y = o.y || 20, H = y + bh + (o.extra || 24);
    let s = '';
    items.forEach((it, k) => { const x = 10 + k * (bw + gap); s += BOX(x, y, bw, bh, it[0], it[1] || 'bx'); if (k < n - 1) s += AR(x + bw + 3, y + bh / 2, x + bw + gap - 3, y + bh / 2, 'ar', 8); });
    if (o.cap) s += T(W / 2, H - 6, o.cap, { a: 'middle', c: 'lb' });
    return SVG(W, H, s);
  }
  // yığılmış yatay çubuk: rows = [etiket, [[değer, sınıf, yazı?], ...]]
  function stack(rows, o) {
    o = o || {}; const W = 520, lw = o.lw || 110, rh = o.rh || 34, H = 16 + rows.length * rh + (o.leg ? 34 : 10), tot = o.total || 100, bw = W - lw - 20;
    let s = '';
    rows.forEach((r, k) => {
      const y = 10 + k * rh; let x = lw;
      s += T(lw - 8, y + rh / 2 + 3, r[0], { a: 'end', c: 'lg' });
      r[1].forEach(seg => { const w = bw * seg[0] / tot; s += RC(x, y + 4, w - 1.5, rh - 12, seg[1], 2) + (w > 26 ? T(x + w / 2, y + rh / 2 + 3, seg[2] == null ? String(seg[0]) : seg[2], { a: 'middle', c: seg[1] === 'b0' ? 'hd' : 'tw' }) : ''); x += w; });
    });
    if (o.leg) s += o.leg.map((it, k) => RC(lw + k * (bw / o.leg.length), H - 22, 14, 12, it[0], 2) + T(lw + k * (bw / o.leg.length) + 19, H - 12, it[1], { c: 'lg' })).join('');
    return SVG(W, H, s);
  }
  // dambıl (önce-sonra) grafiği: rows = [etiket, a, b]
  function dumbbell(rows, o) {
    o = o || {}; const W = 520, lw = o.lw || 150, rh = o.rh || 36, H = 46 + rows.length * rh + 26, lo = o.lo || 0, hi = o.hi || 1, X = (v) => lw + (v - lo) / (hi - lo) * (W - lw - 54), vf = o.vf || String;
    let s = '';
    (o.ticks || []).forEach(t => { s += L(X(t), 34, X(t), H - 30, 'gr') + T(X(t), H - 12, (o.tf || String)(t), { a: 'middle', c: 'tk' }); });
    rows.forEach((r, k) => {
      const y = 50 + k * rh, a = Math.min(r[1], r[2]), b = Math.max(r[1], r[2]), aFirst = r[1] <= r[2];
      s += T(lw - 12, y + 4, r[0], { a: 'end', c: 'lg' }) + L(X(r[1]), y, X(r[2]), y, 'l5') + CI(X(r[1]), y, 6, 'pt') + CI(X(r[2]), y, 6, 'ptp');
      s += T(X(a) - 11, y + 4, vf(a), { a: 'end', c: aFirst ? 'tk' : 'tp' }) + T(X(b) + 11, y + 4, vf(b), { c: aFirst ? 'tp' : 'tk' });
    });
    if (o.leg) s += CI(lw, 14, 6, 'pt') + T(lw + 12, 18, o.leg[0], { c: 'lg' }) + CI(lw + 170, 14, 6, 'ptp') + T(lw + 182, 18, o.leg[1], { c: 'lg' });
    return SVG(W, H, s);
  }
  // Lorenz eğrisi (beşte bir payları, %)
  function lorenz(series, o) {
    o = o || {}; const A = frame({ w: 520, h: 330, x: [0, 100], y: [0, 100], xt: [0, 20, 40, 60, 80, 100], yt: [0, 20, 40, 60, 80, 100], xl: 'Nüfusun birikimli payı (en yoksuldan), %', yl: 'Gelirin birikimli payı, %', m: { l: 48, b: 46 } });
    let s = A.s + A.line([[0, 0], [100, 100]], 'l5 dsh thin') + T(A.X(56), A.Y(62), 'tam eşitlik', { c: 'lg', r: -33 });
    series.forEach(se => { let c = 0; const pts = [[0, 0]].concat(se[1].map((v, k) => { c += v; return [20 * (k + 1), c]; })); s += A.line(pts, se[2]) + pts.slice(1, 5).map(p => CI(A.X(p[0]), A.Y(p[1]), 3.5, 'pt')).join(''); });
    s += LEG(70, 30, series.map(se => [se[2], se[0]]));
    return SVG(A.W, A.H, s);
  }

  /* ======================= Bölüm 1 ======================= */
  F.compound = (() => {
    const A = frame({ w: 520, h: 280, x: [0, 10], y: [95, 140], xt: [0, 2, 4, 6, 8, 10], yt: [100, 110, 120, 130, 140], xl: 'Yıl', yl: 'Çıktı endeksi' });
    const p = (g) => smp(t => [t, 100 * Math.pow(1 + g, t)], 0, 10, 20);
    let s = A.s + A.line(p(0.03), 'l1') + A.line(p(0.01), 'l2') + CI(A.X(10), A.Y(134.4), 5, 'ptp') + CI(A.X(10), A.Y(110.5), 5, 'pt');
    s += T(A.X(10) - 8, A.Y(134.4) - 10, '134.4', { a: 'end', c: 'tp' }) + T(A.X(10) - 8, A.Y(110.5) - 10, '110.5', { a: 'end', c: 'tb' }) + LEG(70, 30, [['l1', 'yılda %3'], ['l2', 'yılda %1']]);
    return { t: 'Bileşik büyüme: 100 endeksi, 10 yıl', n: 'Her yılın artışı en son düzeye göre hesaplanır. Yılda %3 büyüme 10 yılda %34.4, yılda %1 büyüme %10.5 birikimli artış verir. Küçük görünen yıllık farklar zamanla büyük gelir farkına dönüşür.', svg: SVG(A.W, A.H, s) };
  })();
  F.growthpov = (() => {
    const W = 520, H = 230, base = 170, sc = 11, bw = 26;
    const panels = [['Başlangıç', [4, 4, 6, 6], 'ortalama 5 · yoksulluk %50'], ['Eşit kazanç', [5, 5, 7, 7], 'ortalama 6 · yoksulluk %0'], ['Kazanç en üste', [4, 4, 6, 10], 'ortalama 6 · yoksulluk %50']];
    let s = '';
    panels.forEach((p, k) => {
      const x0 = 18 + k * 170;
      s += T(x0 + 70, 18, p[0], { a: 'middle', c: 'hd' });
      p[1].forEach((v, j) => { const x = x0 + j * (bw + 8), h = v * sc; s += RC(x, base - h, bw, h, v < 5 ? 'b2' : 'b1', 3) + T(x + bw / 2, base - h - 6, String(v), { a: 'middle', c: 'tk' }); });
      s += L(x0 - 6, base - 5 * sc, x0 + 4 * (bw + 8), base - 5 * sc, 'gd') + L(x0 - 6, base, x0 + 4 * (bw + 8), base, 'ax') + T(x0 + 70, base + 20, p[2], { a: 'middle', c: 'lg' });
    });
    s += T(W / 2, H - 8, 'Kesikli çizgi: yoksulluk sınırı 5 birim. Mavi çubuklar sınırın altındaki haneler.', { a: 'middle', c: 'lb' });
    return { t: 'Aynı büyüme, farklı yoksulluk sonucu', n: 'Dört eşit büyüklükte hane, sınır 5. İki senaryoda da ortalama gelir 5\'ten 6\'ya (%20) çıkıyor. Kazanç herkese yayılırsa yoksulluk %50\'den 0\'a iner; kazancın hepsi en zengin haneye giderse yoksulluk %50\'de kalır.', svg: SVG(W, H, s) };
  })();
  F.lorenzBR = { t: 'Brezilya\'da gelir dağılımı: Lorenz eğrisi, 1981 ve 2016', n: 'Tablo 1.1\'deki beşte bir payları. 1981: en yoksul %20 gelirin %2.89\'unu, en zengin %20 %61.67\'sini alıyor; 2016: %3.2 ve %58.3. Eğri eşitlik doğrusundan ne kadar uzaksa eşitsizlik o kadar büyük; Gini bu arada kalan alanın üçgen alanına oranı.', svg: lorenz([['Brezilya 1981', [2.89, 6.01, 10.59, 18.84, 61.67], 'l2'], ['Brezilya 2016', [3.2, 7.3, 12, 19.2, 58.3], 'l1']]) };
  F.hdi = {
    t: 'HDI nasıl kurulur?', n: 'Üç boyut ortak ölçeğe çevrilir ve geometrik ortalamayla birleştirilir: her boyuta eşit ağırlık, bir boyuttaki düşük başarı endeksi sert biçimde aşağı çeker. Gelir boyutunda artan gelire giderek daha az ağırlık verilir (logaritma). HDI 0 ile 1 arasındadır.',
    svg: (() => { let s = BOX(10, 20, 150, 66, ['Sağlık', 'doğumda yaşam', 'beklentisi'], 'bxw') + BOX(185, 20, 150, 66, ['Eğitim', 'ortalama ve', 'beklenen okul yılı'], 'bxw') + BOX(360, 20, 150, 66, ['Yaşam standardı', 'kişi başı GNI', '(PPP)'], 'bxw');
      s += AR(85, 88, 230, 140, 'ar', 8) + AR(260, 88, 260, 140, 'ar', 8) + AR(435, 88, 290, 140, 'ar', 8) + BOX(170, 142, 180, 56, ['geometrik ortalama', 'HDI (0–1)'], 'bxp');
      return SVG(520, 210, s); })()
  };
  F.ihdi = { t: 'HDI ve eşitsizliğe göre düzeltilmiş HDI, 2023', n: 'IHDI her boyutu eşitsizlik ölçüsünde aşağı çeker. Kayıp: Türkiye %17.0 (0.853 → 0.708), Romanya %10.3, Sırbistan %7.3. Türkiye ortak 169 ülkelik örneklemde HDI\'de 46., IHDI\'de 60. sırada: 14 basamak düşüş.', svg: dumbbell([['Türkiye', 0.853, 0.708], ['Romanya', 0.845, 0.758], ['Sırbistan', 0.833, 0.772]], { lo: 0.6, hi: 0.9, ticks: [0.6, 0.7, 0.8, 0.9], vf: v => v.toFixed(3), leg: ['HDI', 'IHDI (eşitsizliğe göre)'] }) };
  F.capab = { t: 'Kaynaklar, yapabilirlikler, işlevler (Sen)', n: 'Aynı otobüs parası (kaynak) iki kişiye farklı fırsat verir. Erişilebilir hat varsa kliniğe gitmek mümkündür (yapabilirlik) ve kişi gidip bakım alır (işlev). Binilemeyen otobüs aynı parayı işe yaramaz kılar. Kullanılmasa da bir yapabilirlik değerlidir.', svg: flow([[['Kaynaklar', 'para, zaman,', 'hizmet, haklar'], 'bx'], [['Yapabilirlikler', 'gerçek', 'fırsatlar'], 'bxp'], [['İşlevler', 'fiilen ulaşılan', 'durumlar'], 'bxw']], { bw: 150, bh: 70, cap: 'Dönüşümü kişisel durum ve çevre belirler: mesafe, araç erişimi, güvenlik, bakım yükü.' }) };
  F.sdgprog = { t: 'SDG hedeflerinde ilerleme (BM 2026 değerlendirmesi)', n: 'Eğilim verisi olan 139 hedefin dağılımı. Yalnızca %15\'i ulaşılmış ya da yolunda. 169 hedefin 30\'u yeterli veri olmadığı için değerlendirilemedi. Değerlendirilenlerin yaklaşık üçte ikisi marjinal ilerleme, durgunluk ya da gerileme gösteriyor.', svg: stack([['139 hedef', [[15, 'b3', '%15'], [21, 'b2', '%21'], [32, 'b0', '%32'], [17, 'b4', '%17'], [15, 'b1', '%15']]]], { lw: 80, rh: 50, leg: [['b3', 'yolunda'], ['b2', 'orta'], ['b0', 'marjinal'], ['b4', 'durgun'], ['b1', 'gerileme']] }) };
  F.goaltarget = { t: 'Hedef, alt hedef, gösterge: Goal 10 örneği', n: 'Goal (amaç) bir hedef koyar, target (alt hedef) ulaşılacak sonucu belirtir, indicator (gösterge) ilerlemeyi ölçer. Alt hedef 10.1: en yoksul %40\'ın geliri ulusal ortalamadan hızlı büyüsün. Gösterge 10.1.1 iki büyüme oranını karşılaştırır: %3 ve %2 ise yoksullar oransal olarak daha hızlı kazanmış.', svg: flow([[['Goal 10', 'ülke içi ve ülkeler', 'arası eşitsizliği azalt'], 'bx'], [['Target 10.1', 'alt %40 daha', 'hızlı büyüsün'], 'bxp'], [['Indicator 10.1.1', 'alt %40 ve toplam', 'kişi başı büyüme'], 'bxw']], { bw: 152, bh: 70 }) };

  /* ======================= Bölüm 3 ======================= */
  F.rostow = (() => {
    const W = 520, H = 250, base = 236, st = [['1. Geleneksel'], ['2. Geçiş'], ['3. Kalkış', '(take-off)'], ['4. Olgunluğa', 'yürüyüş'], ['5. Kitlesel', 'tüketim']];
    let s = '';
    st.forEach((n, k) => { const x = 12 + k * 100, h = 34 + k * 38, y = base - h; s += RC(x, y, 96, h, k === 2 ? 'bxp' : 'bx', 4) + TM(x + 48, y + 21, n, { c: 'lg', lh: 15 }); });
    s += AR(20, 30, 200, 30, 'ar1', 9) + T(210, 34, 'herkes için aynı yol varsayımı', { c: 'tp' });
    return { t: 'Rostow\'un büyüme aşamaları (Box 3.1)', n: 'Modernleşme kuramının simgesi: gelişmekte olan ülkeler Batı\'nın geçtiği beş aşamadan geçerek kalkınır; Batı yardımı geçişi hızlandırır ve ülkeleri kapitalist blokta tutar. Eleştiri: tek ve ortak bir yol varsayar; tarih ve uluslararası koşullar farklıdır.', svg: SVG(W, H, s) };
  })();
  F.linkages = { t: 'Hirschman: geri ve ileri bağlantılar', n: 'Stratejik bir sanayi, girdi sağlayan yerel sanayileri (geri bağlantı) ve çıktısını işleyen sanayileri (ileri bağlantı) uyarır. Hirschman\'a göre bu bağlantılar ancak devlet yerel girdi kullanımını ve ihracat öncesi yerel işlemeyi zorunlu kılarsa gelişir.', svg: flow([[['Girdi tedarikçileri', '(geri bağlantı)'], 'bx'], [['Stratejik sanayi', 'örneğin çelik'], 'bxp'], [['Çıktıyı işleyenler', '(ileri bağlantı)'], 'bx']], { bw: 150, bh: 62 }) };
  F.tot = (() => {
    const A = frame({ w: 520, h: 270, x: [0, 30], y: [40, 120], xt: [0, 10, 20, 30], yt: [50, 75, 100], xl: 'Yıl', yl: 'Emtia / mamul fiyat oranı' });
    const pts = smp(t => [t, 100 - 1.3 * t + 9 * Math.sin(t * 1.7) + 4 * Math.sin(t * 4.1)], 0, 30, 90);
    let s = A.s + A.line(pts, 'l1') + A.line([[0, 100], [30, 61]], 'l2 dsh') + T(A.X(12), A.Y(116), 'oynaklık (volatility)', { c: 'tp' }) + T(A.X(30), A.Y(48), 'düşen eğilim', { a: 'end', c: 'tb' });
    return { t: 'Prebisch–Singer: dış ticaret hadleri (şematik)', n: 'Emtia ihracatçısı ülkeler için üç sorun: (1) gelir esnekliği: gelir arttıkça tarım, petrol ve maden ürünlerine harcanan pay düşer; (2) dış ticaret hadleri: ithal mamuller ve teknoloji emtiadan hızlı pahalanır; (3) gelir oynaklığı: emtia fiyatları yıldan yıla sert dalgalanır. Sonuç: ithal ikameci sanayileşme (ISI) önerisi.', svg: SVG(A.W, A.H, s) };
  })();
  F.geese = (() => {
    const W = 520, H = 210, pts = [[60, 60, 'Japonya'], [170, 100, 'G. Kore, Tayvan'], [280, 140, 'Güneydoğu Asya'], [390, 180, 'Çin']];
    let s = '';
    pts.forEach((p, k) => { s += CI(p[0], p[1], 9, k ? 'pt' : 'ptp') + T(p[0] + 16, p[1] + 5, p[2], { c: k ? 'lg' : 'tp' }); if (k) s += AR(pts[k - 1][0] + 10, pts[k - 1][1] + 6, p[0] - 10, p[1] - 6, 'ar', 8); });
    s += T(260, 30, 'Sanayiler, teknoloji ve beceri öndeki "kuştan" arkadakilere geçer', { a: 'middle', c: 'lb' });
    return { t: 'Uçan kazlar düzeni (Box 3.3)', n: 'Japonya önce ihracatla kendi sanayileşmesini finanse etti, hafif sanayiden ağır sanayiye geçti. Ücretleri yükselince artık rekabet edemediği sanayileri Kore ve Tayvan\'daki, sonra Güneydoğu Asya\'daki yatırımlarına devretti; teknoloji ve bilgi de onlarla gitti. Metafor Kojima\'ya (ve Akamatsu\'ya) dayanır.', svg: SVG(W, H, s) };
  })();

  /* ======================= Bölüm 4 ======================= */
  F.surplus = { t: 'Artı değer: sekiz saatlik bir iş günü (basitleştirilmiş)', n: 'Marksist kuramda sömürü düşük ücretle aynı şey değildir; üretim içindeki bir ilişkidir. Varsayım: günün dört saati işçinin ücretinin değerini yeniden üretir, dört saati sermayenin el koyduğu artı değeri üretir. Tam günün ücretinin ödenmesi bu kuramsal ayrımı ortadan kaldırmaz. Artı değer toplam satış geliriyle karıştırılmamalı.', svg: stack([['8 saat', [[50, 'b2', '4 saat: ücretin değeri'], [50, 'b1', '4 saat: artı değer']]]], { lw: 60, rh: 56 }) };
  F.coreper = (() => {
    const W = 520, H = 250;
    let s = CI(260, 125, 108, 'bx') + CI(260, 125, 70, 'bxw') + CI(260, 125, 36, 'bxp');
    s += T(260, 130, 'merkez', { a: 'middle', c: 'tp' }) + T(260, 78, 'yarı-çevre', { a: 'middle', c: 'lg' }) + T(260, 38, 'çevre', { a: 'middle', c: 'lg' });
    s += AR(400, 125, 302, 125, 'ar2', 9) + T(408, 120, 'artığın akışı', { c: 'tb' }) + T(408, 138, '(Frank, Amin)', { c: 'lb' });
    return { t: 'Wallerstein: merkez, yarı-çevre, çevre', n: 'Bağımlılık yaklaşımı yoksul ülkelerin aynı yolun önceki bir aşamasında olduğu fikrine itiraz eder: uluslararası ilişkiler az gelişmişliği yeniden üretir ve faydayı merkeze aktarır. Wallerstein dünyayı iki tekdüze gruba değil, arada yarı-çevrenin de olduğu üç konuma ayırır. Radikal öneri: eşitsiz ilişkilerden kopmak (delinking, Box 4.4 Küba).', svg: SVG(W, H, s) };
  })();
  F.triple = { t: 'Evans: Brezilya\'da üçlü ittifak', n: 'Bağımlı kalkınma (Cardoso, Faletto, Evans): bağımlılık içinde de sanayileşme mümkün ama faydası dışlayıcı olabilir. Brezilya\'da devlet, çok uluslu şirketler ve büyük yerli firmalar otomobil ve petrokimya gibi sektörlerde ittifak kurdu. Soru artık "sanayileşme olur mu?" değil, "nasıl bir büyüme, kimin kontrolünde, kazanç kime?"', svg: (() => { let s = BOX(185, 16, 150, 54, ['Devlet'], 'bxp') + BOX(20, 150, 170, 54, ['Çok uluslu şirketler'], 'bx') + BOX(330, 150, 170, 54, ['Büyük yerli firmalar'], 'bx'); s += L(225, 72, 120, 148, 'ar') + L(295, 72, 410, 148, 'ar') + L(192, 177, 328, 177, 'ar') + T(260, 128, 'otomobil, petrokimya', { a: 'middle', c: 'lb' }); return SVG(520, 214, s); })() };

  /* ======================= Büyüme kuramları ======================= */
  F.hd = { t: 'Harrod–Domar: aynı yatırım, farklı kapasite büyümesi', n: 'Kapasite büyümesi = yatırım payı ÷ sermaye-çıktı oranı − aşınma. Yatırım payı %20, aşınma %3: oran 2.5 ise 20/2.5 − 3 = %5, oran 4 ise 20/4 − 3 = %2. Oran bir sermaye gereksinimidir, evrensel bir verimlilik puanı değil; yeni kapasitenin kullanılması talep, beceri ve altyapıya bağlı.', svg: hbars([['v = 2.5', 5, 'b1'], ['v = 4', 2, 'b2']], { lw: 90, rh: 38, unit: '%', max: 6 }) };
  F.dimret = (() => {
    const A = E({ xm: 14, ym: 9, xl: 'Sermaye K (işçi 4 sabit)', yl: 'Çıktı Y', xt: [[4, '4'], [8, '8'], [12, '12']], yt: [[4, '4'], [5.66, '5.66'], [6.93, '6.93']] });
    let s = A.s + A.P(smp(k => [k, 2 * Math.sqrt(k)], 0, 14, 60), 'l1') + A.D(4, 4, '') + A.D(8, 5.66, '') + A.D(12, 6.93, '') + A.G(4, 4) + A.G(8, 5.66) + A.G(12, 6.93);
    s += T(A.X(6), A.Y(5.0), '+1.66', { a: 'middle', c: 'tg' }) + T(A.X(10), A.Y(6.5), '+1.27', { a: 'middle', c: 'tb' });
    return { t: 'Azalan marjinal getiri (Solow)', n: 'Örnek üretim fonksiyonu $Y = \\sqrt{K L}$, işçi 4 sabit: K = 4 → Y = 4, K = 8 → 5.66, K = 12 → 6.93. Eşit sermaye eklemeleri giderek daha az ek çıktı verir (+1.66, sonra +1.27). İki girdiyi birlikte ikiye katlamak (8, 8) ise çıktıyı ikiye katlar (8): ölçeğe sabit getiri. Azalan marjinal verim ile ölçek getirisi farklı şeyler.', svg: SVG(A.W, A.H, s) };
  })();
  F.solow = (() => {
    const A = E({ xm: 10, ym: 6, xl: 'İşçi başı sermaye k', yl: 'işçi başı', xt: [[6.25, 'k*']] });
    const f = k => 2.2 * Math.sqrt(k);
    let s = A.s + A.P(smp(k => [k, f(k)], 0, 10, 60), 'l5') + A.P(smp(k => [k, 0.4 * f(k)], 0, 10, 60), 'l1') + A.P([[0, 0], [10, 3.52]], 'l2');
    s += A.D(6.25, 0.4 * f(6.25), '') + VL(A, 6.25, 0.4 * f(6.25));
    s += LEG(150, 28, [['l5', 'çıktı f(k)'], ['l1', 'yatırım s·f(k)'], ['l2', 'gereken (δ + n)k']]);
    s += AR(A.X(2.2), A.Y(1.05), A.X(3.6), A.Y(1.05), 'ar1', 8) + AR(A.X(9.4), A.Y(1.15), A.X(8), A.Y(1.15), 'ar1', 8);
    return { t: 'Solow modelinde durağan durum', n: 'Yatırım (s·y) aşınan sermayeyi yenilemeye (δk) ve yeni işçileri donatmaya (nk) yetmeli; fazlası işçi başı sermayeyi artırır. Kesişimde (k*) işçi başı sermaye ve çıktı artık yükselmez, toplam çıktı istihdamla büyümeye devam eder. Örnek: k = 100, y = 40, s = %20, n = %2, δ = %5 → 8 − 5 − 2 = 1 birim artış.', svg: SVG(A.W, A.H, s) };
  })();
  F.levelgrowth = (() => {
    const A = frame({ w: 520, h: 290, x: [0, 20], y: [90, 190], xt: [0, 5, 10, 15, 20], yt: [100, 125, 150, 175], xl: 'Yıl', yl: 'İşçi başı çıktı endeksi' });
    const p = (a, g) => smp(t => [t, a * Math.pow(1 + g, t)], 0, 20, 40);
    let s = A.s + A.line(p(100, 0.03), 'l1') + A.line(p(110, 0.02), 'l3') + A.line(p(100, 0.02), 'l5');
    s += T(A.X(20) - 4, A.Y(180.6) - 8, '180.6', { a: 'end', c: 'tp' }) + T(A.X(20) - 4, A.Y(163.5) - 8, '163.5', { a: 'end', c: 'tg' }) + T(A.X(20) - 4, A.Y(148.6) + 16, '148.6', { a: 'end', c: 'tk' });
    s += LEG(70, 28, [['l1', '100, yılda %3 (büyüme avantajı)'], ['l3', '110, yılda %2 (düzey avantajı)'], ['l5', '100, yılda %2 (temel)']]);
    return { t: 'Düzey avantajı ve büyüme avantajı', n: 'Düzey avantajı geliri sürekli %10 yukarıda tutar (163.5 / 148.6 = 1.10). Büyüme hızı avantajı ise oransal farkı her yıl açar (180.6). Solow\'da daha yüksek tasarruf geçici bir hızlanma ve kalıcı olarak daha yüksek düzey getirir; kalıcı hızlı büyüme ancak teknolojik ilerlemeyle olur.', svg: SVG(A.W, A.H, s) };
  })();
  F.converge = { t: 'Koşullu yakınsama: farklı varış noktaları', n: 'İki ekonomi de on yılda kalan açığının yarısını kapatıyor. A: 40 → 50 (hedef 60), B: 60 → 80 (hedef 100). İkisi de kendi durağan durumuna yaklaşıyor ama aradaki fark 20\'den 30\'a açılıyor. Koşullu yakınsama otomatik eşitlenme demek değildir; yoksulluk tek başına hızlı büyümeyi garanti etmez.', svg: dumbbell([['Ekonomi A (hedef 60)', 40, 50], ['Ekonomi B (hedef 100)', 60, 80]], { lw: 160, lo: 30, hi: 105, ticks: [40, 60, 80, 100], leg: ['başlangıç', 'on yıl sonra'] }) };
  F.spill = { t: 'Ar-Ge: özel ve toplumsal getiri', n: 'Yeni teknik 100\'e mal oluyor; firmanın beklenen faydası 80, öteki firmalara yayılan fayda 50. Özel net fayda 80 − 100 = −20 (firma yapmaz), toplumsal net fayda 80 + 50 − 100 = +30 (toplum kazanır). Yayılma (spillover) Ar-Ge politikasına gerekçe verir (Romer); ama desteğin de maliyeti var.', svg: hbars([['Ar-Ge maliyeti', 100, 'b2'], ['Firmanın faydası', 80, 'b1'], ['Toplumsal fayda (80 + 50)', 130, 'b3']], { lw: 170, rh: 34, max: 140 }) };
  F.gacc = { t: 'Büyüme muhasebesi örneği (%5 çıktı büyümesi)', n: 'Katkı = girdinin büyümesi × ağırlığı. Sermaye 6 × 0.4 = 2.4 puan, istihdam 2 × 0.6 = 1.2, işçi başı beşeri sermaye 1 × 0.6 = 0.6; kalan TFP kalıntısı 5 − 4.2 = 0.8. Beşeri sermaye ölçülmezse kalıntı 1.4\'e çıkar: bu yeni bir icat değil, ölçülmeyen becerinin TFP\'ye yazılmasıdır.', svg: stack([['beceri ölçüldü', [[2.4, 'b1', '2.4 K'], [1.2, 'b2', '1.2 L'], [0.6, 'b4', '0.6 h'], [0.8, 'b3', '0.8 TFP']]], ['beceri ölçülmedi', [[2.4, 'b1', '2.4 K'], [1.2, 'b2', '1.2 L'], [1.4, 'b3', '1.4 TFP']]]], { lw: 120, rh: 44, total: 5.2 }) };
  F.devacc = { t: 'Kalkınma muhasebesi: farklar çarpılır', n: 'B ekonomisinde işçi başı sermaye ve beşeri sermaye A\'nın iki katı, TFP %50 yüksek. Bu girdilerde ölçeğe sabit getiri olduğu için ikisini birlikte ikiye katlamak çıktıyı ikiye katlar; TFP 1.5 ile çarpınca B\'nin işçi başı çıktısı 2 × 1.5 = 3 kat. Muhasebe farkları tarif eder, tarihsel ve kurumsal nedenleri açıklamaz.', svg: hbars([['Ekonomi A', 1, 'b4'], ['girdiler iki katı', 2, 'b2'], ['ve TFP × 1.5', 3, 'b1']], { lw: 150, rh: 34, unit: ' kat', max: 3.4 }) };
  F.realloc = { t: 'Sektörler arası yeniden dağılım', n: 'Sektör verimlilikleri sabit (10 ve 30), yalnızca istihdam payları değişiyor: %70/%30 → %60/%40. Ortalama 0.7·10 + 0.3·30 = 16\'dan 0.6·10 + 0.4·30 = 18\'e çıkar: yalnızca yeniden dağılımla %12.5 artış (McMillan ve Rodrik). Ters yönlü göç ortalamayı düşürür. Sektörel ve faktör muhasebesi örtüşür, katkıları toplanmaz.', svg: stack([['önce (ort. 16)', [[70, 'b0', '%70 düşük (10)'], [30, 'b1', '%30 yüksek (30)']]], ['sonra (ort. 18)', [[60, 'b0', '%60 düşük (10)'], [40, 'b1', '%40 yüksek (30)']]]], { lw: 110, rh: 44 }) };

  /* ======================= Piyasalar, devlet, kurumlar ======================= */
  F.actors = { t: 'Piyasalar, devlet ve sivil toplum', n: 'Üçünün sorumlulukları örtüşür ama düzenleyici ilkeleri farklıdır. Piyasa: fiyat, rekabet, sözleşme (üretim, mübadele, yenilik). Devlet: kamu otoritesi ve kolektif karar (kurallar, hizmetler, yeniden dağıtım, istikrar). Sivil toplum: dernekleşme, işbirliği, seferberlik (temsil, izleme, kolektif eylem). Su hizmeti örneği: firma şebekeyi işletir, devlet fiyat ve kapsamı düzenler, dernekler kullanıcıları temsil eder.', svg: (() => { let s = BOX(185, 12, 150, 58, ['Devlet', 'kamu otoritesi'], 'bxp') + BOX(20, 150, 160, 58, ['Piyasalar', 'fiyat, rekabet'], 'bx') + BOX(340, 150, 160, 58, ['Sivil toplum', 'dernek, hareket'], 'bxw'); s += L(220, 72, 120, 148, 'ar') + L(300, 72, 410, 148, 'ar') + L(182, 179, 338, 179, 'ar') + T(260, 130, 'örnek: su hizmeti', { a: 'middle', c: 'lb' }); return SVG(520, 218, s); })() };
  F.embedded = (() => {
    const W = 520, H = 252, x0 = 150, y0 = 62, cw = 175, rh = 86;
    let s = T(x0 + cw, 22, 'Toplumla yararlı bağlar', { a: 'middle', c: 'hd' }) + T(x0 + cw / 2, y0 - 10, 'zayıf', { a: 'middle', c: 'lg' }) + T(x0 + cw * 1.5, y0 - 10, 'yapılandırılmış', { a: 'middle', c: 'lg' });
    s += T(20, y0 + rh, 'Bürokratik özerklik', { c: 'hd', r: -90, a: 'middle' }) + T(x0 - 10, y0 + rh / 2 + 5, 'zayıf', { a: 'end', c: 'lg' }) + T(x0 - 10, y0 + rh * 1.5 + 5, 'güçlü', { a: 'end', c: 'lg' });
    const cells = [[['baskıya açık,', 'bilgi zayıf'], 'bx'], [['ele geçirilme', '(capture) riski'], 'bxr'], [['yalıtılmışlık', 'riski'], 'bx'], [['gömülü özerklik', '(Evans)'], 'bxw']];
    cells.forEach((c, k) => { s += BOX(x0 + (k % 2) * cw, y0 + Math.floor(k / 2) * rh, cw, rh, c[0], c[1]); });
    return { t: 'Gömülü özerklik matrisi (Evans 1995)', n: 'Satırlar bağımsızlık (özerklik), sütunlar yararlı bağlantılar. Güçlü bağ + zayıf özerklik = ele geçirilme riski. Güçlü özerklik + zayıf bağ = yalıtılmışlık. Kalkınmacı devlet ikisini birleştirir: bağlantılar bilgi sağlar, özerklik desteklenenleri disipline etme gücünü korur; performans tutmazsa destek geri çekilir.', svg: SVG(W, H, s) };
  })();
  F.oli = { t: 'Dunning\'in OLI paradigması', n: 'Firma neden ihracat ya da lisans yerine yurt dışında kendi kontrolünde üretir? O: firmaya özgü üstünlük (teknoloji, yönetim, sermayeye erişim). L: ev sahibi ülkenin üstünlüğü (kaynak, beceri, pazar). I: bağımsız firmalarla sözleşme yerine işi içeride koordine etmenin faydası. Dört strateji: kaynak, pazar, etkinlik ve stratejik varlık arayışı.', svg: (() => { let s = BOX(10, 16, 150, 70, ['O: Sahiplik', 'teknoloji, yönetim'], 'bxp') + BOX(185, 16, 150, 70, ['L: Konum', 'kaynak, beceri, pazar'], 'bxw') + BOX(360, 16, 150, 70, ['I: İçselleştirme', 'içeride koordinasyon'], 'bx'); s += AR(85, 88, 230, 136, 'ar', 8) + AR(260, 88, 260, 136, 'ar', 8) + AR(435, 88, 290, 136, 'ar', 8) + BOX(170, 138, 180, 52, ['doğrudan yabancı', 'yatırım (FDI)'], 'bxp'); return SVG(520, 200, s); })() };
  F.pbcycle = { t: 'Katılımcı bütçe döngüsü (Brezilya belediyeleri)', n: 'Vatandaş katılımı kamu kaynağının dağılımına bağlanır: toplantılar → öncelikler → bütçe kararı → uygulama → izleme ve bir sonraki döngü. Katılımın anlamı için öneriler gerçek bütçeyi etkilemeli ve onaylanan projeler yapılmalı. Toplantıya gelmek eşit etki demek değil: cinsiyet, etnik köken ve teknik bilgi kimin sesinin geçtiğini etkiler.', svg: flow([[['Mahalle', 'toplantıları'], 'bx'], [['Öncelik', 'seçimi'], 'bx'], [['Bütçe', 'kararı'], 'bxp'], [['Uygulama', 've izleme'], 'bxw']], { bw: 104, bh: 58, cap: 'İzleme sonuçları bir sonraki bütçe döngüsüne geri döner.' }) };

  /* ======================= Yoksulluk ve eşitsizlik ======================= */
  F.depth = (() => {
    const W = 520, H = 210, base = 160, z = 90;
    const G = [[60, 64, 68, 112, 126, 140], [14, 38, 58, 112, 126, 140]];
    let s = '';
    G.forEach((g, k) => { const x0 = 20 + k * 260; s += T(x0 + 110, 18, k ? 'Derin açıklar' : 'Sığ açıklar', { a: 'middle', c: 'hd' }); g.forEach((v, j) => { const x = x0 + j * 38; s += RC(x, base - v, 28, v, v < z ? 'b2' : 'b1', 3); if (v < z) s += L(x + 14, base - v, x + 14, base - z, 'gd'); }); s += L(x0 - 6, base - z, x0 + 226, base - z, 'gd') + L(x0 - 6, base, x0 + 226, base, 'ax'); });
    s += T(W / 2, 190, 'İki grupta da 6 kişiden 3\'ü sınırın altında: sayım oranı aynı (%50).', { a: 'middle', c: 'lb' });
    return { t: 'Yoksulluğun yaygınlığı ve derinliği (FGT)', n: 'Sayım oranı (headcount) sınırın altındakilerin payıdır ve iki grupta aynıdır. Yoksulluk açığı (poverty gap) açıkların derinliğini ölçer: sağdaki grupta çok daha büyük. Şiddet ölçüsü açıkların karesini alarak en derin açıklara daha çok ağırlık verir. Sınırın altında kalsalar bile en yoksulları iyileştirmek açığı ve şiddeti düşürür, sayımı değiştirmez.', svg: SVG(W, H, s) };
  })();
  F.mpi = { t: 'Türkiye\'de çok boyutlu yoksulluk, 2022', n: 'MPI, yoksul sayılanların payını onların yaşadığı yoksunluğun yoğunluğuyla birleştirir. Hane, ağırlıklı yoksunlukların en az üçte birini yaşıyorsa yoksul sayılır. 2014–2022: ulusal oran %43.2\'den %29.1\'e, yoksulların ortalama ağırlıklı yoksunluk puanı %50.4\'ten %45.4\'e düştü. Bölgeler arası fark büyük (Acet Dönmez ve Eriş Dereli 2024).', svg: hbars([['Ankara', 11.4, 'b2'], ['Türkiye geneli', 29.1, 'b1'], ['Şanlıurfa–Diyarbakır', 68.3, 'b4']], { lw: 160, rh: 34, unit: '%', max: 80 }) };
  F.lorenzTR = { t: 'Türkiye\'nin Lorenz eğrisi: 2006 ve 2025 (TÜİK)', n: 'Beşte bir payları: 2006 (2005 geliri) 5.1, 9.9, 14.8, 21.9, 48.4; 2025 (2024 geliri) 6.4, 10.4, 14.6, 20.7, 48.0. Dağılım 2025\'te biraz daha eşit: en düşük gelirli %60\'ın payı %29.8\'den %31.4\'e çıktı. Gini: 2006 0.428, 2014 0.391, 2023 0.420, 2025 0.410.', svg: lorenz([['2006 anketi', [5.1, 9.9, 14.8, 21.9, 48.4], 'l2'], ['2025 anketi', [6.4, 10.4, 14.6, 20.7, 48.0], 'l1']]) };
  F.quintAB = { t: 'Gelir payları: A ülkesi ve B ülkesi', n: 'İki ülke de 100 birim geliri beş eşit nüfus dilimine dağıtıyor. A: 10, 15, 20, 25, 30. B: 3, 7, 12, 20, 58; en zengin beşte bir çok daha fazlasını alıyor. Yoğunlaşmış kaynaklar eğitim, sağlık, güvenlik ve siyasal etkiye eşitsiz erişimi pekiştirebilir. Gelir payları Gini\'nin tek sayılık özetini tamamlar.', svg: stack([['A ülkesi', [[10, 'b0', '10'], [15, 'b0', '15'], [20, 'b2', '20'], [25, 'b2', '25'], [30, 'b1', '30']]], ['B ülkesi', [[3, 'b0', ''], [7, 'b0', '7'], [12, 'b2', '12'], [20, 'b2', '20'], [58, 'b1', '58']]]], { lw: 80, rh: 44, leg: [['b0', 'en yoksul iki dilim'], ['b2', 'orta ve dördüncü'], ['b1', 'en zengin']] }) };
  F.quintTR = { t: 'Beşte bir dilimlerin gelir payı (%)', n: 'OECD 2022 geliri: Danimarka en üst/en alt 4.0 kat, Meksika 7.8, Türkiye 8.0, Şili 10.1, Brezilya 11.2. Türkiye\'de en üst beşte birin payı 2014 anketinde %45.9\'a düştü, 2023\'te %48.7\'ye çıktı; 2025\'te %48.0 ve en alt dilimin 7.5 katı.', svg: stack([['Danimarka', [[9.3, 'b0', '9.3'], [13.9, 'b0', '13.9'], [17.8, 'b2', '17.8'], [22.3, 'b2', '22.3'], [36.8, 'b1', '36.8']]], ['Türkiye (OECD)', [[6.1, 'b0', '6.1'], [10.0, 'b0', '10'], [14.2, 'b2', '14.2'], [20.3, 'b2', '20.3'], [49.3, 'b1', '49.3']]], ['Brezilya', [[4.5, 'b0', ''], [9.6, 'b0', '9.6'], [14.3, 'b2', '14.3'], [21.1, 'b2', '21.1'], [50.6, 'b1', '50.6']]], ['Türkiye 2025', [[6.4, 'b0', '6.4'], [10.4, 'b0', '10.4'], [14.6, 'b2', '14.6'], [20.7, 'b2', '20.7'], [48.0, 'b1', '48.0']]]], { lw: 110, rh: 38 }) };
  F.giniG20 = { t: 'G20\'de Gini (OECD verisi, 2022 geliri)', n: 'Türkiye 0.427 ile OECD örnekleminde üçüncü, G20 örnekleminde (OECD verisi olan 10 ülke) ikinci en yüksek. OECD medyanı 0.312. Dünya Bankası verisiyle 2022 gelir Ginisi: Almanya 0.337, Meksika 0.435, Türkiye 0.445, Brezilya 0.519. Tanımlar farklı olduğu için kaynaklar karıştırılmamalı.', svg: hbars([['Brezilya', 0.451, 'b2'], ['Türkiye', 0.427, 'b1'], ['Meksika', 0.400, 'b2'], ['ABD', 0.396, 'b2'], ['Birleşik Krallık', 0.365, 'b2'], ['Güney Kore', 0.324, 'b2'], ['Almanya', 0.309, 'b2'], ['Fransa', 0.297, 'b2']], { lw: 130, rh: 26, max: 0.5 }) };
  F.transfers = (() => {
    const A = frame({ w: 520, h: 270, x: [0, 2], y: [25, 55], xt: [0, 1, 2], xf: v => ['transfer yok', 'emekli maaşı dahil', 'bütün transferler'][v], yt: [30, 40, 50], yl: 'Gini (0–100)', m: { l: 50, r: 60, b: 44 } });
    let s = A.s + A.line([[0, 52.3], [1, 45.0], [2, 43.9]], 'l1') + A.line([[0, 47.8], [1, 34.1], [2, 29.2]], 'l2');
    [[0, 52.3], [1, 45.0], [2, 43.9]].forEach(p => { s += CI(A.X(p[0]), A.Y(p[1]), 4, 'ptp') + T(A.X(p[0]) + 6, A.Y(p[1]) - 8, p[1].toFixed(1), { c: 'tp' }); });
    [[0, 47.8], [1, 34.1], [2, 29.2]].forEach(p => { s += CI(A.X(p[0]), A.Y(p[1]), 4, 'pt') + T(A.X(p[0]) + 8, A.Y(p[1]) + 18, p[1].toFixed(1), { c: 'tb' }); });
    s += LEG(300, 28, [['l1', 'Türkiye'], ['l2', 'AB-27']]);
    return { t: 'Sosyal transferlerden önce ve sonra Gini (Eurostat, 2025 anketi)', n: 'Türkiye\'nin Ginisi 2025\'te 43.9: 34 ülkelik Avrupa örnekleminde en yüksek. Emekli maaşı dışındaki transferler Türkiye\'de Giniyi yalnızca 1.1 puan, AB-27\'de 4.9 puan düşürüyor. Not: TÜİK sahibinin oturduğu konutun tahmini kirasını gelire katar, Eurostat katmaz (TÜİK 0.410 = 41.0).', svg: SVG(A.W, A.H, s) };
  })();
  F.overlap = (() => {
    const W = 520, H = 224, x0 = 170, y0 = 62, cw = 160, rh = 70;
    let s = T(x0 + cw, 24, 'Ağır maddi ve sosyal yoksunluk', { a: 'middle', c: 'hd' }) + T(x0 + cw / 2, y0 - 10, 'var', { a: 'middle', c: 'lg' }) + T(x0 + cw * 1.5, y0 - 10, 'yok', { a: 'middle', c: 'lg' });
    s += T(x0 - 10, y0 + rh / 2 + 5, 'gelir sınırının altında', { a: 'end', c: 'lg' }) + T(x0 - 10, y0 + rh * 1.5 + 5, 'sınırda ya da üstünde', { a: 'end', c: 'lg' });
    [[['13', 'iki ölçüt de'], 'bxr'], [['19', 'yalnız gelir'], 'bxp'], [['4', 'yalnız yoksunluk'], 'bxp'], [['64', 'hiçbiri'], 'bx']].forEach((c, k) => { s += BOX(x0 + (k % 2) * cw, y0 + Math.floor(k / 2) * rh, cw, rh, c[0], c[1]); });
    return { t: 'Farklı ölçüler farklı çocukları bulur (Türkiye, 2025 anketi)', n: '100 çocuk başına. 13 çocuk iki ölçütü birden karşılıyor; 4 çocuk hane geliri göreli yoksulluk sınırının (medyanın %60\'ı) üstünde olduğu hâlde ağır yoksunluk yaşıyor. Yalnızca gelir taraması ağır yoksun çocukların yaklaşık dörtte birini (4/17) kaçırır.', svg: SVG(W, H, s) };
  })();
  F.thresholds = (() => {
    const W = 520, H = 150, lo = 9000, hi = 13000, X = (v) => 30 + (v - lo) / (hi - lo) * 460, y = 70;
    let s = AR(20, y, 500, y, 'ax', 8);
    [[10048, '%50 sınırı', 'tb'], [12058, '%60 sınırı', 'tb']].forEach(p => { s += L(X(p[0]), y - 26, X(p[0]), y + 10, 'gd') + T(X(p[0]), y - 32, p[1], { a: 'middle', c: p[2] }) + T(X(p[0]), y + 28, '₺' + p[0].toLocaleString('tr-TR'), { a: 'middle', c: 'tk' }); });
    s += CI(X(11000), y, 7, 'ptp') + T(X(11000), y - 14, 'tek yetişkin', { a: 'middle', c: 'tp' }) + T(X(11000), y + 28, '₺11.000', { a: 'middle', c: 'tk' });
    s += T(W / 2, H - 14, 'Aylık harcanabilir gelir: %50 sınırının üstünde, %60 sınırının altında.', { a: 'middle', c: 'lb' });
    return { t: 'Göreli yoksulluk sınırları (TÜİK, 2024 geliri)', n: 'Yıllık eşikler eşdeğer yetişkin başına: medyanın %50\'si ₺120.575 (ayda yaklaşık ₺10.048), %60\'ı ₺144.690 (ayda yaklaşık ₺12.058). Bu sınırlarla yoksulluk oranı %13.0 ve %20.6. Dünya Bankası\'nın mutlak sınırıyla (günlük 8.30 dolar, 2021 PPP) oran %2.5.', svg: SVG(W, H, s) };
  })();

  /* ======================= Çevre ve proje ======================= */
  F.ipat = { t: 'Çevresel etki: I = P × A × T', n: 'Bir nüfusun çevreye etkisi (I) nüfus büyüklüğü (P), refah ya da kişi başı tüketim (A) ve kullanılan teknolojilerin (T) çarpımıdır. Tartışma hangi bileşene ağırlık verileceğidir: nüfus artışı yavaş olsa bile yüksek tüketim büyük baskı yaratabilir; teknoloji kirliliği azaltabilir ama çıkarımı ve tüketimi de kolaylaştırabilir.', svg: flow([[['P', 'nüfus'], 'bx'], [['A', 'refah', '(tüketim)'], 'bx'], [['T', 'teknoloji'], 'bx'], [['I', 'çevresel etki'], 'bxp']], { bw: 110, bh: 64, cap: 'Okların anlamı çarpım: I = P × A × T.' }) };
  F.climtime = (() => {
    const W = 520, H = 200, ev = [[1972, 'Stockholm', 'UNEP'], [1987, 'Brundtland', 'raporu'], [1992, 'Rio Zirvesi', 'UNFCCC'], [1997, 'Kyoto', 'Protokolü'], [2015, 'Paris', 'SDG\'ler'], [2026, 'COP31', 'Antalya']];
    const X = (y) => 30 + (y - 1970) / (2028 - 1970) * 460, y0 = 100;
    let s = AR(18, y0, 505, y0, 'ax', 8);
    ev.forEach((e, k) => { const up = k % 2 === 0, yy = up ? y0 - 18 : y0 + 30; s += CI(X(e[0]), y0, 5, k === ev.length - 1 ? 'ptp' : 'pt') + T(X(e[0]), up ? y0 - 44 : y0 + 26, String(e[0]), { a: 'middle', c: 'tk' }) + T(X(e[0]), up ? y0 - 28 : y0 + 44, e[1], { a: 'middle', c: 'hd' }) + (e[2] ? T(X(e[0]), up ? y0 - 12 : y0 + 60, e[2], { a: 'middle', c: 'lg' }) : ''); });
    return { t: 'Çevre ve iklim işbirliğinin kilometre taşları', n: '1972 Stockholm (ilk BM çevre konferansı, UNEP), 1987 Brundtland raporu (sürdürülebilir kalkınma tanımı), 1988 IPCC, 1992 Rio Yeryüzü Zirvesi (UNFCCC, Gündem 21, Biyolojik Çeşitlilik Sözleşmesi), 1997 Kyoto (bağlayıcı emisyon hedefleri), 2015 Paris (NDC\'ler, 1.5–2°C), 2026 COP31 Antalya.', svg: SVG(W, H, s) };
  })();
  F.projcycle = (() => {
    const W = 520, H = 252, hw = 70, hh = 21, P = [[260, 32, ['Belirleme']], [430, 104, ['Hazırlık']], [362, 214, ['Değerlendirme']], [158, 214, ['Uygulama']], [90, 104, ['Sonrası', 'değerlendirme']]];
    const clip = (x, y, dx, dy) => { const t = Math.min(dx ? (hw + 6) / Math.abs(dx) : 9, dy ? (hh + 6) / Math.abs(dy) : 9); return [x + dx * t, y + dy * t]; };
    let s = '';
    P.forEach((p, k) => { const q = P[(k + 1) % 5], dx = q[0] - p[0], dy = q[1] - p[1], a = clip(p[0], p[1], dx, dy), b = clip(q[0], q[1], -dx, -dy); s += AR(a[0], a[1], b[0], b[1], 'ar1', 8); });
    P.forEach((p, k) => { s += BOX(p[0] - hw, p[1] - hh, hw * 2, hh * 2, p[2], k === 2 ? 'bxp' : 'bx'); });
    s += T(260, 128, 'proje döngüsü (Baum)', { a: 'middle', c: 'lb' });
    return { t: 'Proje döngüsü (Baum 1970, 1978)', n: 'Dünya Bankası için geliştirilen model: belirleme (identification), hazırlık (preparation), değerlendirme/fizibilite (appraisal), uygulama (implementation), sonrası değerlendirme (evaluation). Değerlendirme yeni proje fikrine dönüşünce döngü baştan başlar. Eleştiri: basit ve katı; projenin bırakılması ya da sonlandırılması olasılığını tanımaz.', svg: SVG(W, H, s) };
  })();
  F.logframe = { t: 'Faaliyetten amaca: taşkın projesi', n: 'Mantıksal çerçeve (USAID 1969) faaliyetleri sonuçlara bağlar. Drenaj inşa etmek bir faaliyettir; tamamlanmış drenaj bir çıktıdır (output); evlerde, okullarda ve iş yerlerinde aksamanın azalması sonuçtur (outcome); daha güvenli geçim de genel amaç. İzleme faaliyetlerin tamamlanıp hizmetin sürdüğünü, değerlendirme hayatların iyileşip iyileşmediğini sorar.', svg: flow([[['Faaliyet', 'drenaj inşası'], 'bx'], [['Çıktı', 'tamamlanmış', 'drenaj'], 'bx'], [['Sonuç', 'daha az', 'aksama'], 'bxp'], [['Amaç', 'güvenli', 'geçim'], 'bxw']], { bw: 104, bh: 64 }) };
  F.discount = { t: 'İskonto: gelecekteki 100\'ün bugünkü değeri (%8)', n: 'İskonto faktörü $DF = 1/(1 + r)^t$. %8 ile 1. yıl 1/1.08 = 0.926 → 92.6; 2. yıl 0.857 → 85.7; 10. yıl 0.463 → 46.3. NPV her yılın net faydasını o yılın faktörüyle çarpıp toplar. IRR, NPV\'yi sıfır yapan iskonto oranıdır (Tablo 28.1 örneğinde %13.5).', svg: hbars([['1. yıl', 92.6, 'b1'], ['2. yıl', 85.7, 'b1'], ['5. yıl', 68.1, 'b2'], ['10. yıl', 46.3, 'b2']], { lw: 90, rh: 30, max: 100 }) };

  /* ======================= SDG ======================= */
  F.sdggrid = (() => {
    const G = ['Yoksulluğa son', 'Açlığa son', 'Sağlık ve iyi yaşam', 'Nitelikli eğitim', 'Toplumsal cinsiyet eşitliği', 'Temiz su ve sanitasyon', 'Erişilebilir temiz enerji', 'İnsana yakışır iş ve büyüme', 'Sanayi, yenilik, altyapı', 'Eşitsizliklerin azaltılması', 'Sürdürülebilir şehirler', 'Sorumlu üretim ve tüketim', 'İklim eylemi', 'Sudaki yaşam', 'Karasal yaşam', 'Barış, adalet, güçlü kurumlar', 'Amaçlar için ortaklıklar'];
    const W = 520, cw = 258, rh = 30, H = 9 * rh + 12;
    let s = '';
    G.forEach((g, k) => { const c = k % 2, r = Math.floor(k / 2), x = 4 + c * cw, y = 6 + r * rh; s += RC(x, y, cw - 6, rh - 5, k === 0 || k === 9 ? 'bxp' : 'bx', 6) + T(x + 8, y + 19, (k + 1) + '  ' + g, { c: 'lg' }); });
    return { t: 'Sürdürülebilir Kalkınma Amaçları (2015–2030)', n: '17 amaç, 169 alt hedef. 25 Eylül 2015\'te BM üyelerince kabul edilen 2030 Gündemi, Binyıl Kalkınma Hedeflerinin (2000–2015, 8 hedef) yerini aldı. Kapsam genişledi: eşitsizlik, sürdürülebilir üretim, okyanuslar, hesap verebilir kurumlar. Her gelir düzeyindeki ülkeye uygulanır (evrensel).', svg: SVG(W, H, s) };
  })();
  F.sdgcov = { t: 'Dünya nüfusunun yüzde kaçı hizmete erişiyor? 2015 → 2024', n: 'Güvenli yönetilen içme suyu %68 → %74, güvenli yönetilen sanitasyon %48 → %58 (+10 puan, en büyük artış), elektrik %87 → %92. Yine de 2024\'te 655 milyon kişi elektriksizdi, bunların %86\'sı Sahra altı Afrika\'da. Güvenli içme suyu: tesiste, gerektiğinde mevcut ve kirlenmemiş iyileştirilmiş kaynak.', svg: dumbbell([['Güvenli içme suyu', 68, 74], ['Güvenli sanitasyon', 48, 58], ['Elektrik erişimi', 87, 92]], { lw: 150, lo: 40, hi: 100, ticks: [40, 60, 80, 100], vf: v => '%' + v, leg: ['2015', '2024'] }) };
  F.conserve = { t: 'Koruma alanları ve 2030 hedefi (%30)', n: 'Kasım 2026\'da koruma altındaki alanlar ve diğer alan temelli koruma tedbirleri deniz alanlarının %10.0\'ını, kara ve iç su alanlarının %18.7\'sini kapsıyordu. Kunming–Montreal Küresel Biyoçeşitlilik Çerçevesi her biri için 2030\'a %30 hedefi koyar. İlan etmek idari bir adım; ekosistemin düzelip düzelmediğini ekolojik kanıt gösterir (2015–2025 net orman kaybı 41 milyon hektar).', svg: hbars([['Deniz alanları', 10.0, 'b2'], ['Kara ve iç sular', 18.7, 'b3'], ['2030 hedefi', 30, 'b0']], { lw: 140, rh: 34, unit: '%', max: 34 }) };

  root.FIGS = F;
})(typeof window !== 'undefined' ? window : globalThis);
