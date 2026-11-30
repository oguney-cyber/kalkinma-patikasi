/* Soru üreticileri (Kalkınma İktisadı Patikası). Her üretici {en, tr, opts:[doğru, ...yanlışlar], ex} döndürür. */
(function (root) {
  'use strict';
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const f = (x, d) => { let s = (+x).toFixed(d); if (/^-0\.?0*$/.test(s)) s = s.slice(1); return s; };
  const g0 = (x, d) => { const s = f(x, d == null ? 2 : d); return s.includes('.') ? s.replace(/\.?0+$/, '') : s; };
  const isZero = (s) => /^[-+]?0(\.0+)?%?$/.test(s);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const num = (d) => (x) => g0(x, d);
  const pct = (d) => (x) => g0(x, d) + '%';

  function nopts(correct, wrongs, d, opt) {
    opt = opt || {};
    const lo = opt.min != null ? opt.min : -Infinity, hi = opt.max != null ? opt.max : Infinity, fmt = opt.fmt || ((x) => g0(x, d));
    const c = fmt(correct), out = [c];
    for (const w of wrongs) { if (w == null || !isFinite(w) || w < lo || w > hi) continue; const s = fmt(w); if ((isZero(s) && !opt.zero) || out.includes(s)) continue; out.push(s); if (out.length === 5) break; }
    const st = [0.2, -0.2, 0.4, -0.4, 0.6, 0.12, -0.12, 0.8, -0.6, 1];
    for (let k = 0; out.length < 5 && k < 50; k++) {
      const base = Math.abs(correct) < 1e-9 ? 1 : Math.abs(correct), v = correct + st[k % st.length] * (1 + Math.floor(k / st.length)) * base * (opt.spread || 0.5);
      if (v < lo || v > hi) continue; const s = fmt(v); if (isZero(s) || out.includes(s)) continue; out.push(s);
    }
    return out;
  }
  function why(opts, W, fmt) {
    const m = {}; W.forEach(w => { if (w[0] != null && isFinite(w[0])) { const s = fmt(w[0]); if (!(s in m)) m[s] = w[1]; } });
    return '\n\n**Diğer şıklar neden yanlış?**\n' + opts.slice(1).map(o => `• ${o}: ${m[o] || 'hiçbir doğru adım bu sayıyı vermez; dikkatsiz okumaya karşı konmuş yakın bir sayı.'}`).join('\n');
  }
  const whyT = (opts, M) => '\n\n**Diğer şıklar neden yanlış?**\n' + opts.slice(1).map(o => `• ${o}: ${M[o] || 'tanımla çelişir.'}`).join('\n');
  const steps = (...a) => a.filter(Boolean).map((s, i) => `**Adım ${i + 1}: ${s[0]}**\n${s[1]}`).join('\n\n');
  const fast = (t) => `\n\n:::ipucu Hızlı yol (sınavda)\n${t}\n:::`;
  // eşleştirme sorusu: items = [[anahtar, doğru cevap, açıklama]], tüm cevaplar havuzu
  function match(items, mk) {
    const it = pick(items), others = shuffle(items.filter(x => x[1] !== it[1])).slice(0, 4);
    const opts = [it[1]].concat(others.map(x => x[1])), M = {};
    others.forEach(x => { M[x[1]] = x[3] ? x[3] : x[2]; });
    return mk(it, opts, M);
  }

  const G = {};

  /* ---------- Bölüm 1: ölçüm ---------- */
  G.perCap = () => {
    const gy = R(2, 9), gp = R(0, 3), ge = R(0, 3), askW = Math.random() < 0.4, gd = askW ? ge : gp;
    if (gd >= gy) return G.perCap();
    const ap = gy - gd, ex = ((1 + gy / 100) / (1 + gd / 100) - 1) * 100;
    const W = [[gy + gd, 'büyüme oranları toplanmış; kişi başı için çıkarılır.'], [gy, 'toplam çıktı büyümesi; nüfus (istihdam) hesaba katılmamış.'], [askW ? gy - gp : gy - ge, askW ? 'nüfus büyümesi çıkarılmış; çalışan başı için istihdam çıkarılır.' : 'istihdam büyümesi çıkarılmış; kişi başı için nüfus çıkarılır.'], [gd, 'yalnızca ' + (askW ? 'istihdam' : 'nüfus') + ' büyümesi.']];
    const opts = nopts(ap, W.map(w => w[0]), 1, { fmt: pct(1) });
    return { en: `Real output grows by ${gy}%, population by ${gp}% and employment by ${ge}%. Approximately how fast does output per ${askW ? 'worker' : 'person'} grow?`, tr: `Reel çıktı %${gy}, nüfus %${gp}, istihdam %${ge} büyüyor. ${askW ? 'Çalışan' : 'Kişi'} başı çıktı yaklaşık yüzde kaç büyür?`, opts,
      ex: steps(['Yaklaşık kural', `Oran büyümesi ≈ pay büyümesi − payda büyümesi: $${gy} - ${gd} = ${ap}\\%$.`], ['Kesin hesap (istersen)', `$1.${String(gy).padStart(2, '0')}/1.${String(gd).padStart(2, '0')} - 1 = ${g0(ex, 2)}\\%$; şıklarda yaklaşık değer var.`]) + `\n\nSlayttaki örnek: çıktı %5, nüfus %2, istihdam %1 → kişi başı yaklaşık %3 (kesin %2.94), çalışan başı yaklaşık %4 (kesin %3.96). İstihdam nüfustan yavaş büyürse kişi başına düşen çalışan azalır.` + why(opts, W, pct(1)) + fast('Kişi başı = toplam − nüfus; çalışan başı = toplam − istihdam.') };
  };
  G.compound = () => {
    const g = pick([1, 2, 3, 4, 5]), t = pick([10, 15, 20]), v = 100 * Math.pow(1 + g / 100, t), lin = 100 + g * t;
    const W = [[lin, 'basit (doğrusal) artış: her yıl başlangıç düzeyine göre hesaplanmış; bileşik büyüme en son düzeye göre işler.'], [100 * Math.pow(1 + g / 100, t - 1), 'bir yıl eksik bileşiklenmiş.'], [100 * Math.pow(1 + g / 100, t + 1), 'bir yıl fazla bileşiklenmiş.']];
    const opts = nopts(v, W.map(w => w[0]), 1, { fmt: num(1) });
    return { en: `An output index starts at 100 and grows at a constant ${g}% per year. What is its value after ${t} years (approximately)?`, tr: `100'den başlayan endeks yılda %${g} büyüyor. ${t} yıl sonra yaklaşık kaç olur?`, opts,
      ex: steps(['Bileşik büyüme', `Her yıl aynı büyüme çarpanıyla çarp: $100\\times(1.${String(g).padStart(2, '0')})^{${t}}$.`], ['Hesap', `$= ${g0(v, 1)}$; birikimli artış %${g0(v - 100, 1)}.`]) + `\n\nSlayt: %3 ile 10 yılda 134.4, %1 ile 110.5. Kural: ikiye katlanma süresi ≈ 70/g yıl (%${g} ile yaklaşık ${g0(70 / g, 0)} yıl).` + why(opts, W, num(1)) + fast('70 kuralı ile kontrol et: %g büyümede 70/g yılda iki katı.') };
  };
  G.growthPov = () => {
    const z = pick([5, 6, 8, 10]), d = R(1, 2), lo = z - d, hi = z + R(1, 2), sc = R(0, 2);
    const inc = [lo, lo, hi, hi];
    const after = sc === 0 ? inc.map(x => x + d) : sc === 1 ? [lo, lo, hi, hi + 4 * d] : [lo + d, lo, hi, hi + 3 * d];
    const nb = after.filter(x => x < z).length, rate = nb * 25;
    const opts = [rate].concat([0, 25, 50, 75, 100].filter(v => v !== rate).slice(0, 4)).map(v => v + '%');
    const M = { '0%': 'herkes sınıra ulaşmış sanılmış; sınırın altında kalan hane var.', '25%': 'yalnızca bir hane sınırın altında kalmış sanılmış.', '50%': 'başlangıçtaki oran; büyümenin dağılımı bunu değiştirdi.', '75%': 'yoksul sayısı artmış sanılmış; kimsenin geliri düşmedi.', '100%': 'bütün haneler sınırın altında sanılmış; oysa sınırın üstünde haneler var.' };
    if (rate === 50) M['0%'] = 'kazanç yoksul hanelere gitmedi; ikisi de hâlâ sınırın altında.';
    const mean0 = inc.reduce((a, b) => a + b, 0) / 4, mean1 = after.reduce((a, b) => a + b, 0) / 4;
    return { en: `Four equally sized households have incomes ${inc.join(', ')} and the poverty line is ${z}. After a period of growth, their incomes are ${after.join(', ')}. Average income rose from ${g0(mean0)} to ${g0(mean1)}. What is the new poverty headcount rate?`, tr: `Gelirler ${inc.join(', ')} → ${after.join(', ')}; sınır ${z}. Yeni yoksulluk oranı?`, opts,
      ex: steps(['Sınırın altını say', `Yeni gelirlerden sınırın (${z}) altında kalan: ${after.filter(x => x < z).join(', ') || 'yok'} (${nb} hane).`], ['Oran', `${nb}/4 = %${rate}.`]) + `\n\nSlayttaki ders: ortalama gelirde aynı %20 artış, kazanç yayılırsa yoksulluğu %50'den 0'a indirir, en zengin haneye giderse %50'de bırakır. Ortalama tek başına yoksulluğu söylemez; hane anketleri kimin kazandığını gösterir.` + whyT(opts, M) + fast('Ortalamaya değil, sınırın altındaki hanelerin yeni gelirine bak.') };
  };
  G.ihdiLoss = () => {
    const h = R(600, 950) / 1000, loss = R(5, 30), ih = Math.round(h * (1 - loss / 100) * 1000) / 1000, L = (h - ih) / h * 100;
    const W = [[(h - ih) * 100, 'fark (puan) yüzde sanılmış; HDI\'ye bölünmeli.'], [(h - ih) / ih * 100, 'IHDI\'ye bölünmüş; kayıp HDI\'ye göre ölçülür.'], [ih / h * 100, 'IHDI/HDI oranı; kayıp 100 eksi bu oran.']];
    const opts = nopts(L, W.map(w => w[0]), 1, { fmt: pct(1), min: 0.1 });
    return { en: `A country's HDI is ${g0(h, 3)} and its inequality-adjusted HDI (IHDI) is ${g0(ih, 3)}. What is the loss due to inequality?`, tr: `HDI ${g0(h, 3)}, IHDI ${g0(ih, 3)}. Eşitsizlikten kaynaklanan kayıp yüzde kaçtır?`, opts,
      ex: steps(['Tanım', 'Kayıp = (HDI − IHDI) / HDI.'], ['Hesap', `$(${g0(h, 3)} - ${g0(ih, 3)})/${g0(h, 3)} = ${g0(L, 1)}\\%$`]) + `\n\nTürkiye 2023: (0.853 − 0.708)/0.853 = %17.0; Romanya %10.3, Sırbistan %7.3. Kayıp büyükse ülke eşitsizlik düzeltmesiyle sıralamada düşer (Türkiye 46. → 60.).` + why(opts, W, pct(1)) + fast('1 − IHDI/HDI.') };
  };
  G.hdiGeo = () => {
    const a = R(55, 95) / 100, b = R(45, 95) / 100, c = R(45, 95) / 100, gm = Math.cbrt(a * b * c), am = (a + b + c) / 3;
    if (Math.abs(gm - am) < 0.006) return G.hdiGeo();
    const W = [[am, 'aritmetik ortalama; HDI geometrik ortalama kullanır.'], [a * b * c, 'çarpım; küp kökü alınmamış.'], [Math.min(a, b, c), 'yalnızca en düşük boyut.']];
    const opts = nopts(gm, W.map(w => w[0]), 3, { fmt: num(3), min: 0.01, max: 1 });
    return { en: `A country's dimension indices are: health ${g0(a)}, education ${g0(b)} and income ${g0(c)}. Using the UNDP method, what is its HDI?`, tr: `Sağlık ${g0(a)}, eğitim ${g0(b)}, gelir ${g0(c)}. HDI kaçtır?`, opts,
      ex: steps(['Yöntem', 'UNDP üç boyutu geometrik ortalamayla birleştirir: $HDI = (I_S\\cdot I_E\\cdot I_G)^{1/3}$.'], ['Hesap', `$(${g0(a)}\\times${g0(b)}\\times${g0(c)})^{1/3} = (${g0(a * b * c, 4)})^{1/3} = ${g0(gm, 3)}$`]) + `\n\nGeometrik ortalama aritmetik ortalamadan (${g0(am, 3)}) düşük ya da eşittir: bir boyuttaki düşük başarı endeksi daha sert aşağı çeker; boyutlar birbirinin yerini tam tutamaz.` + why(opts, W, num(3)) + fast('Üçünü çarp, küp kökünü al; sonuç aritmetik ortalamadan biraz küçük olmalı.') };
  };
  G.oda = () => {
    const gni = pick([50, 80, 100, 250, 400, 600, 1200, 2000]), oda = gni * 0.007;
    const W = [[gni * 0.07, '%7 alınmış; hedef %0.7.'], [gni * 0.0007, '%0.07 alınmış.'], [gni * 0.7, '%70 alınmış.']];
    const fmt = (x) => x >= 1 ? g0(x, 2) + ' billion' : g0(x * 1000, 1) + ' million';
    const opts = nopts(oda, W.map(w => w[0]), 3, { fmt });
    return { en: `A donor country's gross national income is ${gni} billion dollars. How much official development assistance (ODA) does the 0.7% target imply?`, tr: `GNI ${gni} milyar dolar. %0.7 hedefi ne kadar resmî kalkınma yardımı demek?`, opts,
      ex: steps(['Hedef', 'ODA = GNI × 0.007.'], ['Hesap', `$${gni}\\times0.007 = ${g0(oda, 3)}$ milyar = ${fmt(oda)} dolar.`]) + `\n\nSlayt: 100 milyar GNI → 700 milyon ODA. Oran harcama çabasını ölçer; etkiler paranın nasıl kullanıldığına bağlı. Adalet borcu (hak edilen) ile hayırseverlik (gönüllü bağış) ayrımı da bu slaytta.` + why(opts, W, fmt) + fast('Binde 7: GNI\'yi 1000\'e böl, 7 ile çarp.') };
  };
  G.bottom40 = () => {
    const gb = R(0, 6), gt = R(0, 6); if (gb === gt) return G.bottom40();
    const ok = gb > gt;
    const opts = ok ? ['Yes: the bottom 40% grew faster than the average, so they gained proportionally', 'No: the bottom 40% must grow by at least 7%', 'No: Target 10.1 requires the Gini to fall below 0.3', 'It cannot be judged, since growth rates are not indicators'] : ['No: the bottom 40% grew more slowly than the average', 'Yes: any positive income growth for the bottom 40% meets the target', 'Yes: the target only requires average income to rise', 'It cannot be judged, since growth rates are not indicators'];
    opts.push('It depends only on whether the national poverty rate fell in the same period');
    const M = {}; M[opts[4]] = 'hedef yoksulluk oranına değil, alt %40\'ın gelir büyümesini ortalamayla karşılaştırmaya bakar.'; M[opts[1]] = ok ? 'hedefte sabit bir eşik yok; karşılaştırma ortalamayla.' : 'hedef, alt %40\'ın ortalamadan HIZLI büyümesini ister.'; M[opts[2]] = ok ? 'hedef Gini eşiği koymaz.' : 'hedef ortalamayı değil alt %40\'ı ortalamayla karşılaştırır.'; M[opts[3]] = 'gösterge 10.1.1 tam da bu iki büyüme oranını karşılaştırır.';
    return { en: `SDG Target 10.1 calls for income growth of the bottom 40% at a rate higher than the national average. Over a period, per-person household income grew by ${gb}% for the bottom 40% and by ${gt}% for the total population. Was the target met in that period?`, tr: `Alt %40 %${gb}, toplam %${gt} büyüdü. Hedef 10.1 sağlandı mı?`, opts,
      ex: steps(['Gösterge 10.1.1', 'Alt %40\'ın kişi başı hane geliri (ya da harcaması) büyümesi ile toplam nüfusunkini karşılaştırır.'], ['Karşılaştır', `%${gb} ${ok ? '>' : '<'} %${gt}: alt %40 ${ok ? 'oransal olarak daha hızlı kazandı' : 'geride kaldı'}.`]) + `\n\nUyarı (slayt): tek bir karşılaştırma kazancın sürdüğünü göstermez; başlangıç düzeyi ve yoksulluğun derinliğiyle birlikte okunmalı. 2026'da 112 ülkenin yaklaşık %60'ında alt %40 ortalamadan hızlı büyüdü.` + whyT(opts, M) + fast('Alt %40 büyümesi > ortalama büyüme ise hedef o dönem için sağlanmış.') };
  };

  /* ---------- Büyüme kuramları ---------- */
  G.hdGrowth = () => {
    const s = pick([12, 15, 18, 20, 24, 25, 30]), v = pick([2, 2.5, 3, 4, 5]), d = pick([2, 3, 4, 5]), gg = s / v - d;
    if (gg <= 0) return G.hdGrowth();
    const W = [[s / v, 'aşınma (δ) çıkarılmamış.'], [s * v / 10 - d, 'yatırım payı oranla çarpılmış; bölünmeli.'], [(s - d) / v, 'aşınma bölmeden önce çıkarılmış.'], [v / s * 100 - d, 'oran ters kurulmuş.']];
    const opts = nopts(gg, W.map(w => w[0]), 2, { fmt: pct(2), min: 0.01 });
    return { en: `In the Harrod–Domar model, the gross investment share of output is ${s}%, the capital-output ratio is ${v} and the depreciation rate is ${d}%. What is the growth rate of productive capacity?`, tr: `Yatırım payı %${s}, sermaye-çıktı oranı ${v}, aşınma %${d}. Kapasite büyümesi kaçtır?`, opts,
      ex: steps(['Formül', '$g = s/v - \\delta$: yatırım payı, bir birim çıktı için gereken sermayeye bölünür, aşınan sermaye düşülür.'], ['Hesap', `$${s}\\%/${v} - ${d}\\% = ${g0(s / v)}\\% - ${d}\\% = ${g0(gg)}\\%$`]) + `\n\nSlayt: %20, oran 2.5, aşınma %3 → %5; oran 4 → %2. Daha yüksek sermaye gereksinimi aynı yatırımla daha az kapasite büyümesi demek. Kapasitenin kullanılması talep, beceri ve altyapıya bağlı.` + why(opts, W, pct(2)) + fast('s/v − δ.') };
  };
  G.solowNet = () => {
    const k = pick([50, 80, 100, 120, 150, 200]), y = pick([20, 30, 40, 50, 60]), s = pick([10, 15, 20, 25, 30]), n = R(1, 3), d = R(3, 8);
    const inv = s / 100 * y, rep = d / 100 * k, wid = n / 100 * k, net = inv - rep - wid;
    if (Math.abs(net) < 0.05) return G.solowNet();
    const W = [[inv - rep, 'yeni işçileri donatma (nk) unutulmuş.'], [inv - wid, 'aşınanı yenileme (δk) unutulmuş.'], [inv, 'brüt yatırımın tamamı artış sanılmış.'], [s / 100 * k - rep - wid, 'yatırım sermayeden hesaplanmış; tasarruf çıktıdan (s·y) yapılır.']];
    const opts = nopts(net, W.map(w => w[0]), 2, { zero: false });
    return { en: `Each worker has ${k} units of capital and produces ${y} units of output a year. The saving rate is ${s}%, employment grows by ${n}% and capital depreciates at ${d}% a year. By how much does capital per worker initially change per year (approximately)?`, tr: `k = ${k}, y = ${y}, s = %${s}, n = %${n}, δ = %${d}. İşçi başı sermaye yılda yaklaşık ne kadar değişir?`, opts,
      ex: steps(['Brüt yatırım', `$s\\cdot y = ${s / 100}\\times${y} = ${g0(inv)}$`], ['Aşınanı yenile', `$\\delta k = ${d / 100}\\times${k} = ${g0(rep)}$`], ['Yeni işçileri donat', `$n k = ${n / 100}\\times${k} = ${g0(wid)}$`], ['Kalan', `$${g0(inv)} - ${g0(rep)} - ${g0(wid)} = ${g0(net)}$ → ${net > 0 ? 'işçi başı sermaye artıyor' : 'işçi başı sermaye azalıyor (durağan durumun üstünde)'}.`]) + `\n\nSlayt: k = 100, y = 40, s = %20, n = %2, δ = %5 → 8 − 5 − 2 = 1.` + why(opts, W, num(2)) + fast('Δk ≈ s·y − (δ + n)·k.') };
  };
  G.levelGrowth = () => {
    const g = pick([1, 2, 3]), dg = 1, t = pick([10, 20, 30]), lv = pick([5, 10, 20]);
    const base = 100 * Math.pow(1 + g / 100, t), level = (100 + lv) * Math.pow(1 + g / 100, t), growth = 100 * Math.pow(1 + (g + dg) / 100, t), ask = R(0, 1);
    const ans = ask ? growth : level;
    const W = [[base, 'temel yol (avantajsız).'], [ask ? level : growth, ask ? 'düzey avantajlı yol.' : 'büyüme avantajlı yol.'], [ask ? 100 + (g + dg) * t : 100 + lv + g * t, 'doğrusal (bileşiksiz) hesap.']];
    const opts = nopts(ans, W.map(w => w[0]), 1, { fmt: num(1) });
    return { en: `Baseline output per worker starts at 100 and grows at ${g}% a year. ${ask ? `Another path starts at 100 but grows at ${g + dg}% a year.` : `Another path starts ${lv}% higher (at ${100 + lv}) but grows at the same ${g}%.`} What is the index of this other path after ${t} years?`, tr: `Temel yol 100'den %${g}. ${ask ? `Diğer yol 100'den %${g + dg}.` : `Diğer yol ${100 + lv} düzeyinden, yılda %${g}.`} ${t} yıl sonra diğer yolun endeksi?`, opts,
      ex: steps(['Bileşik büyüme', ask ? `$100\\times(1.${String(g + dg).padStart(2, '0')})^{${t}} = ${g0(growth, 1)}$` : `$${100 + lv}\\times(1.${String(g).padStart(2, '0')})^{${t}} = ${g0(level, 1)}$`], ['Temelle karşılaştır', `Temel: ${g0(base, 1)}. ${ask ? 'Büyüme avantajı oransal farkı her yıl açar.' : `Düzey avantajı farkı hep %${lv} tutar (${g0(level / base, 2)} kat).`}`]) + `\n\nSlayt (20 yıl): temel 148.6, düzey avantajı (110, %2) 163.5, büyüme avantajı (100, %3) 180.6. Solow'da tasarruf artışı düzeyi kalıcı, büyümeyi geçici olarak artırır; kalıcı hızlanma teknolojik ilerlemeyle olur.` + why(opts, W, num(1)) + fast('Düzey avantajı: oran sabit kalır. Büyüme avantajı: oran açılır.') };
  };
  G.converge = () => {
    const a0 = pick([20, 30, 40, 50]), aD = a0 + pick([20, 30, 40]), b0 = a0 + pick([10, 20, 30]), bD = b0 + pick([40, 50, 60]), fr = pick([0.5, 0.25]);
    const a1 = a0 + fr * (aD - a0), b1 = b0 + fr * (bD - b0), gap = b1 - a1, ask = R(0, 1);
    const ans = ask ? gap : a1;
    const W = ask ? [[b0 - a0, 'başlangıçtaki fark.'], [bD - aD, 'durağan durumlar arasındaki fark.'], [(b0 - a0) * (1 - fr), 'farkın kapandığı sanılmış (mutlak yakınsama).']] : [[aD, 'hedefe tam ulaşılmış sanılmış.'], [a0 + fr * (bD - a0), 'B\'nin hedefi kullanılmış; her ekonomi kendi hedefine yaklaşır.'], [a0 + (1 - fr) * (aD - a0), 'kapanan ve kalan pay karıştırılmış.']];
    const opts = nopts(ans, W.map(w => w[0]), 1, { min: 0.1 });
    return { en: `Economy A has output per worker ${a0} and a long-run destination of ${aD}; economy B has ${b0} and a destination of ${bD}. Each closes ${fr === 0.5 ? 'half' : 'a quarter'} of its remaining shortfall over a decade. ${ask ? 'What is the income difference between B and A after the decade?' : 'What is A\'s output per worker after the decade?'}`, tr: `A: ${a0} → hedef ${aD}; B: ${b0} → hedef ${bD}; her biri kalan açığın ${fr === 0.5 ? 'yarısını' : 'dörtte birini'} kapatıyor. ${ask ? 'On yıl sonra B ile A arasındaki fark?' : 'On yıl sonra A?'}`, opts,
      ex: steps(['A', `$${a0} + ${fr}\\times(${aD} - ${a0}) = ${g0(a1)}$`], ['B', `$${b0} + ${fr}\\times(${bD} - ${b0}) = ${g0(b1)}$`], ask && ['Fark', `$${g0(b1)} - ${g0(a1)} = ${g0(gap)}$ (başlangıçta ${b0 - a0}).`]) + `\n\nSlayt: A 40 → 50 (hedef 60), B 60 → 80 (hedef 100): fark 20'den 30'a açılıyor. Koşullu yakınsama: her ekonomi kendi durağan durumuna yaklaşır; tasarruf, nüfus artışı, beceri ve verimlilik bu hedefi belirler.` + why(opts, W, num(1)) + fast('Yeni değer = eski + oran × (hedef − eski), her ekonomi kendi hedefiyle.') };
  };
  G.spill = () => {
    const c = pick([80, 100, 120, 150, 200]), pb = Math.round(c * R(50, 95) / 100), ext = Math.round(c * R(20, 70) / 100), ask = R(0, 1);
    if (pb + ext <= c) return G.spill();
    const pn = pb - c, sn = pb + ext - c, ans = ask ? sn : pn;
    const W = ask ? [[pn, 'özel net fayda; dışsal fayda eklenmemiş.'], [pb + ext, 'maliyet düşülmemiş.'], [ext - c, 'firmanın kendi faydası unutulmuş.']] : [[sn, 'toplumsal net fayda; firma dışsal faydayı alamaz.'], [pb, 'maliyet düşülmemiş.'], [c - pb, 'işaret ters.']];
    const opts = nopts(ans, W.map(w => w[0]), 0, { zero: true });
    return { en: `A new technique costs ${c} to develop. The firm expects benefits of ${pb}; other firms that learn the technique gain an additional ${ext}. All values are at the same date. What is the ${ask ? 'social' : 'private'} net benefit?`, tr: `Ar-Ge maliyeti ${c}, firmanın faydası ${pb}, öteki firmalara yayılan ${ext}. ${ask ? 'Toplumsal' : 'Özel'} net fayda kaçtır?`, opts,
      ex: steps(['Özel', `$${pb} - ${c} = ${pn}$ → firma ${pn < 0 ? 'projeyi reddeder' : 'yapar'}.`], ['Toplumsal', `$${pb} + ${ext} - ${c} = ${sn}$ → toplum ${sn > 0 ? 'kazanır' : 'kaybeder'}.`]) + `\n\nSlayt: maliyet 100, firma 80, öteki firmalar 50 → özel −20, toplumsal +30. Yayılma toplumsal getiriyi özelin üstüne çıkarır: Romer'in içsel büyüme modeli ve Ar-Ge desteği gerekçesi (desteğin maliyeti de değerlendirilmeli).` + why(opts, W, num(0)) + fast('Özel = firma faydası − maliyet; toplumsal = + dışsal fayda.') };
  };
  G.growthAcc = () => {
    const a = pick([0.3, 0.35, 0.4]), gk = R(2, 8), gl = R(0, 3), gh = R(0, 2), tfp = R(2, 15) / 10, gy = Math.round((a * gk + (1 - a) * (gl + gh) + tfp) * 100) / 100;
    const r = gy - a * gk - (1 - a) * (gl + gh), ask = R(0, 1);
    const ans = ask ? a * gk : r;
    const W = ask ? [[gk, 'ağırlıkla çarpılmamış.'], [(1 - a) * gk, 'emek ağırlığı kullanılmış.'], [r, 'TFP kalıntısı.']] : [[gy - a * gk - (1 - a) * gl, 'beşeri sermaye unutulmuş: kalıntı şişer.'], [gy - gk - gl - gh, 'ağırlıklar kullanılmamış.'], [gy - a * gk - a * (gl + gh), 'emeğe sermaye ağırlığı verilmiş.']];
    const opts = nopts(ans, W.map(w => w[0]), 2, { fmt: (x) => g0(x, 2) + ' pp' });
    return { en: `Output grows by ${g0(gy)}%. Physical capital grows by ${gk}%, employment by ${gl}% and human capital per worker by ${gh}%. The capital weight is ${a} and the labour weight is ${g0(1 - a)}. ${ask ? 'What is the contribution of capital to output growth?' : 'What is the TFP residual?'}`, tr: `Çıktı %${g0(gy)}, sermaye %${gk}, istihdam %${gl}, işçi başı beşeri sermaye %${gh}; α = ${a}. ${ask ? 'Sermayenin katkısı?' : 'TFP kalıntısı?'}`, opts,
      ex: steps(['Katkılar', `Sermaye $${a}\\times${gk} = ${g0(a * gk)}$; istihdam $${g0(1 - a)}\\times${gl} = ${g0((1 - a) * gl)}$; beşeri sermaye $${g0(1 - a)}\\times${gh} = ${g0((1 - a) * gh)}$ (puan).`], !ask && ['Kalıntı', `$${g0(gy)} - ${g0(a * gk)} - ${g0((1 - a) * gl)} - ${g0((1 - a) * gh)} = ${g0(r)}$ puan.`]) + `\n\nSlayt örneği: %5 = 2.4 (sermaye 6 × 0.4) + 1.2 (istihdam 2 × 0.6) + 0.6 (beceri 1 × 0.6) + 0.8 TFP. İstihdam ve beşeri sermaye birlikte "kaliteye göre düzeltilmiş emek" sayılır, ikisi de emek ağırlığını alır.` + why(opts, W, (x) => g0(x, 2) + ' pp') + fast('Kalıntı = çıktı büyümesi − Σ (ağırlık × girdi büyümesi).') };
  };
  G.labourQ = () => {
    const a = 0.4, gh = R(1, 3), tfp = R(3, 12) / 10, inc = (1 - a) * gh;
    const W = [[gh, 'beceri büyümesi ağırlıksız eklenmiş.'], [a * gh, 'sermaye ağırlığı kullanılmış.'], [tfp + inc, 'yeni kalıntının kendisi; soru artışı soruyor.']];
    const opts = nopts(inc, W.map(w => w[0]), 1, { fmt: (x) => g0(x, 2) + ' pp' });
    return { en: `In a growth accounting exercise with a labour weight of 0.6, human capital per worker grows by ${gh}% a year and the TFP residual is ${g0(tfp)} pp when labour quality is included. If labour quality is omitted, by how much does the estimated TFP residual rise?`, tr: `Emek ağırlığı 0.6, beceri %${gh} büyüyor, kalıntı ${g0(tfp)} puan. Beceri ölçülmezse kalıntı ne kadar artar?`, opts,
      ex: steps(['Ölçülmeyen katkı', `Beceri katkısı $0.6\\times${gh} = ${g0(inc)}$ puan; ölçülmezse kalıntıya yazılır.`], ['Yeni kalıntı', `$${g0(tfp)} + ${g0(inc)} = ${g0(tfp + inc)}$ puan.`]) + `\n\nSlayt: kalıntı 0.8 → 1.4 (+0.6). Bu yeni bir icat değil, ölçülmeyen becerinin yeniden sınıflandırılması. Kalıntı teknoloji yanında örgütlenme, kapasite kullanımı ve ölçüm hatalarını da içerir.` + why(opts, W, (x) => g0(x, 2) + ' pp') + fast('Artış = emek ağırlığı × beceri büyümesi.') };
  };
  G.devAcc = () => {
    const im = pick([1.5, 2, 2.5, 3]), tm = pick([1.2, 1.5, 2]), ans = im * tm;
    const W = [[im + tm, 'çarpanlar toplanmış; çarpılır.'], [im, 'TFP farkı unutulmuş.'], [im * im * tm, 'girdiler iki kez sayılmış.']];
    const opts = nopts(ans, W.map(w => w[0]), 2, { fmt: (x) => g0(x, 2) + ' times' });
    return { en: `Under constant returns to scale in capital and quality-adjusted labour, economy B has ${im} times as much physical and human capital per worker as economy A, and ${g0(tm)} times its TFP. How many times larger is B's output per worker?`, tr: `B'de işçi başı fiziki ve beşeri sermaye A'nın ${im} katı, TFP ${g0(tm)} katı. İşçi başı çıktı kaç kat?`, opts,
      ex: steps(['Girdiler', `Sabit getiri: iki girdi birlikte ${im} katına çıkınca çıktı da ${im} katı.`], ['TFP', `$${im}\\times${g0(tm)} = ${g0(ans)}$ kat.`]) + `\n\nSlayt: 2 × 1.5 = 3. Kalkınma muhasebesi ülkeler arası düzey farkını tarif eder (büyüme muhasebesi zaman içindeki değişimi); tarihsel ve kurumsal nedenler açıklanmadan kalır.` + why(opts, W, (x) => g0(x, 2) + ' times') + fast('Farklar çarpılır.') };
  };
  G.realloc = () => {
    const pl = pick([5, 8, 10, 12]), ph = pl * pick([2, 3, 4]), s0 = pick([60, 70, 80]), s1 = s0 - pick([10, 20]);
    const a0 = s0 / 100 * pl + (1 - s0 / 100) * ph, a1 = s1 / 100 * pl + (1 - s1 / 100) * ph, gain = (a1 - a0) / a0 * 100, ask = R(0, 1);
    const ans = ask ? gain : a1;
    const W = ask ? [[a1 - a0, 'artış miktarı yüzde sanılmış.'], [(a1 - a0) / a1 * 100, 'yeni ortalamaya bölünmüş.'], [s0 - s1, 'istihdam payındaki değişim.']] : [[a0, 'eski ortalama.'], [(pl + ph) / 2, 'ağırlıksız ortalama.'], [s1 / 100 * ph + (1 - s1 / 100) * pl, 'paylar sektörlere ters atanmış.']];
    const opts = nopts(ans, W.map(w => w[0]), 2, { fmt: ask ? pct(1) : num(2), min: 0.01 });
    return { en: `Output per worker is ${pl} in a low-productivity sector and ${ph} in a high-productivity sector (constant prices, unchanged within sectors). The low-productivity sector's employment share falls from ${s0}% to ${s1}%. ${ask ? 'By what percentage does average output per worker rise?' : 'What is the new average output per worker?'}`, tr: `Verimlilik ${pl} ve ${ph}; düşük sektörün istihdam payı %${s0} → %${s1}. ${ask ? 'Ortalama yüzde kaç artar?' : 'Yeni ortalama?'}`, opts,
      ex: steps(['Eski ortalama', `$${s0 / 100}\\times${pl} + ${g0(1 - s0 / 100)}\\times${ph} = ${g0(a0)}$`], ['Yeni ortalama', `$${s1 / 100}\\times${pl} + ${g0(1 - s1 / 100)}\\times${ph} = ${g0(a1)}$`], ask && ['Artış', `$(${g0(a1)} - ${g0(a0)})/${g0(a0)} = ${g0(gain, 1)}\\%$`]) + `\n\nSlayt: 10 ve 30, %70 → %60 → 16'dan 18'e, %12.5 (McMillan ve Rodrik). Sektör içi hiçbir iyileşme olmadan, yalnız işçilerin yüksek verimli işlere geçmesiyle.` + why(opts, W, ask ? pct(1) : num(2)) + fast('Ortalama = Σ pay × verimlilik.') };
  };
  G.dimRet = () => {
    const L = pick([4, 9, 16]), K0 = pick([4, 9, 16]), dK = pick([4, 5, 8]);
    const Y = (k, l) => Math.sqrt(k * l), y0 = Y(K0, L), y1 = Y(K0 + dK, L), y2 = Y(K0 + 2 * dK, L), ask = R(0, 1);
    const ans = ask ? y2 - y1 : Y(2 * K0, 2 * L);
    const W = ask ? [[y1 - y0, 'ilk eklemenin getirisi; ikinci ekleme daha az getirir.'], [y2 - y0, 'iki eklemenin toplam getirisi.'], [dK, 'sermaye eklemesi çıktı eklemesi sanılmış.']] : [[y0, 'başlangıç çıktısı.'], [Math.sqrt(2) * y0, 'yalnızca bir girdi ikiye katlanmış gibi.'], [4 * y0, 'dört katı sanılmış.']];
    const opts = nopts(ans, W.map(w => w[0]), 2, { min: 0.01 });
    return { en: ask ? `Output is $Y = \\sqrt{K L}$ with ${L} workers held constant. Capital rises from ${K0} to ${K0 + dK}, then to ${K0 + 2 * dK}. How much additional output does the second capital addition yield?` : `Output is $Y = \\sqrt{K L}$. Initially $K = ${K0}$ and $L = ${L}$. If both capital and labour double, what is output?`, tr: ask ? `$Y = \\sqrt{KL}$, L = ${L}. K ${K0} → ${K0 + dK} → ${K0 + 2 * dK}. İkinci eklemenin ek çıktısı?` : `$Y = \\sqrt{KL}$, K = ${K0}, L = ${L}. İkisi de ikiye katlanırsa çıktı?`, opts,
      ex: steps(['Çıktılar', `$Y(${K0}) = ${g0(y0)}$, $Y(${K0 + dK}) = ${g0(y1)}$, $Y(${K0 + 2 * dK}) = ${g0(y2)}$`], ask ? ['İkinci ekleme', `$${g0(y2)} - ${g0(y1)} = ${g0(y2 - y1)}$ < ilk ekleme ${g0(y1 - y0)}: azalan marjinal verim.`] : ['İkiye katla', `$\\sqrt{${2 * K0}\\times${2 * L}} = 2\\times${g0(y0)} = ${g0(2 * y0)}$: ölçeğe sabit getiri.`]) + `\n\nSlayt: L = 4; K 4 → 8 → 12 ile Y 4 → 5.66 → 6.93 (+1.66, +1.27); K = L = 8 ile Y = 8.` + why(opts, W, num(2)) + fast(ask ? 'Eşit sermaye eklemeleri azalan çıktı getirir.' : 'Bütün girdiler k katına çıkarsa çıktı da k katı (sabit getiri).') };
  };

  /* ---------- Yoksulluk ve eşitsizlik ---------- */
  G.fgt = () => {
    let x; do { x = Array.from({ length: pick([4, 5, 6]) }, () => R(1, 12)); } while (!x.some(v => v < 8) || x.every(v => v < 8));
    const z = pick([6, 8, 10]), N = x.length, poor = x.filter(v => v < z); if (!poor.length || poor.length === N) return G.fgt();
    const P0 = poor.length / N, P1 = poor.reduce((s, v) => s + (z - v) / z, 0) / N, P2 = poor.reduce((s, v) => s + Math.pow((z - v) / z, 2), 0) / N, ask = R(0, 2);
    const ans = [P0, P1, P2][ask];
    const W = [[P0, 'sayım oranı (α = 0).'], [P1, 'yoksulluk açığı (α = 1).'], [P2, 'şiddet (α = 2).'], [poor.reduce((s, v) => s + (z - v) / z, 0) / poor.length, 'yalnızca yoksullara bölünmüş; FGT bütün nüfusa (N) böler.'], [poor.reduce((s, v) => s + (z - v), 0) / N, 'açıklar sınıra (z) bölünmemiş.']].filter(w => Math.abs(w[0] - ans) > 1e-9);
    const opts = nopts(ans, W.map(w => w[0]), 3, { fmt: num(3), min: 0.0005 });
    const lab = ['poverty headcount index (α = 0)', 'poverty gap index (α = 1)', 'poverty severity index (α = 2)'][ask];
    return { en: `A population of ${N} people has incomes ${x.join(', ')}. The poverty line is z = ${z}. What is the ${lab}?`, tr: `Gelirler ${x.join(', ')}, z = ${z}. ${['Sayım oranı', 'Yoksulluk açığı', 'Yoksulluk şiddeti'][ask]} kaçtır?`, opts,
      ex: steps(['Yoksulları bul', `Sınırın (z = ${z}) altında: ${poor.join(', ')} (${poor.length} kişi).`], ['Açıklar (oransal)', poor.map(v => `$(${z} - ${v})/${z} = ${g0((z - v) / z, 3)}$`).join(', ')], ['Ölçü', ask === 0 ? `$P_0 = ${poor.length}/${N} = ${g0(P0, 3)}$` : ask === 1 ? `$P_1 = \\frac{1}{${N}}\\sum = ${g0(P1, 3)}$` : `$P_2 = \\frac{1}{${N}}\\sum (\\text{açık})^2 = ${g0(P2, 3)}$`]) + `\n\nFGT (Foster–Greer–Thorbecke, Box 26.4): α = 0 yaygınlık, α = 1 derinlik, α = 2 en derin açıklara ağırlık. Toplam N'ye bölünür; sınırın üstündekilerin açığı 0 sayılır.` + why(opts, W, num(3)) + fast('P_α = (1/N) Σ ((z − y)/z)^α, yalnızca yoksullar üzerinden toplanır.') };
  };
  G.relLine = () => {
    const med = pick([16000, 20000, 24000, 30000, 36000]), share = pick([50, 60]), inc = Math.round(med * R(42, 68) / 100 / 100) * 100;
    const line = med * share / 100, other = med * (share === 50 ? 60 : 50) / 100, below = inc < line;
    if (inc === line) return G.relLine();
    const opts = below ? [`Yes: the line is ${line} and her income is below it`, 'No: relative poverty is measured against mean income, not the median', 'No: she is poor only if she is below the World Bank absolute line', `No: her income is close to the median of ${med}`]
      : [`No: the line is ${line} and her income is above it`, `Yes: her income is below the median of ${med}`, 'Yes: relative poverty is measured against mean income, not the median', `Yes: compare her income with the ${share === 50 ? 60 : 50}% line of ${other}`];
    opts.push('It cannot be judged without pricing a basket of basic necessities');
    const M = {}; M[opts[4]] = 'temel gereksinim sepeti mutlak yaklaşımın aracı; göreli sınır medyan gelirin bir yüzdesidir.'; M[opts[1]] = below ? 'göreli sınır medyanın yüzdesidir (TÜİK %50 ve %60).' : 'medyanın altında olmak yoksulluk değildir; sınır medyanın bir yüzdesi.';
    M[opts[2]] = below ? 'mutlak sınır başka bir soru; göreli yoksulluk toplumdaki olağan yaşamdan geri kalmayı ölçer (Townsend).' : 'göreli sınır medyanın yüzdesidir.';
    M[opts[3]] = below ? 'ölçüt medyana yakınlık değil, medyanın %' + share + '\'si.' : 'soru %' + share + ' sınırını tanımlıyor; başka sınırla karşılaştırmak soruyu değiştirir.';
    return { en: `Median equivalised income is ${med} per year. The relative poverty line is set at ${share}% of the median. An adult has an equivalised income of ${inc}. Is she relatively poor?`, tr: `Medyan ${med}, sınır medyanın yüzde ${share} kadarı, gelir ${inc}. Göreli yoksul mu?`, opts,
      ex: steps(['Sınır', `$${share}\\%\\times${med} = ${line}$`], ['Karşılaştır', `${inc} ${below ? '<' : '>'} ${line}: ${below ? 'yoksul' : 'yoksul değil'}.`]) + `\n\nTürkiye 2024: %50 sınırı ₺120.575/yıl (yoksulluk %13.0), %60 sınırı ₺144.690 (%20.6). Ayda ₺11.000 gelirli yetişkin %50 sınırının üstünde, %60'ın altında. Sınırı yükseltmek oranı artırır.` + whyT(opts, M) + fast('Sınır = oran × medyan.') };
  };
  G.mpi = () => {
    const H = R(10, 50), A = R(34, 60), m = H * A / 10000;
    const W = [[(H + A) / 200, 'ortalama alınmış; MPI çarpımdır.'], [H / 100, 'yalnızca yoksul oranı (H).'], [A / 100, 'yalnızca yoğunluk (A).'], [H * A / 100, 'yüzdeler 100\'e bölünmeden çarpılmış.']];
    const opts = nopts(m, W.map(w => w[0]), 3, { fmt: num(3), min: 0.001, max: 1 });
    return { en: `In a country, ${H}% of people are multidimensionally poor (they face at least one third of the weighted deprivations), and the average weighted deprivation score among the poor is ${A}%. What is the Multidimensional Poverty Index (MPI = H × A)?`, tr: `H = %${H}, A = %${A}. MPI kaçtır?`, opts,
      ex: steps(['Tanım', 'MPI = yoksul sayılanların payı (H) × onların ortalama yoksunluk yoğunluğu (A).'], ['Hesap', `$${H / 100}\\times${A / 100} = ${g0(m, 3)}$`]) + `\n\nTürkiye (Acet Dönmez ve Eriş Dereli 2024): H 2014'te %43.2, 2022'de %29.1; A %50.4'ten %45.4'e. 2022 MPI ≈ 0.291 × 0.454 = 0.132. MPI hem yaygınlığı hem yoğunluğu yakalar.` + why(opts, W, num(3)) + fast('H × A (ondalık).') };
  };
  G.quint = () => {
    const sets = [['Türkiye 2025', [6.4, 10.4, 14.6, 20.7, 48.0]], ['Türkiye 2006', [5.1, 9.9, 14.8, 21.9, 48.4]], ['Denmark', [9.3, 13.9, 17.8, 22.3, 36.8]], ['Brazil', [4.5, 9.6, 14.3, 21.1, 50.6]], ['Mexico', [6.0, 10.7, 15.2, 21.6, 46.5]], ['Chile', [5.0, 9.6, 13.9, 20.6, 50.9]]];
    const [nm, q] = pick(sets), ask = R(0, 2);
    const ans = [q[4] / q[0], q[0] + q[1], q[0] + q[1] + q[2]][ask];
    const W = [[q[4] / q[0], 'en üst / en alt oranı.'], [q[0] + q[1], 'en alt %40\'ın payı.'], [q[0] + q[1] + q[2], 'en alt %60\'ın payı.'], [q[4] - q[0], 'fark alınmış; oran sorulmuş olabilir.'], [100 - q[4], 'en üst dilim dışındakilerin payı (%80).']].filter(w => Math.abs(w[0] - ans) > 1e-9);
    const fmt = ask ? pct(1) : (x) => g0(x, 1) + ' times';
    const opts = nopts(ans, W.map(w => w[0]), 1, { fmt });
    const lab = ['How many times the bottom fifth\'s share does the top fifth receive?', 'What share of income does the bottom 40% receive?', 'What share of income does the bottom 60% receive?'][ask];
    return { en: `Income shares by population fifth in ${nm}, from poorest to richest, are ${q.join('%, ')}%. ${lab}`, tr: `${nm} beşte bir payları: ${q.join(', ')}. ${['En üst/en alt kaç kat?', 'En alt %40\'ın payı?', 'En alt %60\'ın payı?'][ask]}`, opts,
      ex: steps(['Okuma', 'Her beşte bir nüfusun %20\'si; paylar en yoksuldan en zengine.'], ['Hesap', ask === 0 ? `$${q[4]}/${q[0]} = ${g0(ans, 1)}$ kat` : ask === 1 ? `$${q[0]} + ${q[1]} = ${g0(ans, 1)}\\%$` : `$${q[0]} + ${q[1]} + ${q[2]} = ${g0(ans, 1)}\\%$`]) + `\n\nSlayt: Türkiye 2025'te en üst beşte bir en alttakinin 7.5 katı; en alt %60'ın payı 2006'da %29.8, 2025'te %31.4 (OECD karşılaştırmasında Danimarka yaklaşık %41, Türkiye %30, Brezilya %28).` + why(opts, W, fmt) + fast('Oran için böl, birikimli pay için topla.') };
  };
  G.overlap = () => {
    const both = R(8, 18), inc = R(10, 25), dep = R(2, 8), none = 100 - both - inc - dep, ask = R(0, 1);
    const ans = ask ? dep / (both + dep) * 100 : both + inc;
    const W = ask ? [[dep, 'kişi sayısı yüzde sanılmış.'], [dep / 100 * 100 / (both + inc) * 100, 'paydada gelir yoksulları kullanılmış.'], [both / (both + dep) * 100, 'yakalanan pay; soru kaçırılanı soruyor.']] : [[both + dep, 'yoksunluk ölçütünü karşılayanlar.'], [both, 'yalnızca iki ölçütü birden karşılayanlar.'], [inc + dep, 'iki "yalnız" grubun toplamı.']];
    const opts = nopts(ans, W.map(w => w[0]), ask ? 1 : 0, { fmt: ask ? pct(1) : num(0), min: 0.1 });
    return { en: `Per 100 children: ${both} are both income-poor and severely deprived, ${inc} are income-poor only, ${dep} are severely deprived only and ${none} meet neither criterion. ${ask ? 'What percentage of severely deprived children would an income screen alone miss?' : 'How many children per 100 are below the income threshold?'}`, tr: `100 çocukta: ikisi ${both}, yalnız gelir ${inc}, yalnız yoksunluk ${dep}, hiçbiri ${none}. ${ask ? 'Yalnız gelir taraması ağır yoksunların yüzde kaçını kaçırır?' : 'Kaç çocuk gelir sınırının altında?'}`, opts,
      ex: steps(['Tabloyu oku', `Gelir sınırının altında: ${both} + ${inc} = ${both + inc}. Ağır yoksun: ${both} + ${dep} = ${both + dep}.`], ask && ['Kaçırılan', `$${dep}/${both + dep} = ${g0(ans, 1)}\\%$`]) + `\n\nSlayt (Türkiye 2025 anketi): 13 ikisi, 19 yalnız gelir, 4 yalnız yoksunluk, 64 hiçbiri → gelir taraması ağır yoksun çocukların yaklaşık dörtte birini (4/17) kaçırır. Farklı ölçüler farklı insanları yoksul olarak belirler: tamamlayıcı ölçüm gerekir.` + why(opts, W, ask ? pct(1) : num(0)) + fast('Kaçırılan pay = yalnız yoksunluk / tüm yoksunluk.') };
  };

  /* ---------- Çevre ve proje ---------- */
  G.npv = () => {
    const r = pick([5, 8, 10, 12]), c0 = pick([100, 150, 200, 250]), b = pick([60, 80, 100, 120]), n = pick([2, 3]), ask = R(0, 1);
    // yıl 1: maliyet, yıl 2..n+1: fayda (kitaptaki gibi yıl 1'den iskonto)
    const df = (t) => 1 / Math.pow(1 + r / 100, t), npv = -c0 * df(1) + Array.from({ length: n }, (_, k) => b * df(k + 2)).reduce((s, v) => s + v, 0);
    const ans = ask ? npv : df(2);
    const W = ask ? [[-c0 + n * b, 'iskonto yapılmamış.'], [-c0 + Array.from({ length: n }, (_, k) => b * df(k + 1)).reduce((s, v) => s + v, 0), 'maliyet iskonto edilmemiş, faydalar bir yıl erken iskonto edilmiş.'], [npv * (1 + r / 100), 'bir yıl az iskonto.']] : [[df(1), '1. yılın faktörü.'], [1 - 2 * r / 100, 'doğrusal yaklaşım: 1 − 2r.'], [Math.pow(1 + r / 100, 2), 'bileşik faktör; iskonto faktörü tersidir.']];
    const opts = nopts(ans, W.map(w => w[0]), ask ? 1 : 3, { fmt: ask ? num(1) : num(3) });
    return { en: ask ? `A project costs ${c0} in Year 1 and yields net benefits of ${b} in each of the next ${n} years (Years 2 to ${n + 1}). Using a discount rate of ${r}% and discount factors $1/(1+r)^t$, what is its net present value?` : `With a discount rate of ${r}%, what is the discount factor for Year 2 of a project?`, tr: ask ? `Yıl 1 maliyet ${c0}, sonraki ${n} yıl ${b} fayda, oran %${r}. NPV?` : `%${r} ile 2. yılın iskonto faktörü?`, opts,
      ex: steps(['İskonto faktörü', `$DF_t = 1/(1 + ${r / 100})^t$: $DF_1 = ${g0(df(1), 4)}$, $DF_2 = ${g0(df(2), 4)}$${n === 3 ? `, $DF_3 = ${g0(df(3), 4)}$, $DF_4 = ${g0(df(4), 4)}$` : `, $DF_3 = ${g0(df(3), 4)}$`}`], ask && ['NPV', `$-${c0}\\times${g0(df(1), 4)} + ${b}\\times(${Array.from({ length: n }, (_, k) => g0(df(k + 2), 4)).join(' + ')}) = ${g0(npv, 1)}$ → ${npv >= 0 ? 'kabul' : 'ret'}.`]) + `\n\nKitap (Box 28.1–28.3): %8 ile 1. yıl faktörü 1/1.08 = 0.926. NPV ≥ 0 ise proje bu oranda kabul edilebilir. IRR, NPV'yi sıfır yapan oran (Tablo 28.1'de %13.5); sıralamada NPV daha güvenilir.` + why(opts, W, ask ? num(1) : num(3)) + fast('DF = 1/(1+r)^t; NPV = Σ net fayda × DF.') };
  };
  G.ipat = () => {
    const p = pick([0, 5, 10, 20]), a = pick([10, 20, 30, 50]), t = -pick([10, 20, 30, 40]);
    const ch = ((1 + p / 100) * (1 + a / 100) * (1 + t / 100) - 1) * 100;
    if (Math.abs(ch) < 0.5) return G.ipat();
    const W = [[p + a + t, 'yüzdeler toplanmış; yaklaşık doğru ama I = P × A × T çarpımdır.'], [p + a - t, 'teknoloji etkisinin işareti ters.'], [((1 + p / 100) * (1 + a / 100) - 1) * 100, 'teknoloji etkisi unutulmuş.']];
    const opts = nopts(ch, W.map(w => w[0]), 1, { fmt: pct(1), zero: true });
    return { en: `Using I = P × A × T, population rises by ${p}%, affluence (consumption per person) by ${a}%, and the environmental impact per unit of consumption (technology) changes by ${t}%. By what percentage does the total environmental impact change?`, tr: `P +%${p}, A +%${a}, T %${t}. Etki yüzde kaç değişir?`, opts,
      ex: steps(['Çarpanlar', `$(1 + ${p / 100})\\times(1 + ${a / 100})\\times(1 ${t / 100 < 0 ? '-' : '+'} ${Math.abs(t / 100)}) = ${g0(1 + ch / 100, 4)}$`], ['Değişim', `$${g0(1 + ch / 100, 4)} - 1 = ${g0(ch, 1)}\\%$`]) + `\n\nI = PAT (Böl. 18): etki nüfus, refah ve teknolojinin çarpımı. Tartışma vurgunun nereye konacağı: yavaş nüfus artışında bile yüksek tüketim baskı yaratır; teknoloji kirliliği azaltabilir ama tüketimi de kolaylaştırabilir.` + why(opts, W, pct(1)) + fast('Büyüme çarpanlarını çarp, 1 çıkar.') };
  };
  G.cea = () => {
    const c1 = pick([200, 300, 400, 500]), o1 = pick([40, 50, 80, 100]), c2 = pick([250, 350, 450, 600]), o2 = pick([60, 70, 90, 120]);
    const u1 = c1 / o1, u2 = c2 / o2; if (Math.abs(u1 - u2) < 0.2) return G.cea();
    const best = u1 < u2 ? 'A' : 'B', oth = best === 'A' ? 'B' : 'A', cb = best === 'A' ? c1 : c2, co = best === 'A' ? c2 : c1, ob = best === 'A' ? o1 : o2, oo = best === 'A' ? o2 : o1;
    const reason = co < cb ? 'its total cost is lower' : oo > ob ? 'it protects more households in total' : 'it is more expensive, so it must offer better protection';
    const opts = [`${best}: its cost per household protected is lower (${g0(Math.min(u1, u2))} vs ${g0(Math.max(u1, u2))})`, `${oth}: ${reason}`, 'Neither: cost-effectiveness analysis requires money values for the benefits', 'Both equally: cost-effectiveness compares only total budgets', 'Neither: options with different total costs cannot be compared'];
    const M = {}; M[opts[1]] = 'maliyet etkinliği birim sonuç başına maliyettir; toplam maliyet ya da toplam sonuç tek başına karar vermez.'; M[opts[2]] = 'CEA tam da faydanın parayla ölçülmesi zor olduğunda (sağlık, eğitim) kullanılır; para değeri isteyen CBA.'; M[opts[4]] = 'CEA farklı maliyetli seçenekleri tam da birim sonuç başına maliyetle karşılaştırır.'; M[opts[3]] = 'CEA aynı hedefe ulaşmanın maliyetini karşılaştırır, bütçeleri değil.';
    return { en: `Two options aim at the same clearly defined result (households protected from flooding). Option A costs ${c1} and protects ${o1} households; option B costs ${c2} and protects ${o2} households. Using cost-effectiveness analysis, which is preferable?`, tr: `A: ${c1} maliyet, ${o1} hane; B: ${c2}, ${o2} hane. Maliyet etkinliğine göre hangisi?`, opts,
      ex: steps(['Birim maliyet', `A: $${c1}/${o1} = ${g0(u1)}$; B: $${c2}/${o2} = ${g0(u2)}$ (hane başına).`], ['Seçim', `Daha düşük birim maliyet: ${best}.`]) + `\n\nCEA (Böl. 28) faydaların parayla ölçülmesi zor olduğunda kullanılır; aynı hedefe ulaşmanın en ucuz yolunu arar. Slayt uyarısı: ucuz seçenek koruması zayıfsa ya da yeni sorun yaratıyorsa tercih edilmeyebilir; kalite, adalet ve çevre etkisi de karşılaştırılır.` + whyT(opts, M) + fast('Maliyet ÷ sonuç; küçük olan maliyet etkin.') };
  };

  /* ---------- SDG ---------- */
  G.sdgShare = () => {
    const pop0 = pick([1, 2, 4]), s0 = pick([20, 25, 30]), grow = pick([10, 20, 25]), s1 = s0 - pick([1, 2]);
    const n0 = pop0 * 1e6 * s0 / 100, pop1 = pop0 * 1e6 * (1 + grow / 100), n1 = pop1 * s1 / 100, ask = R(0, 1);
    const ans = ask ? n1 - n0 : n1;
    const fmt = (x) => Math.round(x).toLocaleString('en-US');
    const W = ask ? [[n0 - n1, 'işaret ters: pay düşse de sayı artıyor.'], [(s1 - s0) / 100 * pop0 * 1e6, 'yalnız pay değişimi eski nüfusla çarpılmış.'], [n1, 'yeni sayı; soru değişimi soruyor.']] : [[n0, 'eski sayı.'], [pop0 * 1e6 * s1 / 100, 'yeni pay eski nüfusa uygulanmış.'], [pop1 * s0 / 100, 'eski pay yeni nüfusa uygulanmış.']];
    const opts = nopts(ans, W.map(w => w[0]), 0, { fmt });
    return { en: `A city of ${pop0} million people has ${s0}% of residents living in slums. Its population grows by ${grow}% and the slum share falls to ${s1}%. ${ask ? 'By how many people does the slum population change?' : 'How many people now live in slums?'}`, tr: `${pop0} milyon, gecekondu payı %${s0}; nüfus %${grow} artıyor, pay yüzde ${s1} düzeyine iniyor. ${ask ? 'Sayı ne kadar değişir?' : 'Şimdi kaç kişi?'}`, opts,
      ex: steps(['Önce', `$${pop0}\\text{ milyon}\\times${s0}\\% = ${fmt(n0)}$`], ['Sonra', `$${g0(pop1 / 1e6, 2)}\\text{ milyon}\\times${s1}\\% = ${fmt(n1)}$`], ask && ['Değişim', `$${fmt(n1)} - ${fmt(n0)} = ${fmt(n1 - n0)}$`]) + `\n\nSDG slaytı: 1 milyonun %25'i 250.000; nüfus 1.2 milyona çıkınca %24 bile 288.000 kişi. İyileşen pay artan sayıyla birlikte olabilir (2024: 1.16 milyar kişi, kent nüfusunun %24.8'i).` + why(opts, W, fmt) + fast('Sayı = pay × nüfus; ikisini de güncelle.') };
  };
  const SDG = [['1', 'No Poverty'], ['2', 'Zero Hunger'], ['3', 'Good Health and Well-being'], ['4', 'Quality Education'], ['5', 'Gender Equality'], ['6', 'Clean Water and Sanitation'], ['7', 'Affordable and Clean Energy'], ['8', 'Decent Work and Economic Growth'], ['9', 'Industry, Innovation and Infrastructure'], ['10', 'Reduced Inequalities'], ['11', 'Sustainable Cities and Communities'], ['12', 'Responsible Consumption and Production'], ['13', 'Climate Action'], ['14', 'Life Below Water'], ['15', 'Life on Land'], ['16', 'Peace, Justice and Strong Institutions'], ['17', 'Partnerships for the Goals']];
  const SDGX = { '1': 'extreme poverty: 811 million below 3 dollars a day (2021 PPP)', '2': 'hunger: 645 million in 2025; 2.1 billion moderately or severely food insecure', '3': 'under-five mortality 37.4 per 1,000 (2024), down 13% since 2015', '4': '273 million out of school; 61% on-time upper secondary completion', '5': 'women hold 27.4% of parliamentary seats (2026); no Goal 5 target on track', '6': 'safely managed drinking water 68% → 74%, sanitation 48% → 58%', '7': 'electricity access 87% → 92%; 655 million without, 86% in sub-Saharan Africa', '8': 'unemployment 4.9%, informal employment 57.9% of employed (2025)', '9': 'manufacturing value added per person +18.1%; jobs share 14.3% → 13.7%', '10': 'bottom 40% grew faster than average in nearly 60% of 112 countries', '11': '1.16 billion in slums, 24.8% of urban residents (2024)', '12': 'material consumption 92.1 → 115.1 billion tonnes; e-waste 15.5 of 65 Mt recycled', '13': 'about 2.6°C warming if current pledges are fully implemented', '14': '10.0% of marine areas protected (target 30% by 2030)', '15': '18.7% of land and inland waters protected; net forest loss 41 million ha 2015–2025', '16': 'homicide rate 5.9 → 5.1 per 100,000; 117–119 million forcibly displaced', '17': 'ODA fell 23.1% in real terms in 2025 (preliminary)' };
  G.sdgMatch = () => {
    const ask = R(0, 1);
    if (ask) {
      const items = Object.keys(SDGX).map(k => [SDGX[k], 'SDG ' + k + ' ' + SDG[+k - 1][1], 'bu göstergeyle ilgili değil: ' + SDG[+k - 1][1] + ' (' + SDGX[k] + ').']);
      return match(items, (it, opts, M) => ({ en: `Which goal does the following evidence from the 2026 self-study guide track? "${it[0]}"`, tr: 'Bu kanıt hangi amaca ait?', opts,
        ex: steps(['Kanıt', it[0] + '.'], ['Amaç', it[1] + '.']) + whyT(opts, M) + fast('SDG slaytında her sayfa iki ya da üç amacı birlikte anlatır: 1–2, 3–5, 6–7, 8–10, 11–12, 13–15, 16–17.') }));
    }
    const items = SDG.map(x => ['SDG ' + x[0], x[1], 'bu amacın numarası ' + x[0] + '.']);
    return match(items, (it, opts, M) => ({ en: `What is the title of ${it[0]}?`, tr: `${it[0]} hangi amaç?`, opts,
      ex: steps(['Amaç', `${it[0]}: ${it[1]}.`]) + whyT(opts, M) + fast('Sıra: 1–5 insan (yoksulluk, açlık, sağlık, eğitim, cinsiyet); 6–12 hizmet ve ekonomi; 13–15 gezegen; 16–17 kurumlar ve ortaklık.') }));
  };

  /* ---------- Kavram eşleştirme (Böl. 3, 4, 8) ---------- */
  const THK = [['Rostow', 'Five stages of growth, from traditional society to high mass consumption', 'Rostow\'un modernleşme kuramı (Box 3.1).'],
    ['Rosenstein-Rodan', 'A "big push" of coordinated investment and infrastructure', 'Rosenstein-Rodan büyük itiş.'],
    ['Hirschman', 'Backward and forward linkages from strategic industries', 'Hirschman bağlantılar.'],
    ['Lewis', 'Surplus labour moving from agriculture to industry without wage increases', 'Lewis artık emek.'],
    ['Prebisch and Singer', 'Declining terms of trade for commodity exporters', 'Prebisch–Singer tezi.'],
    ['Nurkse', 'Imports as luxury consumption; tax exporters and the wealthy to fund industry', 'Nurkse.'],
    ['Gerschenkron', 'Late industrializers catch up through state–business collaboration and imported technology', 'Gerschenkron (1951).'],
    ['Krueger', 'State intervention breeds rent-seeking', 'Anne Krueger, neoliberal eleştiri.'],
    ['Hayek and Friedman', 'Intervention distorts markets; dismantle regulation', 'neoliberalizmin kökleri.'],
    ['North', 'Institutions reduce transaction costs and create path dependence', 'Douglass North, yeni kurumsal iktisat.'],
    ['Rodrik', 'No single institutional recipe; institutions must fit local conditions', 'Rodrik.'],
    ['Acemoglu and Robinson', 'Historically generated political institutions shape long-run growth', 'Acemoglu ve Robinson.'],
    ['List', 'Protectionism to develop domestic industry and catch up (economic nationalism)', 'Friedrich List, 1840\'lar.'],
    ['Keynes', 'Markets do not automatically clear; the state should guide the economy toward full employment', 'Keynes.']];
  G.thinker = () => match(THK.map(x => x.concat(['bu, ' + x[0] + ' ile özdeşleşen fikir.'])), (it, opts, M) => ({ en: `Which idea is most closely associated with ${it[0]}?`, tr: `${it[0]} hangi fikirle özdeşleşir?`, opts,
    ex: steps(['Eşleştir', `${it[0]}: ${it[1]}. (${it[2]})`]) + whyT(opts, M) + fast('Tablolar sekmesindeki "Kim ne dedi?" tablosu tam bu sorular için.') }));
  const CRT = [['Walter Rodney', 'Colonial infrastructure linked extraction sites to export routes; Europe underdeveloped Africa', 'Rodney (Box 4.2).'],
    ['David Harvey', 'Accumulation by dispossession, e.g. privatizing public or common assets', 'Harvey.'],
    ['Immanuel Wallerstein', 'A world divided into core, semi-periphery and periphery', 'Wallerstein, dünya sistemi.'],
    ['Andre Gunder Frank and Samir Amin', 'International ties reproduce underdevelopment; delinking from unequal relations', 'radikal bağımlılık.'],
    ['Cardoso and Faletto', 'Dependent development: external constraints interact with domestic class alliances', 'bağımlı kalkınma.'],
    ['Peter Evans', 'A triple alliance of the state, multinationals and large domestic firms in Brazil', 'Evans.'],
    ['Leon Trotsky', 'Uneven and combined development', 'Troçki.'],
    ['Rosa Luxemburg', 'Continuing outward expansion of accumulation and coercive incorporation', 'Luxemburg.'],
    ['Lenin', 'Imperialism as a distinct stage of capitalism linked to concentration and rivalry', 'Lenin.'],
    ['Arthur Manuel', 'Indigenous poverty in Canada results from dispossession of land', 'Arthur Manuel (Box 4.3).'],
    ['Karl Marx', 'Exploitation as the appropriation of surplus value produced by workers', 'Marx.']];
  G.critic = () => match(CRT.map(x => x.concat(['bu, ' + x[0] + ' ile özdeşleşen argüman.'])), (it, opts, M) => ({ en: `In the critical political economy chapter, which argument is associated with ${it[0]}?`, tr: `${it[0]} hangi argümanla ilişkilidir?`, opts,
    ex: steps(['Eşleştir', `${it[0]}: ${it[1]}. (${it[2]})`]) + whyT(opts, M) + fast('Bağımlılık: Frank, Amin (kopuş), Wallerstein (üç kat), Cardoso–Faletto ve Evans (bağımlı kalkınma).') }));
  const MF = [['Street lighting that everyone can use and no one can be excluded from', 'Public good (nonrival and nonexcludable)', 'kamusal mal: ortak kullanım faydayı azaltmaz, dışlamak zor; bedavacılık.'],
    ['A factory\'s pollution harms nearby residents who are not compensated', 'Externality', 'dışsallık: başkalarına tazmin edilmeyen etki.'],
    ['A single water network operator raises prices', 'Market power', 'piyasa gücü: kısıtlı rekabet.'],
    ['Lenders cannot see borrowers\' hidden risks and restrict credit', 'Asymmetric information', 'asimetrik bilgi.'],
    ['Factories wait for power plants and suppliers, which in turn wait for factories', 'Coordination failure', 'koordinasyon başarısızlığı: tamamlayıcı yatırımlar birbirini bekler.'],
    ['Firms spend resources lobbying for protected, privileged returns', 'Rent seeking', 'rant kollama (devlet başarısızlığı).'],
    ['The regulated industry shapes the rules and their enforcement', 'Regulatory capture', 'düzenleyicinin ele geçirilmesi.'],
    ['Selective benefits are exchanged for political support', 'Clientelism', 'klientelizm.'],
    ['An official abuses entrusted authority for private gain', 'Corruption', 'yolsuzluk.']];
  G.failure = () => match(MF, (it, opts, M) => ({ en: `Which concept best describes the following situation? "${it[0]}"`, tr: 'Bu durum hangi kavram?', opts,
    ex: steps(['Teşhis', `${it[1]}: ${it[2]}`]) + whyT(opts, M) + fast('İlk beşi piyasa başarısızlığı, son dördü devlet başarısızlığı mekanizması (Hira, Böl. 8).') }));
  const CLM = [['Building flood protection and planting drought-resistant crops', 'Adaptation', 'uyum: iklim etkilerinin zararını azaltır.'],
    ['Expanding renewable electricity and cleaner transport', 'Mitigation', 'azaltım: emisyonu düşürür ya da tutar.'],
    ['Reliable services, household savings and emergency support to cope and recover', 'Resilience', 'dayanıklılık: başa çıkma ve toparlanma kapasitesi.'],
    ['Retraining and social protection for coal-region workers affected by reforms', 'Just transition', 'adil geçiş.'],
    ['Each herder adds animals to a common pasture until it is degraded', 'Tragedy of the commons', 'müştereklerin trajedisi (Hardin 1968).'],
    ['All countries gain from emission cuts, but each prefers others to bear the cost', 'Collective action problem', 'kolektif eylem sorunu.'],
    ['Rich and poor countries share a duty but with responsibilities scaled to history and capacity', 'Common but differentiated responsibilities (CBDR)', 'CBDR+C ilkesi.'],
    ['Treating natural and produced capital as substitutable as long as total capital is maintained', 'Weak sustainability', 'zayıf sürdürülebilirlik.']];
  G.climate = () => match(CLM, (it, opts, M) => ({ en: `Which concept fits the following example? "${it[0]}"`, tr: 'Bu örnek hangi kavram?', opts,
    ex: steps(['Kavram', `${it[1]}: ${it[2]}`]) + whyT(opts, M) + fast('Azaltım nedene, uyum sonuca, dayanıklılık toparlanmaya bakar.') }));

  root.GENS = G;
})(typeof window !== 'undefined' ? window : globalThis);

/* Açıklamaları zenginleştir: doğru cevap + özet + sık hatalar + sınav ipucu. */
(function (root) {
  const T = String.raw;
  const G = {
    perCap: () => ({ how: T`Oran büyümesi ≈ pay büyümesi − payda büyümesi.`, traps: [T`Nüfus ile istihdamı karıştırmak.`] }),
    compound: () => ({ how: T`$100(1+g)^t$; 70 kuralı: ikiye katlanma ≈ 70/g yıl.`, traps: [T`Basit (doğrusal) artış hesaplamak.`] }),
    growthPov: () => ({ how: T`Yoksulluk oranı, sınırın altındaki hanelerin payıdır; ortalama gelir değil.`, traps: [T`Ortalama arttı diye yoksulluğun düştüğünü sanmak.`] }),
    ihdiLoss: () => ({ how: T`Kayıp = (HDI − IHDI)/HDI.`, traps: [T`Farkı IHDI'ye bölmek.`] }),
    hdiGeo: () => ({ how: T`HDI üç boyut endeksinin geometrik ortalamasıdır.`, traps: [T`Aritmetik ortalama almak.`] }),
    oda: () => ({ how: T`ODA hedefi = GNI × %0.7.`, traps: [T`%7 almak.`] }),
    bottom40: () => ({ how: T`Hedef 10.1: alt %40'ın büyümesi > ulusal ortalama büyüme.`, traps: [T`Herhangi bir pozitif büyümeyi yeterli saymak.`] }),
    hdGrowth: () => ({ how: T`$g = s/v - \delta$.`, traps: [T`Aşınmayı düşmemek.`, T`Oranla çarpmak.`] }),
    solowNet: () => ({ how: T`$\Delta k = s y - (\delta + n) k$.`, traps: [T`Yeni işçileri donatma payını unutmak.`] }),
    levelGrowth: () => ({ how: T`Düzey avantajı oranı sabit tutar; büyüme avantajı oranı açar.`, traps: [T`Daha yüksek tasarrufun kalıcı olarak daha hızlı büyüme getirdiğini sanmak (Solow'da yalnızca düzey).`] }),
    converge: () => ({ how: T`Her ekonomi kendi durağan durumuna yaklaşır (koşullu yakınsama).`, traps: [T`Yakınsamanın farkı kapatacağını sanmak.`] }),
    spill: () => ({ how: T`Toplumsal getiri = özel getiri + yayılma.`, traps: [T`Firmanın dışsal faydayı da aldığını sanmak.`] }),
    growthAcc: () => ({ how: T`TFP kalıntısı = çıktı büyümesi − ağırlıklı girdi katkıları.`, traps: [T`Ağırlıkları unutmak.`] }),
    labourQ: () => ({ how: T`Ölçülmeyen beceri, kalıntıyı emek ağırlığı × beceri büyümesi kadar şişirir.`, traps: [T`Bunu teknolojik ilerleme sanmak.`] }),
    devAcc: () => ({ how: T`Girdi ve TFP farkları çarpılır.`, traps: [T`Toplamak.`] }),
    realloc: () => ({ how: T`Ortalama verimlilik = Σ istihdam payı × sektör verimliliği.`, traps: [T`Ağırlıksız ortalama almak.`] }),
    dimRet: () => ({ how: T`Tek girdi artarken ek çıktı azalır; bütün girdiler birlikte artınca (sabit getiri) oransal artar.`, traps: [T`Azalan marjinal verimi ölçeğe göre azalan getiriyle karıştırmak.`] }),
    fgt: () => ({ how: T`$P_\alpha = \frac1N\sum_{y<z}\left(\frac{z-y}{z}\right)^\alpha$.`, traps: [T`Yoksul sayısına bölmek (N'ye bölünür).`] }),
    relLine: () => ({ how: T`Göreli sınır = medyanın %50'si ya da %60'ı.`, traps: [T`Ortalamayı kullanmak.`] }),
    mpi: () => ({ how: T`MPI = H × A.`, traps: [T`Toplamak ya da ortalama almak.`] }),
    quint: () => ({ how: T`En üst/en alt için böl; alt %40 ya da %60 için topla.`, traps: [T`Fark ile oranı karıştırmak.`] }),
    overlap: () => ({ how: T`İki ölçüt farklı kişileri yakalar; kesişim ve "yalnız" grupları ayır.`, traps: [T`Bir ölçütün ötekini kapsadığını sanmak.`] }),
    npv: () => ({ how: T`$DF_t = 1/(1+r)^t$; NPV = Σ net fayda × DF.`, traps: [T`İskontoyu unutmak.`] }),
    ipat: () => ({ how: T`I = P × A × T; büyüme çarpanlarını çarp.`, traps: [T`Teknolojinin etkiyi her zaman azalttığını varsaymak.`] }),
    cea: () => ({ how: T`Maliyet etkinliği: aynı sonuç için birim maliyet.`, traps: [T`Toplam maliyete bakmak.`] }),
    sdgShare: () => ({ how: T`Sayı = pay × nüfus.`, traps: [T`Pay düştü diye sayının da düştüğünü sanmak.`] }),
    sdgMatch: () => ({ how: T`17 amacı sırayla bil.`, traps: [T`6 (su) ile 7 (enerji), 14 (deniz) ile 15 (kara) karışır.`] }),
    thinker: () => ({ how: T`Düşünürü akımıyla eşleştir.`, traps: [T`Prebisch–Singer'i Lewis ile, Hirschman'ı Rosenstein-Rodan ile karıştırmak.`] }),
    critic: () => ({ how: T`Eleştirel ekonomi politik düşünürleri.`, traps: [T`Bağımlı kalkınmayı (Cardoso, Evans) kopuşla (Frank, Amin) karıştırmak.`] }),
    failure: () => ({ how: T`Piyasa başarısızlığı mı, devlet başarısızlığı mı?`, traps: [T`Rant kollama ile yolsuzluğu karıştırmak (rant kollama yasal da olabilir).`] }),
    climate: () => ({ how: T`Azaltım (neden), uyum (sonuç), dayanıklılık (toparlanma).`, traps: [T`Azaltım ile uyumu karıştırmak.`] })
  };
  function enrich(name, q) {
    const g = G[name], r = g ? g(q) : null;
    let ex = /^\*\*Doğru cevap/.test(q.ex) ? q.ex : '**Doğru cevap: ' + q.opts[0] + '.**\n\n' + q.ex;
    if (r) {
      if (r.how) ex += '\n\n**Özet:** ' + r.how;
      if (r.traps && r.traps.length) ex += '\n\n**Sık hatalar:**\n' + r.traps.map(t => '• ' + t).join('\n');
      if (r.tip) ex += '\n\n:::ipucu Sınavda\n' + r.tip + '\n:::';
    }
    q.ex = ex; q.hint = r && r.how ? r.how : '';
    return q;
  }
  root.GEN_GUIDE = G;
  root.genQ = function (name) {
    let q = null;
    for (let k = 0; k < 10; k++) {
      q = root.GENS[name]();
      const o = q.opts.filter((x, i, a) => a.indexOf(x) === i);
      if (o.length >= 3) { q.opts = o.slice(0, 5); return enrich(name, q); }
    }
    return enrich(name, q);
  };
})(typeof window !== 'undefined' ? window : globalThis);
