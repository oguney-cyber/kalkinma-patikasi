CONTENT.push(String.raw`
=== UNIT u4 | Büyüme | Büyüme Kuramları ve Muhasebesi | Büyüme ölçüleri, Harrod–Domar, Solow, yakınsama, beşeri sermaye ve içsel büyüme, büyüme ve kalkınma muhasebesi, yapısal dönüşüm (yalnızca slaytlar)

--- LESSON u4a | H | Büyüme ölçüleri ve Harrod–Domar
FX: Kişi başı ≈ toplam − nüfus; çalışan başı ≈ toplam − istihdam :: %5, %2, %1 → %3 ve %4 (kesin 2.94 ve 3.96)
FX: Kişi başı çıktı = çalışan başı çıktı × istihdamın nüfusa oranı :: istihdam nüfustan yavaş büyürse fark açılır
FX: $g = \frac{s}{v} - \delta$ :: Harrod–Domar kapasite büyümesi (s yatırım payı, v sermaye-çıktı oranı, δ aşınma)
FX: 20%/2.5 − 3% = 5%; 20%/4 − 3% = 2% :: aynı yatırım, farklı kapasite büyümesi

## CARD Bu ünite hakkında
:::dikkat Yalnızca slaytlar
Hocanın duyurusu: Büyüme Kuramları sunumu başka kaynaklara dayanıyor (Todaro ve Smith 3. bölüm, Harrod, Domar, Solow, Romer, Lucas, Caselli, McMillan–Rodrik); bu konu için **slaytları çalışmak yeterli**. Buradaki her şey slaytlardan. Slaytlarda çok sayısal örnek var: hepsi bu ünitede çözümlü.
:::
| Ölçü | Anlamı |
| Toplam çıktı | toplam üretim (reel) |
| Kişi başı çıktı | nüfusa göre |
| Çalışan başı çıktı | emek verimliliği |
Daha hızlı süren büyüme, yıllık farklar küçük görünse bile bileşiklenerek açılan bir gelir farkına dönüşür.

## CARD İstihdam ve nüfus bağlantısı
Reel çıktı %5, nüfus %2, istihdam %1 artsın:
| Ölçü | Yaklaşık büyüme |
| Toplam çıktı | %5 |
| Kişi başı çıktı | %3 |
| Çalışan başı çıktı | %4 |
$$\text{kişi başı çıktı} = \text{çalışan başı çıktı}\times\frac{\text{istihdam}}{\text{nüfus}}$$
• İstihdam nüfustan yavaş büyüyor: kişi başına düşen çalışan azalıyor.
• Çıkarma yaklaşık sonuç verir. Büyüme çarpanlarını bölmek kesin sonuç: $1.05/1.02 - 1 = 2.94\%$ (kişi başı), $1.05/1.01 - 1 = 3.96\%$ (çalışan başı).

## CARD Harrod–Domar: yatırım ve kapasite
Yatırım, yeni sermaye etkili kullanılırsa üretim kapasitesi ekler. **Harrod (1939) ve Domar (1946)** birim çıktı başına **sabit bir sermaye gereksinimi** varsayar. Aşınma (depreciation): ekipmanın yıpranması.
• Kapalı ekonomi ölçütünde tasarruf brüt yatırımı finanse eder. ==Sermaye-çıktı oranı (v)==: yıllık bir birim çıktı için gereken sermaye.
$$g = \frac{s}{v} - \delta$$
| Sermaye-çıktı oranı | Brüt yatırım payı | Aşınma | Kapasite büyümesi |
| 2.5 | %20 | %3 | 20 ÷ 2.5 − 3 = %5 |
| 4 | %20 | %3 | 20 ÷ 4 − 3 = %2 |
@fig hd
• Daha yüksek sermaye gereksinimi aynı yatırım payıyla kapasite büyümesini düşürür. Oran sabit varsayılır; bir sermaye gereksinimidir, **evrensel bir verimlilik puanı değil**.
• Beceri, altyapı ve talep firmaların bu kapasiteyi kullanıp kullanamayacağını belirler. **Ek finansman tek başına daha yüksek üretimi garanti etmez.**

## GEN hdGrowth

## Q
SRC: Büyüme slayt 2 · İstihdam
EN: Real output rises by 5%, population by 2% and employment by 1%. Which statement is correct?
TR: Çıktı %5, nüfus %2, istihdam %1 artıyor. Hangisi doğru?
+ Output per worker grows by about 4% and output per person by about 3%, because employment grows more slowly than population
- Output per worker and per person both grow by about 3%
- Output per person grows faster than output per worker
- Output per person grows by about 7%
- Output per worker grows by about 3% and output per person by about 4%
HINT: Çıkar.
EX: **Doğru cevap: çalışan başı ≈ %4, kişi başı ≈ %3.**
**Adım adım:** 5 − 1 = 4 (çalışan başı), 5 − 2 = 3 (kişi başı). Kesin: 3.96 ve 2.94. İstihdam nüfustan yavaş büyüdüğü için kişi başına düşen çalışan azalıyor.
**Diğer şıklar neden yanlış?**
• both 3%: istihdam ile nüfus aynı sanılmış.
• per person faster: istihdam nüfustan yavaş büyüyor, tersi olur.
• 7%: büyüme oranları toplanmış.
• swapped: ikisi ters çevrilmiş: çalışan başına 5 − 1 = 4, kişi başına 5 − 2 = 3.

## Q
SRC: Büyüme slayt 4 · Harrod–Domar
EN: Two economies both invest 20% of output and have 3% depreciation. Economy X has a capital-output ratio of 2.5, economy Y of 4. What are their capacity growth rates?
TR: Yatırım %20, aşınma %3; oran 2.5 ve 4. Kapasite büyümeleri?
+ 5% for X and 2% for Y
- 8% for X and 5% for Y
- 2% for X and 5% for Y
- 5% for both
- 11% for X and 8% for Y
HINT: s/v − δ.
EX: **Doğru cevap: %5 ve %2.**
**Adım adım:** 20/2.5 = 8, 8 − 3 = 5; 20/4 = 5, 5 − 3 = 2.
**Diğer şıklar neden yanlış?**
• 8 and 5: aşınma düşülmemiş.
• reversed: yüksek oran (daha çok sermaye gereksinimi) daha DÜŞÜK büyüme verir.
• both 5%: oran farkı yok sayılmış.
• 11 and 8: amortisman çıkarılacağına eklenmiş (8 + 3, 5 + 3).

## Q
SRC: Büyüme slayt 3–4 · Harrod–Domar sınırı
EN: According to the lecture, why can additional finance for investment not by itself guarantee higher production in the Harrod–Domar framework?
TR: Ek yatırım finansmanı neden tek başına daha yüksek üretimi garanti etmez?
+ Because skills, infrastructure and demand determine whether firms can actually use the new capacity
- Because the capital-output ratio always rises when investment rises
- Because saving and investment are unrelated in a closed economy
- Because depreciation is always larger than gross investment
- Because higher investment always lowers the saving rate
HINT: Kapasite ≠ kullanılan kapasite.
EX: **Doğru cevap: beceri, altyapı ve talep.**
Oran sabit varsayılan bir sermaye gereksinimidir; kapasitenin kullanılması tamamlayıcı kaynaklara bağlı.
**Diğer şıklar neden yanlış?**
• ratio always rises: model oranı sabit varsayar.
• unrelated: kapalı ekonomi ölçütünde tasarruf yatırımı finanse eder.
• depreciation larger: örneklerde yatırım payı/oran aşınmadan büyük.
• saving rate: yatırım tasarruf oranını düşürmez; sorun yeni kapasitenin kullanılıp kullanılamayacağı.

## Q
SRC: Büyüme slayt 4 · Sermaye-çıktı oranı
EN: In the lecture, the capital-output ratio is described as:
TR: Sermaye-çıktı oranı nasıl tanımlanır?
+ the capital required per unit of annual output, assumed constant; a capital requirement rather than a universal efficiency score
- the share of output that is saved
- the annual share of capital that wears out
- the elasticity of output with respect to capital
- the ratio of capital income to labour income
HINT: v.
EX: **Doğru cevap: birim çıktı başına gereken sermaye.**
**Diğer şıklar neden yanlış?**
• share saved: tasarruf (yatırım) payı s.
• wears out: aşınma oranı δ.
• elasticity: büyüme muhasebesindeki sermaye ağırlığı (örneğin 0.4).
• capital income: gelir dağılımı ölçüsü; sermaye–hasıla oranı birim çıktı başına gereken sermaye.

--- LESSON u4b | S | Solow modeli ve yakınsama
FX: Azalan marjinal verim :: tek girdi artarken ek çıktı azalır
FX: Ölçeğe sabit getiri :: bütün girdiler iki katı → çıktı iki katı
FX: $\Delta k \approx s\,y - (\delta + n)k$ :: yatırım − yenileme − yeni işçileri donatma
FX: Daha yüksek tasarruf :: geçici hızlanma, kalıcı daha yüksek gelir düzeyi
FX: Koşullu yakınsama :: her ekonomi kendi durağan durumuna yaklaşır

## CARD Sermaye derinleşmesi ve azalan verim
==Sermaye derinleşmesi==: her işçiye daha çok ekipman. Sabit bir üretim eğrisinde art arda eklemeler giderek daha az ek çıktı verir. Daha iyi teknoloji ya da örgütlenme eğriyi yukarı kaydırır. Ölçeğe sabit getiride sermaye ve emeği birlikte büyütmek çıktıyı orantılı büyütür.
| Sermaye | İşçi | Çıktı | Karşılaştırma |
| 4 | 4 | 4 | başlangıç |
| 8 | 4 | 5.66 | ilk sermaye eklemesi |
| 12 | 4 | 6.93 | eşit ikinci ekleme |
| 8 | 8 | 8 | iki girdi de ikiye katlandı |
@fig dimret
İlk ekleme çıktıyı yaklaşık 1.66, ikincisi 1.27 artırır. İki girdiyi birlikte ikiye katlamak işçi başı sermayeyi korur ve çıktıyı ikiye katlar. Bu, ==azalan marjinal verimi ölçek getirisinden== ayırır.

## CARD Solow uyarlanması ve durağan durum
Teknoloji sabitken yatırım aşınan ekipmanı yenilemeli ve ek işçiler için sermaye sağlamalı. Bunu aşan yatırım işçi başı sermayeyi artırır.
@fig solow
| Yatırımın kullanımı | İşçi başı, yıllık birim |
| Brüt yatırım (s·y = 0.20 × 40) | 8 |
| Aşınanı yenileme (δk = 0.05 × 100) | 5 |
| Yeni işçileri donatma (nk = 0.02 × 100) | 2 |
| Kalan başlangıç artışı | 1 |
Sonuç bir akım (işçi başı, yıllık birim); gelecek yılın sermaye stokunun kesin tahmini değil. ==Durağan durumda (steady state)== işçi başı sermaye ve çıktı artık yükselmez; toplam çıktı istihdamla büyümeye devam edebilir.

## CARD Gelir düzeyi ve büyüme hızı
| Değişim | Uyarlanma | Uzun dönem etkisi |
| Daha yüksek tasarruf | geçici hızlanma | daha yüksek gelir **düzeyi** |
| Daha hızlı süregelen yenilik | sürekli kazanç | sürekli daha hızlı **büyüme** |
Süregelen teknolojik ilerleme büyümeyi sürdürür; kalıcı olarak daha hızlı bir tempo uzun dönem oranını yükseltebilir. Daha çok tasarruf bugünkü tüketime daha az kaynak demektir.
| Yol | Başlangıç | Yıllık büyüme | 20 yıl sonra |
| Temel | 100 | %2 | 148.6 |
| Daha yüksek başlangıç düzeyi | 110 | %2 | 163.5 |
| Daha yüksek büyüme hızı | 100 | %3 | 180.6 |
@fig levelgrowth
Düzey avantajı geliri hep %10 yukarıda tutar; büyüme hızı avantajı oransal farkı her yıl açar.

## CARD Yakınsama ve koşulları
==Koşullu yakınsama==: bir ekonominin **kendi** uzun dönem konumuna yaklaşması. Tasarruf, istihdam büyümesi, beceri ve verimlilik bu konumu belirler; farklı temelleri olan ekonomiler farklı gelir düzeylerine yakınsar (Mankiw, Romer ve Weil 1992).
==Mutlak yakınsama== benzer koşullarda ortak bir varış noktası ima eder. **Yoksulluk tek başına daha hızlı büyümeyi ya da zenginleri yakalamayı garanti etmez.**
| Ekonomi | Başlangıç | Sonra | Uzun dönem hedefi |
| A | 40 | 50 | 60 |
| B | 60 | 80 | 100 |
@fig converge
İkisi de on yılda kalan açığın yarısını kapatıyor: A 10 birim, B 20 birim. Gözlenen fark 20'den 30'a açılıyor; ikisi de kendi durağan durumuna yaklaşıyor.

## GEN solowNet
## GEN dimRet
## GEN levelGrowth
## GEN converge

## Q
SRC: Büyüme slayt 6 · Azalan verim
EN: With labour fixed at 4, capital rising from 4 to 8 raises output from 4 to 5.66, and from 8 to 12 raises it to 6.93. Doubling both inputs (8, 8) gives output 8. What do these numbers illustrate?
TR: Bu sayılar neyi gösterir?
+ Diminishing marginal productivity of capital, together with constant returns to scale
- Increasing returns to scale
- Constant marginal productivity of capital
- Diminishing returns to scale
- Increasing marginal productivity of capital
HINT: Tek girdi ve bütün girdiler.
EX: **Doğru cevap: azalan marjinal verim + ölçeğe sabit getiri.**
Eşit sermaye eklemeleri +1.66, sonra +1.27 getiriyor (azalan). İki girdi birlikte iki katına çıkınca çıktı tam iki katı (sabit getiri).
**Diğer şıklar neden yanlış?**
• increasing returns: çift girdi çıktıyı ikiden fazla katlamıyor.
• constant marginal: ek çıktı azalıyor.
• diminishing returns to scale: çıktı tam ikiye katlanıyor.
• increasing: ek çıktı 1.66'dan 1.27'ye düşüyor; marjinal verim azalıyor.

## Q
SRC: Büyüme slayt 8 · Solow
EN: Each worker has 100 units of capital and produces 40 a year; saving is 20%, employment grows by 2% and depreciation is 5%. By how much does capital per worker initially rise per year?
TR: k = 100, y = 40, s = %20, n = %2, δ = %5. İşçi başı sermaye yılda ne kadar artar?
+ 1 unit
- 8 units
- 3 units
- 6 units
- 7 units
HINT: 8 − 5 − 2.
EX: **Doğru cevap: 1.**
**Adım adım:** brüt yatırım 0.20 × 40 = 8; yenileme 0.05 × 100 = 5; yeni işçileri donatma 0.02 × 100 = 2; kalan 1.
**Diğer şıklar neden yanlış?**
• 8: brüt yatırımın tamamı artış sanılmış.
• 3: yalnızca aşınma düşülmüş.
• 6: yalnızca yeni işçi payı düşülmüş.
• 7: yatırım gereksiniminin kendisi (yenileme 5 + yeni işçiler 2); artış 8 − 7 = 1.

## Q
SRC: Büyüme slayt 9 · Tasarruf
EN: In the Solow model with unchanged technology, a permanent increase in the saving rate:
TR: Solow'da tasarruf oranının kalıcı artışı ne yapar?
+ accelerates growth temporarily during adjustment and raises the long-run level of output per worker
- permanently raises the long-run growth rate of output per worker
- has no effect on output per worker
- lowers output per worker because consumption falls
- raises the long-run level of output per worker but lowers its long-run growth rate
HINT: Düzey etkisi.
EX: **Doğru cevap: geçici hızlanma, kalıcı düzey artışı.**
Sürekli daha hızlı büyüme ancak süregelen teknolojik ilerlemeyle olur. Daha çok tasarruf bugünkü tüketimden fedakârlık demek.
**Diğer şıklar neden yanlış?**
• permanently raises growth: azalan verim yüzünden sermaye birikimi kalıcı büyüme sağlamaz.
• no effect: düzey yükselir.
• lowers output: tüketim düşer, çıktı düzeyi yükselir.
• lowers growth: uzun dönem büyümeyi teknoloji belirler; tasarruf onu değiştirmez.

## Q
SRC: Büyüme slayt 10 · Düzey ve büyüme
EN: Over twenty years, a path starting at 110 and growing at 2% reaches 163.5, while a path starting at 100 and growing at 3% reaches 180.6. What is the key difference between these two advantages?
TR: Düzey avantajı ile büyüme avantajı arasındaki temel fark nedir?
+ The level advantage keeps income a constant 10% above the baseline, while the growth advantage creates an ever-widening proportional gap
- The level advantage eventually disappears, while the growth advantage stays constant
- Both create the same proportional gap after twenty years
- The level advantage always ends up higher than the growth advantage
- The growth advantage keeps income a constant 10% above the baseline, while the level advantage widens over time
HINT: 163.5/148.6 = 1.10.
EX: **Doğru cevap: düzey avantajı sabit oran, büyüme avantajı açılan oran.**
Temel yol (100, %2) 148.6; 163.5/148.6 = 1.10, 180.6/148.6 ≈ 1.22 ve büyüyor.
**Diğer şıklar neden yanlış?**
• disappears: oran %10'da sabit kalır.
• same gap: 1.10 ile 1.22 farklı.
• always higher: 20 yılda büyüme avantajı (180.6) zaten önde.
• swapped: düzey ve büyüme üstünlükleri yer değiştirmiş.

## Q
SRC: Büyüme slayt 11–12 · Koşullu yakınsama
EN: Economy A (40, destination 60) and economy B (60, destination 100) each close half their remaining shortfall over a decade. What happens?
TR: A (40 → hedef 60) ve B (60 → hedef 100) açıklarının yarısını kapatırsa ne olur?
+ A reaches 50 and B reaches 80, so the income gap widens from 20 to 30 even though both converge to their own steady states
- Both reach 70, so the gap closes
- A reaches 60 and B reaches 100
- The gap narrows to 10 because poorer economies grow faster
- A reaches 45 and B reaches 70
HINT: Her ekonomi kendi hedefine.
EX: **Doğru cevap: 50 ve 80, fark 30'a açılır.**
**Adım adım:** A: 40 + ½(60 − 40) = 50; B: 60 + ½(100 − 60) = 80.
**Diğer şıklar neden yanlış?**
• both 70: mutlak yakınsama (ortak hedef) varsayılmış.
• 60 and 100: hedeflere tam ulaşılmış sanılmış; yalnızca yarısı kapanıyor.
• gap narrows: yoksulluk tek başına daha hızlı büyüme garanti etmez.
• 45 and 70: açığın yarısı yerine dörtte biri kapatılmış.

## Q
SRC: Büyüme slayt 11 · Mutlak ve koşullu
EN: Which statement correctly distinguishes conditional from absolute convergence?
TR: Koşullu ve mutlak yakınsama ayrımı hangisi?
+ Conditional convergence means approaching an economy's own long-run position, determined by saving, employment growth, skills and productivity; absolute convergence implies a common destination
- Conditional convergence means poor countries always catch up with rich ones
- Absolute convergence depends on each country's saving rate, conditional convergence does not
- They are two names for the same prediction
- Conditional convergence applies only to rich countries and absolute convergence only to poor ones
HINT: Kendi hedefi mi, ortak hedef mi?
EX: **Doğru cevap: kendi hedefine yaklaşma vs. ortak hedef.**
**Diğer şıklar neden yanlış?**
• always catch up: koşullu yakınsama bunu iddia etmez.
• reversed: koşullu yakınsama temellere (tasarruf vb.) bağlıdır.
• same: farklı öngörüler.
• country groups: ayrım ülke grubuna değil, varış noktasına göre.

## Q
SRC: Büyüme slayt 7 · Durağan durum
EN: At the Solow steady state with unchanged technology:
TR: Solow durağan durumunda ne olur?
+ capital and output per worker stop rising, while total output can continue to grow with employment
- total output stops growing
- capital per worker keeps rising because investment is positive
- the saving rate falls to zero
- output per worker keeps growing at the saving rate
HINT: Yatırım = (δ + n)k.
EX: **Doğru cevap: işçi başı değerler sabit, toplam çıktı istihdamla büyür.**
Yatırım yalnızca yenilemeye ve yeni işçileri donatmaya yeter.
**Diğer şıklar neden yanlış?**
• total output stops: istihdam artıyorsa toplam çıktı büyür.
• keeps rising: pozitif yatırımın tamamı yenileme ve genişlemeye gider.
• saving zero: tasarruf oranı sabit kalır.
• saving rate: teknoloji sabitken durağan durumda çalışan başına çıktı büyümez.

## Q
SRC: Sınav tarzı · Koşullu yakınsama
EN: Two poor economies start with the same output per worker. One has a higher saving rate and better schooling. Neither receives any change in technology. What does conditional convergence predict?
TR: Çalışan başına çıktısı aynı iki yoksul ekonomiden birinin tasarrufu ve eğitimi daha iyi. Koşullu yakınsama ne öngörür?
+ Each economy approaches its own steady state, so they can converge towards different income levels
- Both economies must reach the same income level because they start equally poor
- The economy with lower saving grows faster because poorer economies always catch up
- Neither economy grows, because growth requires technological progress
- The economy with better schooling converges only if its population grows faster
HINT: Koşullu = her ekonominin kendi varış noktası.
EX: **Doğru cevap: her ekonomi kendi durağan durumuna yaklaşır; farklı gelir düzeylerine yakınsayabilirler.**
Büyüme slaytı 11: koşullu yakınsama ekonominin **kendi** uzun dönem konumuna yaklaşmasıdır; tasarruf, istihdam büyümesi, beceriler ve verimlilik bu konumu etkiler. Temelleri farklı ekonomiler farklı gelir düzeylerine yakınsar. Mutlak yakınsama benzer koşullarda ortak bir varış noktası varsayar. **Yoksulluk tek başına hızlı büyümeyi ya da zenginleri yakalamayı garanti etmez.**
**Diğer şıklar neden yanlış?**
• same income level: bu mutlak yakınsama; temeller farklı.
• lower saving grows faster: "yoksul hep yakalar" yanlış; düşük tasarruf daha düşük bir varış noktası demek.
• neither grows: teknoloji sabitken de ekonomi durağan duruma tırmanırken büyür.
• population grows faster: daha hızlı nüfus artışı çalışan başına durağan durum düzeyini düşürür, yükseltmez.

## Q
SRC: Sınav tarzı · Solow durağan durum
EN: In the Solow model with unchanged technology, what happens once an economy reaches its steady state?
TR: Teknoloji sabitken Solow modelinde ekonomi durağan duruma ulaşınca ne olur?
+ Capital and output per worker stop rising, while total output can still grow with employment
- Total output stops growing because investment no longer exceeds depreciation
- Output per worker keeps rising as long as the saving rate is positive
- Capital per worker falls because all investment is used for replacement
- Growth continues at the rate of saving divided by the capital–output ratio
HINT: "Per worker" ile "total" farkı.
EX: **Doğru cevap: çalışan başına sermaye ve çıktı artmayı bırakır; toplam çıktı istihdamla büyüyebilir.**
Büyüme slaytı 7: yatırım, aşınan sermayeyi yenilemeyi ve yeni işçilere sermaye sağlamayı aştığı sürece çalışan başına sermaye artar. Durağan durumda yatırım tam bu gereksinime eşit: **çalışan başına** sermaye ve çıktı sabitlenir, **toplam** çıktı istihdamla birlikte büyümeye devam edebilir.
**Diğer şıklar neden yanlış?**
• total output stops: istihdam büyüyorsa toplam çıktı da büyür.
• keeps rising with positive saving: azalan getiri yüzünden tasarruf bir noktada ancak gereksinimi karşılar.
• capital per worker falls: düşmez; sabit kalır.
• s/v: Harrod–Domar formülü; sabit sermaye–hasıla oranı varsayar.

--- LESSON u4c | İ | Beşeri sermaye, fikirler ve içsel büyüme
FX: Beşeri sermaye :: eğitim, öğrenme, sağlık ve deneyimle kurulan üretken yetenek (kişide somutlaşır)
FX: Yayılma (spillover) :: fayda asıl işçi ve işveren dışına taşar
FX: Özel net = firma faydası − maliyet; toplumsal net = + öteki firmaların faydası :: 80 − 100 = −20; 80 + 50 − 100 = +30
FX: İçsel büyüme :: ekonomik kararlar büyümeyi sürdürebilir (Romer 1990, Lucas 1988)

## CARD Beceri ve öğrenme
• Eğitim, öğretim, sağlık ve deneyim üretken yetenekler kurar; uygun ekipman ve işler bu yetenekleri çıktıya dönüştürür.
• Bir teknisyen arıza teşhis yöntemini paylaşır, firmalar arası duruş süresi azalır: ==bilgi yayılması (knowledge spillover)== faydayı asıl işçi ve işveren dışına taşır.
| Kanal | Örnek |
| Özel fayda | eğitimli teknisyen kendi firmasında duruşu azaltır |
| Yayılma | öteki firmalar geliştirme maliyetinin tamamını ödemeden yöntemi öğrenir |
• ==Genişletilmiş Solow== (Mankiw, Romer ve Weil 1992) beşeri sermayeyi birikmiş bir üretim girdisi olarak ele alır. **Lucas (1988)** büyümeyi sürdürebilecek öğrenmeyi ve dışsal etkileri inceler. Dışsal fayda bilginin başkalarına ulaşmasına ve kullanılabilir olmasına bağlı. Beşeri sermaye insanda somutlaşır; bilgi paylaşılabilir.

## CARD Fikirler, yenilik ve Ar-Ge
• ==İçsel büyüme kuramları== ekonomik kararların büyümeyi nasıl sürdürdüğünü açıklar. Firmalar beklenen özel getiri maliyeti karşıladığında araştırmaya yatırım yapar.
• Birkaç firma aynı üretim yöntemini **aynı anda** kullanabilir (fikirler rakip değildir, ==non-rival==). Öteki firmalara ulaşan faydalar ==toplumsal getiriyi özel getirinin üstüne== çıkarabilir: araştırma politikası için gerekçe.
| Kalem | Değer |
| Araştırma maliyeti | 100 |
| Firmanın beklenen faydası | 80 |
| Öteki firmalara ek fayda | 50 |
@fig spill
Özel net fayda 80 − 100 = −20: firma projeyi reddeder. Toplumsal net fayda 80 + 50 − 100 = 30: toplum kazanabilir. Destek teşvikleri iyileştirebilir ama desteğin kendi maliyeti ve uygulaması da değerlendirilmeli.

## CARD Büyüme modelleri yan yana
| Model | Ana mekanizma | Ana sonuç | Çekince |
| Harrod–Domar | yatırım ve sabit sermaye gereksinimi | yatırım kapasite büyümesini destekler | kapasite talep ve tamamlayıcı kaynak ister |
| Solow–Swan | azalan getirili birikim | tasarruf gelir düzeyini yükseltir; teknik ilerleme işçi başı büyümeyi sürdürür | teknik ilerleme dışsal verilidir |
| Genişletilmiş Solow | fiziki ve beşeri sermaye | gelir farklarını ve koşullu yakınsamayı açıklar | beşeri sermaye kalıcı büyümeyi otomatik artırmaz |
| Lucas | beşeri sermaye birikimi ve öğrenme | süregelen öğrenme büyümeyi sürdürebilir | birikim ve öğrenme mekanizmalarına bağlı |
| Romer | araştırma ve rakip olmayan fikirler | yenilik verimlilik büyümesini sürdürür | özel ödüller toplumsal faydayı eksik gösterebilir |
| AK ölçütü | sabit getirili geniş sermaye | birikim büyümeyi sürdürebilir | geniş sermayede azalan getiri olmadığını varsayar |
Yatırım üretim kapasitesini artırır; ama sürekli büyüme her modelin varsayımlarına bağlı. **Hiçbiri tek başına dağılımı ya da siyasal gücü açıklamaz.**

## GEN spill

## Q
SRC: Büyüme slayt 16 · Ar-Ge
EN: A new technique costs 100. The firm expects benefits of 80, and other firms would gain an additional 50. What are the private and social net benefits?
TR: Maliyet 100, firma 80, öteki firmalar 50. Özel ve toplumsal net fayda?
+ Private −20, social +30
- Private +30, social −20
- Private −20, social −20
- Private +80, social +130
- Private −20, social +50
HINT: Özel: 80 − 100; toplumsal: 80 + 50 − 100.
EX: **Doğru cevap: −20 ve +30.**
Firma projeyi reddeder ama toplum kazanabilir: yayılma, Ar-Ge desteği için gerekçe (Romer 1990).
**Diğer şıklar neden yanlış?**
• reversed: işaretler yer değiştirmiş.
• both −20: dışsal fayda unutulmuş.
• +80, +130: maliyet düşülmemiş.
• +50: yalnızca öbür firmaların kazancı alınmış; sosyal net fayda 80 + 50 − 100 = 30.

## Q
SRC: Büyüme slayt 17 · Modeller
EN: In the Solow–Swan model, what drives sustained growth in output per worker?
TR: Solow–Swan'da işçi başı çıktıda sürekli büyümeyi ne sağlar?
+ Technical progress, which is externally given in the model
- A higher saving rate
- A higher capital-output ratio
- Faster population growth
- Diminishing returns to capital
HINT: Çekince: teknik ilerleme dışsal.
EX: **Doğru cevap: dışsal teknik ilerleme.**
Tasarruf gelir düzeyini yükseltir, kalıcı büyümeyi değil.
**Diğer şıklar neden yanlış?**
• saving: düzey etkisi.
• capital-output ratio: Harrod–Domar kavramı; yüksek oran büyümeyi düşürür.
• population growth: işçi başı sermayeyi seyreltir.
• diminishing returns: azalan getiri birikimle büyümeyi durdurur; sürdürmez.

## Q
SRC: Büyüme slayt 17 · AK modeli
EN: The AK benchmark model can sustain growth through accumulation because it:
TR: AK modeli birikimle büyümeyi nasıl sürdürür?
+ assumes no diminishing returns to broad capital (constant returns)
- assumes a fixed capital-output ratio and a demand constraint
- treats technical progress as externally given
- relies on non-rival ideas produced by research
- assumes that faster population growth raises output per worker
HINT: Çekince: azalan getiri yok.
EX: **Doğru cevap: geniş sermayede azalan getiri yok.**
**Diğer şıklar neden yanlış?**
• fixed ratio: Harrod–Domar.
• externally given: Solow.
• non-rival ideas: Romer.
• population: AK modelinin dayanağı geniş sermayede azalan getirinin olmaması.

## Q
SRC: Büyüme slayt 15 · İçsel büyüme
EN: Why can social returns to research exceed private returns, according to endogenous growth theory?
TR: Araştırmanın toplumsal getirisi neden özel getiriden büyük olabilir?
+ Ideas are non-rival: several firms can use a production method at the same time, so benefits spill over to other firms
- Research is always subsidized by the government
- Firms overestimate the benefits of research
- Diminishing returns make ideas less valuable over time
- Ideas are rival, so only one firm can use a method at a time
HINT: Rakip olmayan fikirler.
EX: **Doğru cevap: fikirler rakip değildir, faydası yayılır.**
**Diğer şıklar neden yanlış?**
• always subsidized: destek bir sonuç önerisi, neden değil.
• overestimate: tersine özel ödüller toplumsal faydayı eksik gösterir.
• diminishing returns: içsel büyüme kuramları tam da süren büyümeyi açıklar.
• rival: tam tersi; fikirler rakip değildir, bu yüzden taşar.

## Q
SRC: Büyüme slayt 14 · Beşeri sermaye
EN: Which statement about human capital and knowledge is consistent with the lecture?
TR: Beşeri sermaye ve bilgi hakkında hangisi doğru?
+ Human capital remains embodied in people, while knowledge can be shared; spillovers depend on knowledge reaching others and being usable
- Human capital can be transferred between firms at zero cost like any idea
- Training always translates into output regardless of equipment and jobs
- In the augmented Solow model, human capital automatically raises permanent growth
- Knowledge, unlike human capital, can never spill over between firms
HINT: Kişide somutlaşır.
EX: **Doğru cevap: beşeri sermaye kişide, bilgi paylaşılabilir.**
Eğitim kalitesi, pratik, ekipman ve uygun işler öğrenmenin çıktıya dönüşüp dönüşmeyeceğini belirler.
**Diğer şıklar neden yanlış?**
• zero cost: beşeri sermaye kişiyle birlikte hareket eder.
• always translates: ekipman ve uygun iş gerekir.
• automatically permanent: tablodaki çekince tam tersini söyler.
• never spills over: tersine, bilgi paylaşılabilir; taşma bilginin ulaşmasına ve kullanılabilmesine bağlı.

--- LESSON u4d | M | Büyüme muhasebesi, kalkınma muhasebesi ve yapısal dönüşüm
FX: $g_Y = \alpha g_K + (1-\alpha)(g_L + g_h) + g_{TFP}$ :: büyüme muhasebesi (α sermaye ağırlığı)
FX: Katkı = girdi büyümesi × ağırlık :: sermaye 6 × 0.4 = 2.4 puan
FX: TFP kalıntısı :: ölçülen girdilerle açıklanamayan büyüme; teknoloji + örgütlenme + kapasite kullanımı + ölçüm
FX: Kalkınma muhasebesi :: ülkeler arası düzey farkı; çarpanlar çarpılır (2 × 1.5 = 3)
FX: Ortalama verimlilik = Σ istihdam payı × sektör verimliliği :: 0.7·10 + 0.3·30 = 16 → 0.6·10 + 0.4·30 = 18

## CARD Büyüme muhasebesinin bileşenleri
==Büyüme muhasebesi== ölçülen girdilerin katkılarını bir verimlilik kalıntısından ayırır (Solow 1957; Caselli 2005). Ölçülen girdiler: fiziki sermaye, istihdam, işçi başı beşeri sermaye. Her girdinin büyümesi varsayılan modelde çıktının duyarlılığını yansıtan bir ağırlık alır; kalan büyüme kalıntıya gider. Ölçülen büyüme kaynaklarını tarif eder, **nedensel etkileri bağımsız olarak belirlemez**.
• ==Çıktı esnekliği==: öteki girdiler ve verimlilik sabitken çıktının duyarlılığı. Sermaye esnekliği 0.4: sermaye %1 artınca çıktı yaklaşık %0.4 artar.
| Terim | Anlamı |
| Sermaye katkısı | ağırlıklı fiziki sermaye büyümesi |
| İstihdam katkısı | ağırlıklı işçi sayısı büyümesi |
| Beceri katkısı | ağırlıklı işçi başı beşeri sermaye büyümesi |
| TFP kalıntısı | ölçülen girdilerle açıklanamayan büyüme |
• İstihdam ve işçi başı beşeri sermaye ==kaliteye göre düzeltilmiş emek== oluşturur; ikisi de emek ağırlığını alır. Ağırlıklar ancak ilgili üretim ve faktör fiyatlaması varsayımlarında gelir paylarına eşittir.
• Aynı çıktı büyümesi farklı ölçülen kaynaklara karşılık gelebilir: bir kalıpta girdiler, ötekinde kalıntı daha büyük. Bunlar politika nedeni değil, muhasebe kalıplarıdır.

## CARD Tamamlanmış örnek ve kalıntının yorumu
Çıktı %5 büyüyor:
| Bileşen | Yıllık büyüme | Ağırlık | Katkı |
| Sermaye | %6 | 0.4 | 2.4 puan |
| İstihdam | %2 | 0.6 | 1.2 puan |
| İşçi başı beşeri sermaye | %1 | 0.6 | 0.6 puan |
| TFP kalıntısı | ≈%0.8 | 1 | 0.8 puan |
| Çıktı | %5 | – | 5.0 puan |
Kalıntı ≈ 5.0 − 2.4 − 1.2 − 0.6 = 0.8 puan. 2.4 puanlık katkı %5'lik büyümenin 2.4 puanını açıklar.
@fig gacc
| Etken | Olası yorum |
| Örgütlenme ya da dağılım | kayıtlı girdilerden daha çok çıktı |
| Kapasite kullanımı | mevcut ekipmanın daha tam kullanımı |
| Eksik beceri ya da saat | kazançlar kalıntıya yazılır |
İcat yalnızca bir etken. Çalışan sayısını sayıp uzayan saatleri yok saymak verimliliği abartır. **Emek kalitesi ölçülmezse** (ölçülen katkı 4.2 yerine 3.6), tahmini TFP %0.8'den **%1.4'e** çıkar: ek icat değil, ölçülmeyen becerinin yeniden sınıflandırılması.

## CARD Doğu Asya tartışması ve politika iddiaları
| Çalışma | Kanıt |
| Young (1995) | çıktı ve girdi miktarları: büyümeyi ölçülen girdi birikimi açıklar |
| Hsieh (2002) | reel ücretler ve sermaye kullanma maliyetleri: Singapur ve Tayvan için daha yüksek verimlilik |
Anlaşmazlık muhasebe yöntemi ve varsayımlarla ilgili; teknolojinin ya da sanayi politikasının önemsiz olduğunu göstermez.
• Bir politika iddiası muhasebe katkısının ötesinde kanıt ister. Kamu desteği yatırımı (ek makine), eğitimi (kullanılabilir beceri) ya da üretken etkinliği (daha iyi örgütlenme, teknoloji) etkileyebilir; etkileşen kanallar tek bileşenden tam politika etkisini çıkarmayı zorlaştırır.
• İnandırıcı karşılaştırma **destek olmasaydı ne olacağını** tahmin eder ve öteki etkileri hesaba katar. Sübvansiyondan sonra artan yatırım güçlü talebi ya da yeni teknolojiyi de yansıtabilir. Ekonomi çapında iddia, doğrudan destek alan firmaların ötesinde kanıt ister.

## CARD Kalkınma muhasebesi ve yapısal dönüşüm
==Kalkınma muhasebesi== belli bir anda ülkeler arası gelir **düzeylerini** karşılaştırır (büyüme muhasebesi zaman içindeki değişimi izler): işçi başı sermaye, beceri ve üretken etkinlik.
| Gösterge | Ekonomi A | Ekonomi B |
| İşçi başı sermaye | daha az | daha çok |
| Beceri | daha düşük | daha yüksek |
| Üretken etkinlik (TFP) | daha düşük | daha yüksek |
| İşçi başı çıktı | daha düşük | daha yüksek |
@fig devacc
B işçi başı fiziki ve beşeri sermayeyi ikiye katlar ve TFP'si %50 yüksek: ikisi birlikte 2 kat, TFP ile 2 × 1.5 = **3 kat**. Faktörler **çarpılır**; tarihsel ve kurumsal nedenler bu hesabın dışında kalır.
**Yapısal dönüşüm** (McMillan ve Rodrik 2011): verimlilik sektör içinde (bir faaliyet işçi başı daha çok üretir) ve işçilerin faaliyetler arasında yer değiştirmesiyle artar. Daha verimli faaliyetlere istihdam kayması ortalamayı yükseltir; ters yön düşürür.
| Sektör | İşçi başı çıktı | Önce istihdam payı | Sonra |
| Düşük verimli | 10 | %70 | %60 |
| Yüksek verimli | 30 | %30 | %40 |
@fig realloc
Önce 0.7(10) + 0.3(30) = 16; sonra 0.6(10) + 0.4(30) = 18; artış (18 − 16)/16 = **%12.5**, yalnızca yeniden dağılımla. Sektörel ve faktör muhasebesi örtüşür: **katkıları toplanmaz**.
| Yaklaşım | İncelenen ölçü | Bileşenler | Yorum ve sınır |
| Faktör büyüme muhasebesi | zaman içinde toplam reel çıktı büyümesi | sermaye, istihdam, emek kalitesi, kalıntı | ölçülen katkıları tahmin eder; politika etkisini belirlemez |
| Kalkınma muhasebesi | ülkeler arası işçi başı çıktı | işçi başı sermaye, beceri, üretken etkinlik | gelir farklarını açıklar; kurumsal nedenleri çözmez |
| Sektörel verimlilik muhasebesi | işçi başı ortalama çıktıdaki değişim | sektör içi iyileşme ve yeniden dağılım | verimlilik değişiminin nerede olduğunu gösterir; faktör muhasebesiyle örtüşür |

## CARD Büyüme ve ekonomi politik
Daha yüksek toplam çıktı kazancın geniş paylaşıldığını garanti etmez. Örnek: kamu kredisi firmaların otomasyonuna yardım eder; üretim artar ama bazı işçiler istikrarlı işini kaybeder, eğitim çoğunlukla kalan çalışanlara gider.
| Grup | Olası sonuç |
| Sahipler | daha yüksek kâr |
| İşte kalan işçiler | yeni beceri ya da daha yüksek ücret |
| Yerinden edilen işçiler | güvencesiz iş ya da kayıp kazanç |
| Kamu sektörü | kredi maliyeti ve geri ödeme riski |
Mülkiyet, pazarlık ve program tasarımı kazancın hanelere nasıl ulaşacağını etkiler: çıktının yanında ücretleri, iş güvencesini ve beceriye erişimi izle.

## GEN growthAcc
## GEN labourQ
## GEN devAcc
## GEN realloc

## Q
SRC: Büyüme slayt 21 · Büyüme muhasebesi
EN: Output grows by 5%. Capital grows by 6% (weight 0.4), employment by 2% (weight 0.6) and human capital per worker by 1% (weight 0.6). What is the TFP residual?
TR: Çıktı %5; sermaye 6 (0.4), istihdam 2 (0.6), beceri 1 (0.6). TFP kalıntısı?
+ About 0.8 percentage points
- About 1.4 percentage points
- About 4.2 percentage points
- About −4.0 percentage points
- About 2.0 percentage points
HINT: 5 − 2.4 − 1.2 − 0.6.
EX: **Doğru cevap: 0.8 puan.**
**Adım adım:** sermaye 2.4, istihdam 1.2, beceri 0.6; toplam 4.2; kalıntı 5 − 4.2 = 0.8.
**Diğer şıklar neden yanlış?**
• 1.4: beceri katkısı unutulmuş (emek kalitesi ölçülmemiş).
• 4.2: ölçülen girdilerin toplam katkısı.
• −4.0: ağırlıklar kullanılmadan büyüme oranları doğrudan çıkarılmış (5 − 6 − 2 − 1).
• 2.0: istihdamın katkısı (0.6 × 2 = 1.2) unutulmuş.

## Q
SRC: Büyüme slayt 23 · Emek kalitesi
EN: In the same example, if labour quality (human capital per worker) is omitted from the accounting, the estimated TFP residual:
TR: Emek kalitesi ölçülmezse TFP kalıntısı ne olur?
+ rises to about 1.4%, reflecting a reclassification of unmeasured skills rather than extra invention
- falls to zero
- remains 0.8% because production is identical
- rises to 5%
- falls to about 0.2%
HINT: Beceri katkısı 0.6 kalıntıya eklenir.
EX: **Doğru cevap: %1.4'e çıkar (yeniden sınıflandırma).**
Ölçülen girdi katkısı 4.2 yerine 3.6; kalıntı 5 − 3.6 = 1.4. Kalıntı karşılaştırmaları sermaye, emek ve işçi yeteneklerinin tutarlı tanımlarını gerektirir.
**Diğer şıklar neden yanlış?**
• zero: tersine artar.
• remains 0.8: üretim aynı ama ayrıştırma değişir.
• 5%: bütün girdiler unutulmuş gibi.
• 0.2: beceri katkısı kalıntıya eklenecekken bir kez daha çıkarılmış (0.8 − 0.6).

## Q
SRC: Büyüme slayt 22 · Kalıntı
EN: Which statement about the productivity (TFP) residual is correct?
TR: TFP kalıntısı hakkında hangisi doğru?
+ It captures more than technological invention, including organisation, capacity utilisation and measurement errors such as unrecorded hours or skills
- It measures only the effect of new inventions
- It identifies the causal effect of industrial policy
- It is always the largest component of growth
- It is always zero when markets are competitive
HINT: Ölçüm seçimleri neyin kalacağını belirler.
EX: **Doğru cevap: icattan fazlasını yakalar.**
Uzayan saatleri sayıp yalnız çalışan sayısını kullanmak verimliliği abartır. Büyüme muhasebesi tek başına politika etkisini kanıtlamaz.
**Diğer şıklar neden yanlış?**
• only inventions: icat bir etken.
• causal effect: muhasebe nedensellik belirlemez.
• always largest: örnekte 0.8/5; Young'a göre Doğu Asya'da girdiler baskındı.
• always zero: kalıntı rekabetten bağımsız; ölçülmeyen her şeyi içerir.

## Q
SRC: Büyüme slayt 24 · Young ve Hsieh
EN: The debate between Young (1995) and Hsieh (2002) on East Asian growth was mainly about:
TR: Young–Hsieh tartışması esas olarak ne hakkındaydı?
+ accounting methods and assumptions: Young used output and input quantities, Hsieh inferred productivity from real wages and costs of using capital
- whether East Asian countries grew at all
- whether industrial policy was illegal under WTO rules
- whether foreign aid caused East Asian growth
- whether population growth or migration explained East Asian growth
HINT: Miktarlar vs. fiyatlar.
EX: **Doğru cevap: muhasebe yöntemi ve varsayımlar.**
Hsieh Singapur ve Tayvan için daha yüksek verimlilik buldu. Anlaşmazlık teknolojinin ya da sanayi politikasının önemsiz olduğunu göstermez.
**Diğer şıklar neden yanlış?**
• grew at all: hızlı büyüme tartışmasızdı; soru kaynağıydı.
• WTO rules: ilgisiz.
• foreign aid: tartışmanın konusu değil.
• population: tartışma verimlilik tahmininin yöntemi üzerine.

## Q
SRC: Büyüme slayt 27 · Kalkınma muhasebesi
EN: Economy B has twice economy A's physical and human capital per worker (constant returns in these inputs) and 50% higher TFP. How much higher is B's output per worker?
TR: B'de girdiler iki katı, TFP %50 yüksek. İşçi başı çıktı kaç kat?
+ 3 times
- 2.5 times
- 2 times
- 4 times
- 1.5 times
HINT: Çarp.
EX: **Doğru cevap: 3 kat.**
**Adım adım:** girdilerin birlikte iki katı → çıktı 2 kat; TFP × 1.5 → 2 × 1.5 = 3.
**Diğer şıklar neden yanlış?**
• 2.5: 2 + 0.5 toplanmış; faktörler çarpılır.
• 2: TFP farkı unutulmuş.
• 4: iki girdi ayrı ayrı ikiye katlanıp çarpılmış (2 × 2); sabit getiride birlikte iki kat.
• 1.5: yalnızca TFP farkı alınmış; girdilerin iki katı olması unutulmuş (2 × 1.5 = 3).

## Q
SRC: Büyüme slayt 29 · Yeniden dağılım
EN: Output per worker is 10 in a low-productivity sector and 30 in a high-productivity sector. Employment shares change from 70/30 to 60/40, with no change within sectors. By how much does average output per worker rise?
TR: 10 ve 30; paylar 70/30'dan 60/40'a. Ortalama yüzde kaç artar?
+ 12.5%
- 10%
- 2%
- 20%
- 33.3%
HINT: 16'dan 18'e.
EX: **Doğru cevap: %12.5.**
**Adım adım:** önce 0.7 × 10 + 0.3 × 30 = 16; sonra 0.6 × 10 + 0.4 × 30 = 18; (18 − 16)/16 = %12.5.
**Diğer şıklar neden yanlış?**
• 10%: istihdam payındaki değişim (puan).
• 2%: ortalamadaki artış miktarı (2 birim) yüzde sanılmış.
• 20%: 2/10 gibi yanlış paydayla.
• 33.3: yüksek verimli sektörün istihdam payındaki artışla (30'dan 40'a) karıştırılmış.

## Q
SRC: Büyüme slayt 30 · Yaklaşımlar
EN: Why must contributions from sectoral productivity accounting and factor growth accounting not be added together?
TR: Sektörel ve faktör muhasebesi katkıları neden toplanmaz?
+ Because they describe overlapping parts of the same growth
- Because sectoral accounting measures levels while factor accounting measures prices
- Because factor accounting ignores capital
- Because sectoral accounting is only used for agriculture
- Because sectoral accounting double-counts exports
HINT: Örtüşme.
EX: **Doğru cevap: aynı büyümenin örtüşen kısımlarını tarif ederler.**
Büyüme muhasebesi zamanı, kalkınma muhasebesi ülkeleri, sektörel muhasebe faaliyetleri izler.
**Diğer şıklar neden yanlış?**
• levels vs prices: ikisi de büyüme kaynaklarını tarif eder.
• ignores capital: faktör muhasebesi sermayeyi içerir.
• only agriculture: her sektör.
• exports: ihracatla ilgisi yok; iki yaklaşım aynı büyümenin örtüşen parçalarını anlatır.

## Q
SRC: Büyüme slayt 26 · Kalkınma ve büyüme muhasebesi
EN: How does development accounting differ from growth accounting?
TR: Kalkınma muhasebesi büyüme muhasebesinden nasıl ayrılır?
+ Development accounting compares income levels across economies at a given time; growth accounting follows change over time
- Development accounting uses only TFP, growth accounting only capital
- Development accounting establishes historical causes; growth accounting does not
- They are identical
- Growth accounting compares economies at one point in time, while development accounting follows one economy over time
HINT: Ülkeler arası düzey vs. zaman içi değişim.
EX: **Doğru cevap: ülkeler arası düzey ile zaman içindeki değişim.**
Kalkınma muhasebesi işçi başı sermaye, beceri ve üretken etkinliği karşılaştırır; tarihsel ve kurumsal nedenleri açık bırakır.
**Diğer şıklar neden yanlış?**
• only TFP / only capital: ikisi de girdileri ve TFP'yi içerir.
• establishes causes: hiçbiri nedenleri belirlemez.
• identical: farklı sorular.
• swapped: tanımlar ters çevrilmiş.

## Q
SRC: Büyüme slayt 32 · Otomasyon
EN: Public credit helps firms automate: production rises, but some workers lose stable jobs and training mainly benefits staff who remain. What does the lecture conclude?
TR: Otomasyon örneğinden çıkan sonuç nedir?
+ Higher aggregate output does not guarantee widely shared gains; wages, job security and access to skills should be tracked alongside output
- Automation always reduces total output
- Displaced workers are always re-employed at higher wages
- The public sector bears no cost from the programme
- Credit programmes should be judged only by the increase in total output
HINT: Kimin kazandığı.
EX: **Doğru cevap: toplam çıktı geniş paylaşımı garanti etmez.**
Sahipler kâr, kalan işçiler beceri ya da ücret kazanabilir; yerinden edilenler güvencesizleşebilir; kamu kredi maliyeti ve geri ödeme riski taşır.
**Diğer şıklar neden yanlış?**
• reduces output: örnekte üretim artıyor.
• always re-employed: slayt güvencesiz iş ya da kayıp kazanç olasılığını söylüyor.
• no cost: kamu kredi maliyeti ve risk taşır.
• output only: slayt tam tersini söylüyor; ücret, iş güvencesi ve beceri erişimi de izlenmeli.
## Q
SRC: Sınav tarzı · Ölçülmeyen beceriler ve TFP
EN: A growth-accounting study of an economy whose workers became much better educated counts only the number of workers and omits labour quality. Compared with a study that includes labour quality, what will it report?
TR: İşçileri çok daha eğitimli hâle gelen bir ekonomide çalışma yalnızca işçi sayısını sayıyor, emek kalitesini dışarıda bırakıyor. Kaliteyi dahil eden çalışmaya göre ne bulur?
+ A larger TFP residual, because the unmeasured skills contribution is reclassified as productivity
- A smaller TFP residual, because education reduces measured output
- The same TFP residual, because labour quality affects only output levels
- A larger capital contribution, because skills are counted as capital
- A smaller output growth rate, because educated workers are not counted
HINT: Slayt 23: "Leaving labour-quality improvements unmeasured inflates…"
EX: **Doğru cevap: daha büyük TFP kalıntısı; ölçülmeyen beceri katkısı verimliliğe yazılır.**
Büyüme slaytı 23: emek kalitesindeki iyileşmeyi ölçmemek tahmini verimlilik kalıntısını **şişirir**. Slayttaki örnekte kalite dahilken girdi katkısı 4.2 puan ve TFP yaklaşık %0.8; dışarıda bırakılınca girdi katkısı 3.6 puan ve TFP yaklaşık %1.4. Aradaki 0.6 puan **ek icat değil**, ölçülmeyen becerilerin yeniden sınıflandırılması. Üretim aynı, ayrıştırma değişiyor.
**Diğer şıklar neden yanlış?**
• smaller residual: tersine; ölçülmeyen girdi kalıntıyı büyütür.
• same residual: ölçüm tercihi ayrıştırmayı değiştirir.
• capital contribution: beceriler sermayeye yazılmaz; ölçülmezse kalıntıya düşer.
• smaller output growth: çıktı ölçümü aynı; değişen girdi tarafı.

## Q
SRC: Sınav tarzı · Young ve Hsieh tartışması
EN: Young (1995) and Hsieh (2002) reached different conclusions about productivity growth in East Asian economies such as Singapore and Taiwan. According to the slides, what explains the disagreement?
TR: Young ve Hsieh Doğu Asya'da (Singapur, Tayvan) verimlilik artışı konusunda farklı sonuçlara vardı. Slaytlara göre farkın nedeni ne?
+ They used different evidence: Young used output and input quantities, while Hsieh used real wages and the costs of using capital
- Young studied manufacturing only, while Hsieh studied agriculture only
- Hsieh showed that industrial policy caused all productivity growth in East Asia
- Young included human capital, while Hsieh ignored education entirely
- They agreed on productivity but disagreed about population growth rates
HINT: Miktarlar mı, fiyatlar mı?
EX: **Doğru cevap: farklı kanıt: Young çıktı ve girdi miktarları, Hsieh reel ücretler ve sermaye kullanım maliyeti.**
Büyüme slaytı 24: Young ölçülen **girdi birikimini** öne çıkardı (büyümenin çoğu sermaye ve emek birikiminden). Hsieh verimliliği **reel ücretlerden ve sermaye kullanma maliyetinden** çıkardı; Singapur ve Tayvan için daha yüksek tahminler buldu. Anlaşmazlık **muhasebe yöntemleri ve varsayımlarla** ilgili; teknolojinin ya da sanayi politikasının önemsiz olduğunu göstermez.
**Diğer şıklar neden yanlış?**
• manufacturing vs agriculture: sektör farkı yok; yöntem farkı var.
• industrial policy caused all growth: slayt tersine, tartışmanın politikanın etkisini kanıtlamadığını söylüyor.
• human capital: farkın kaynağı miktar ile fiyat verisi.
• population growth: tartışma verimlilik (TFP) tahminleri üzerine.

`);
