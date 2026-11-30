CONTENT.push(String.raw`
=== UNIT u6 | Böl. 26, 27 | Yoksulluk, Eşitsizlik ve İnsani Gelişme | Yoksulluk ölçümü (mutlak, göreli, FGT), çok boyutlu yoksulluk, HDI ve IHDI, Lorenz ve Gini, Türkiye verileri, sosyal politika

--- LESSON u6a | Y | Yoksulluk ve parasal ölçüm
FX: Yoksulluk / eşitsizlik / insani gelişme :: yetersiz kaynak / kaynak, fırsat ve sonuç farkı / sağlık, öğrenme, dolu yaşam yapabilirlikleri
FX: Mutlak sınır :: satın alma gücü sabit (Dünya Bankası 8.30 dolar, 2021 PPP, üst-orta gelir)
FX: Göreli sınır :: medyan gelirin yüzdesi (TÜİK %50: ₺120.575; %60: ₺144.690)
FX: $P_\alpha = \frac1N\sum_{y<z}\left(\frac{z-y}{z}\right)^\alpha$ :: FGT: α = 0 sayım, 1 açık (derinlik), 2 şiddet
FX: Townsend (1979) :: göreli yoksulluk: toplumda olağan olan diyet, olanak ve etkinliklerden yoksunluk

## CARD Üç kavram ve yaşanan yoksulluk
| Kavram | Neyi anlatır? |
| Yoksulluk | yetersiz kaynak ya da karşılanmamış temel ihtiyaç |
| Eşitsizlik | kaynak, fırsat ya da sonuçlardaki farklar |
| İnsani gelişme | sağlık, öğrenme ve dolu bir yaşam için yapabilirlikler |
Kamu hizmetleri, haklar ve hane koşulları kaynakların fırsata dönüşmesini biçimlendirir: yükselen ulusal gelir bazı grupları geride bırakabilir.
• **Yaşanan deneyim olarak yoksulluk**: güvenliği, onuru ve gündelik seçimleri sınırlar. Güvenilmez su; hastalık, kaçırılan okul ve ücretli işe daha az zaman demek; su taşımak ve akraba bakımı ücretsiz işi artırır. İnsanların kendi anlatımları gelir göstergelerinin kaçırdığı utanç, dışlanma ve güçsüzlüğü gösterir.
• **Düşüncenin evrimi** (Böl. 26): Charles Booth'un Londra yoksulluk haritası (1889) ve Benjamin Rowntree'nin York çalışması: gıda, yakıt ve giyim için gereken asgari haftalık para; parasal yaklaşımın kurucu babalarından. Sonra ==mutlak yoksulluktan göreli yoksulluğa== geçiş: **Peter Townsend**: yoksulluk, toplumda "olağan ya da alışılmış diyet, olanak, standart, hizmet ve etkinliklerin yokluğu ya da yetersizliği". Aynı dönemde yapabilirlik yaklaşımı (Sen) gelir dışı boyutları öne çıkardı.
• Box 26.1: SDG 1 "her yerde bütün biçimleriyle yoksulluğu sona erdir"; alt hedef 1.2: 2030'a kadar ulusal tanımlara göre bütün boyutlarıyla yoksul olanların oranını en az yarıya indir. MDG'lere göre üç genişleme: gelirden fazlası, herkes için (erkek, kadın, çocuk), ulusal tanımlara yer.

## CARD Parasal yoksulluğu ölçmek
Parasal yoksulluk geliri ya da tüketimi bir eşikle karşılaştırır. Sınırın nereye çizildiği kimin sayıldığını değiştirir.
| Sınır | Eşik | Altındakiler |
| Mutlak · Dünya Bankası | kişi başı günlük 8.30 dolar, 2021 PPP | %2.5 |
| Göreli · TÜİK medyanın %50'si | yılda ₺120.575 · ayda yaklaşık ₺10.048 | %13.0 |
| Göreli · TÜİK medyanın %60'ı | yılda ₺144.690 · ayda yaklaşık ₺12.058 | %20.6 |
@fig thresholds
TÜİK'in 2025 anketi 2024 gelirini ölçer ve hane büyüklüğü ve yapısına göre düzeltir; Dünya Bankası hane gelirini kişi sayısına böler ve satın alma gücü dolarına çevirir.
• Box 27.2: Yoksul tarım hanelerinde üretilen ve tüketilenin yalnızca bir kısmı paraya dönüşür; bu yüzden ölçüm ==tüketime== dayanır (tüketilen mallar listesi parasal değere çevrilir). Hane birimi karmaşıktır (geniş aile, göçmenli hane); hane ölçüsü hane içi ve cinsiyet eşitsizliğini göstermez ve durağandır.
• Box 26.2: dünyada 2011 PPP ile günlük 1.90 dolar altındaki oran 1990'da %36, 2015'te %10; sayı yaklaşık 2 milyardan 736 milyona. En büyük ilerleme Doğu Asya-Pasifik ve Güney Asya'da (Çin, Hindistan).
• Box 26.3: ==Big Mac Endeksi== (The Economist, 1986): PPP'nin basit versiyonu. İki ülkedeki Big Mac fiyatlarının oranı "Big Mac PPP kuru"dur; gerçek kurdan düşükse ilk para birimi PPP kuramına göre **düşük değerli**.

## CARD Yaygınlık ve derinlik: FGT ölçüleri
Eşit yoksulluk oranları çok farklı sıkıntıları gizleyebilir.
@fig depth
| Ölçü (Box 26.4) | α | Ne söyler? |
| Sayım oranı (headcount) | 0 | sınırın altındakilerin oranı |
| Yoksulluk açığı (poverty gap) | 1 | açıkların derinliği: ortalama açık / sınır |
| Yoksulluk şiddeti (squared gap) | 2 | en derin açıklara daha çok ağırlık |
$$P_\alpha = \frac{1}{N}\sum_{i:\,y_i<z}\left(\frac{z - y_i}{z}\right)^\alpha$$
N nüfus, z yoksulluk sınırı, toplam yalnızca yoksullar üzerinden (sınırın üstündekilerin açığı 0). Kitap (Şekil 26.2): I. ve II. ülkede nüfusun %50'si sınırın altında; açık ölçüsü farkı gösterir. Sınırın altında kalsalar bile çok yoksulların koşullarını iyileştirmek açığı ve şiddeti düşürür, sayımı değiştirmez.

## GEN fgt
## GEN relLine

## Q
SRC: Yoksulluk slayt 3 · Türkiye sınırları
EN: In Türkiye's 2024 income data, an adult has a disposable income of about 11,000 lira a month. The 50% relative line is about 10,048 lira and the 60% line about 12,058 lira a month. Which statement is correct?
TR: Ayda ₺11.000 gelirli yetişkin için hangisi doğru?
+ The adult is above the 50% line and below the 60% line, so she counts as poor only under the 60% threshold
- The adult is poor under both relative thresholds
- The adult is poor under the World Bank's absolute line but not the relative lines
- The adult is not poor under any threshold
- The adult is poor under the 50% line but not under the 60% line
HINT: 10.048 < 11.000 < 12.058.
EX: **Doğru cevap: %50 sınırının üstünde, %60 sınırının altında.**
Sınırın nereye çizildiği kimin sayıldığını değiştirir: %50'de oran %13.0, %60'ta %20.6.
**Diğer şıklar neden yanlış?**
• both: %50 sınırının üstünde.
• World Bank line: 8.30 dolarlık mutlak sınırın altında kalan oran yalnızca %2.5; bu gelir onun çok üstünde.
• none: %60 sınırının altında.
• reversed: 11,000 > 10,048 (%50 sınırının üstünde) ve < 12,058 (%60 sınırının altında); tersi.

## Q
SRC: Yoksulluk slayt 4 · FGT
EN: Two groups each have 3 of 6 people below the poverty line, but the shortfalls are much larger in the second group. Which measure differs between the groups?
TR: İki grupta 6 kişiden 3'ü yoksul ama açıklar farklı. Hangi ölçü farklıdır?
+ The poverty gap (and severity), but not the headcount
- The headcount, but not the poverty gap
- Neither measure
- Only the Gini coefficient
- The headcount and the poverty gap differ by the same amount
HINT: Yaygınlık aynı, derinlik farklı.
EX: **Doğru cevap: açık ve şiddet farklı, sayım aynı.**
Sayım oranı ikisinde de %50; açık derinliği, şiddet en derin açıklara ağırlık verir.
**Diğer şıklar neden yanlış?**
• headcount differs: ikisinde de 3/6.
• neither: açıklar farklı olduğu için açık ölçüsü farklı.
• only Gini: Gini tüm dağılımı özetler; soru yoksulluk ölçüsü.
• headcount: sayım iki grupta da aynı (3/6); fark yalnızca açıkta ve şiddette.

## Q
SRC: Kitap Box 26.4 · FGT
EN: In the Foster–Greer–Thorbecke class of poverty measures, setting α = 2 gives:
TR: FGT'de α = 2 neyi verir?
+ the squared poverty gap (poverty severity) index, which gives greater weight to larger shortfalls
- the headcount index
- the poverty gap ratio
- the Gini coefficient
- the share of people above the poverty line
HINT: Kare alınır.
EX: **Doğru cevap: şiddet (karesi alınmış açık).**
**Diğer şıklar neden yanlış?**
• headcount: α = 0.
• poverty gap: α = 1.
• Gini: FGT ailesinden değil.
• above the line: FGT yoksulları ölçer; α = 0 sayım, 1 açık, 2 şiddet.

## Q
SRC: Kitap Böl. 26 · Göreli yoksulluk
EN: Peter Townsend's influential definition shifted poverty thinking from absolute to relative poverty. He defined poverty as:
TR: Townsend yoksulluğu nasıl tanımladı?
+ the absence or inadequacy of the diets, amenities, standards, services and activities that are common or customary in society
- the inability to afford food, fuel and clothing for a healthy life
- living on less than 1.90 dollars a day
- the deprivation of basic capabilities rather than lowness of income
- having an income below the average income of the richest fifth
HINT: Toplumda olağan olan.
EX: **Doğru cevap: toplumda olağan olandan yoksunluk.**
Yoksulluk asgari yaşam standardını değil, başkaları gibi yaşayabilmeyi anlatır hâle geldi.
**Diğer şıklar neden yanlış?**
• food, fuel, clothing: Rowntree'nin asgari haftalık tutarı (mutlak yaklaşım).
• 1.90 dollars: Dünya Bankası mutlak sınırı.
• capabilities: Sen.
• richest fifth: uydurma ölçüt; Townsend toplumda olağan olan yaşamdan yoksunluğu tanımlar.

## Q
SRC: Kitap Box 26.3 · Big Mac
EN: According to the Big Mac Index logic, if the Big Mac PPP exchange rate between two currencies is lower than the actual exchange rate, then the first currency is:
TR: Big Mac PPP kuru gerçek kurdan düşükse ilk para birimi nasıldır?
+ undervalued according to PPP theory
- overvalued according to PPP theory
- correctly valued
- impossible to judge without GDP data
- pegged to the US dollar
HINT: Box 26.3.
EX: **Doğru cevap: düşük değerli.**
Big Mac PPP kuru: bir ülkedeki fiyat ÷ öteki ülkedeki fiyat (kendi para birimlerinde). Gerçek kurdan düşükse ilk para birimi düşük, yüksekse aşırı değerli.
**Diğer şıklar neden yanlış?**
• overvalued: PPP kuru gerçek kurdan yüksek olsaydı.
• correctly valued: eşit olsaydı.
• GDP data: endeks yalnızca fiyatlar ve kurla çalışır.
• pegged: kur rejimi ayrı konu; Big Mac mantığı PPP kurunu gerçek kurla karşılaştırır.

## Q
SRC: Kitap Box 27.2 · Tüketim
EN: Why is poverty in poor agricultural households usually measured by consumption rather than income?
TR: Yoksul tarım hanelerinde yoksulluk neden tüketimle ölçülür?
+ Because only part of what they produce and consume is monetized, so consumed goods are listed and converted into monetary value
- Because consumption is always higher than income
- Because income data are illegal to collect
- Because consumption measures inequality within households
- Because consumption data come from tax records
HINT: Paraya dönüşmeyen üretim.
EX: **Doğru cevap: üretimin ancak bir kısmı paraya dönüşür.**
Günlük 1.90 dolar aslında gelir değil, asgari yaşam düzeyini temsil eden bir mal sepeti.
**Diğer şıklar neden yanlış?**
• always higher: neden bu değil.
• illegal: ilgisiz.
• within households: hane ölçüsü tam da hane içi eşitsizliği göstermez.
• tax records: tüketim hane anketiyle toplanır; yoksul çiftçilerin vergi kaydı genelde yok.

## Q
SRC: Sınav tarzı · Mutlak ve göreli yoksulluk sınırı
EN: Every household's income rises by 20% and the distribution is unchanged. How do poverty rates measured with an absolute line and with a relative line set at 60% of median income change?
TR: Her hanenin geliri %20 artıyor, dağılım değişmiyor. Mutlak sınırla ve medyan gelirin %60'ı olan göreli sınırla ölçülen yoksulluk oranı nasıl değişir?
+ Absolute poverty falls, while relative poverty is unchanged because the line rises with the median
- Both fall by the same amount because everyone is richer
- Absolute poverty is unchanged, while relative poverty falls
- Both are unchanged because the Gini coefficient is unchanged
- Relative poverty rises because the median increases faster than low incomes
HINT: Göreli sınır medyanla birlikte hareket eder.
EX: **Doğru cevap: mutlak yoksulluk düşer; göreli yoksulluk değişmez.**
Böl. 26: mutlak sınır asgari bir yaşam standardını temsil eder (Rowntree'nin yöntemi); göreli sınır toplumun genel yaşam koşullarına bağlıdır (Townsend). Herkesin geliri aynı oranda artınca bazı haneler sabit mutlak sınırın üstüne çıkar; medyan da %20 arttığı için göreli sınır da %20 yükselir ve sınırın altındakilerin payı aynı kalır.
**Diğer şıklar neden yanlış?**
• both fall: göreli sınır gelirle birlikte yükseliyor.
• absolute unchanged: sabit sınırın üstüne çıkan haneler var.
• both unchanged because Gini: Gini göreli ölçüleri açıklar ama mutlak yoksulluk gelir düzeyine bağlı.
• relative rises: dağılım değişmedi; düşük gelirler de %20 arttı.

## Q
SRC: Sınav tarzı · Townsend'in göreli yoksunluğu
EN: In a rich country, a family can afford enough food and shelter to survive, but its children cannot join school trips, have friends over or take part in activities that most classmates take for granted. Which approach to poverty best captures this situation?
TR: Zengin bir ülkede aile hayatta kalacak kadar yiyecek ve barınağa sahip ama çocuklar okul gezilerine katılamıyor, arkadaş çağıramıyor, sınıf arkadaşlarının olağan saydığı etkinliklere katılamıyor. Hangi yaklaşım?
+ Townsend's relative poverty: lacking the resources to take part in the customary activities of one's society
- Rowntree's absolute poverty: lacking a minimum weekly budget for necessities
- Extreme poverty measured with the international line in purchasing-power parity
- The poverty gap: the average distance of the poor below the line
- Booth's poverty mapping of urban districts
HINT: Toplumda olağan olan yaşam biçiminden dışlanma.
EX: **Doğru cevap: Townsend'in göreli yoksulluğu.**
Townsend (1979): insanlar, toplumlarında olağan ya da en azından yaygın olarak teşvik edilen diyet, olanak ve etkinliklere katılmaya yetecek kaynaktan yoksunsa yoksuldur. Herkes hayatta kalma ihtiyaçlarını karşılasa bile bazıları toplumun olağan yaşamından dışlanabilir; göreli sınır bu yüzden Avrupa'da yaygınlaştı.
**Diğer şıklar neden yanlış?**
• Rowntree: aile asgari gereksinimleri karşılıyor; mutlak ölçüyle yoksul değil.
• extreme poverty: uluslararası sınırın çok üstünde.
• poverty gap: yoksulluğun derinliği; kimin yoksul olduğunu tanımlamaz.
• Booth: yaşam koşullarını haritalayan erken çalışma; bir yoksulluk tanımı değil.

--- LESSON u6b | Ç | Çok boyutlu yoksulluk ve insani gelişme
FX: MPI = H × A :: yoksul payı × ortalama yoksunluk yoğunluğu; ağırlıklı yoksunlukların ≥ 1/3'ü → yoksul
FX: Türkiye MPI 2014 → 2022 :: H %43.2 → %29.1; A %50.4 → %45.4
FX: Türkiye HDI 0.853, IHDI 0.708 (2023) :: %17 kayıp; 51./193, IHDI 60./169; ortak 169'da 46. → 60.
FX: Gelir taraması ağır yoksun çocukların yaklaşık dörtte birini kaçırır :: 13 iki ölçüt, 19 yalnız gelir, 4 yalnız yoksunluk, 64 hiçbiri

## CARD Çok boyutlu yoksulluk
Bir ==Çok Boyutlu Yoksulluk Endeksi (MPI)== yoksul sayılanların payını onların yaşadığı yoksunluğun yoğunluğuyla birleştirir (Alkire–Foster).
@fig mpi
• 2014'ten 2022'ye ulusal çok boyutlu yoksulluk oranı **%43.2'den %29.1'e** düştü; yoksul sayılanların ortalama ağırlıklı yoksunluk puanı **%50.4'ten %45.4'e** indi. Bölgeler arası fark büyük: Ankara %11.4, Şanlıurfa–Diyarbakır %68.3.
• Yazarlar (Acet Dönmez ve Eriş Dereli 2024) TÜİK hane anketinden eğitim, sağlık, konut, maddi yoksunluk ve toplumsal dışlanma verisini kullanır; hane ağırlıklı yoksunlukların **en az üçte birini** yaşıyorsa yoksul sayılır.
• Box 26.5: Sen'in yapabilirlik yaklaşımı yoksulluğu "yalnızca düşük gelir değil, temel yapabilirliklerden yoksunluk" olarak görür (Development as Freedom, 1999). Sen evrensel bir yapabilirlik listesine karşıdır; Nussbaum daha kuralcı, liste öneren bir yaklaşım savunur.
• Box 26.6: çocuklar yetişkinlerden daha yüksek yoksulluk riski taşır; UNICEF'in **MODA** (Multiple Overlapping Deprivation Analysis) yöntemi 1989 BM Çocuk Hakları Sözleşmesi'ne dayanır ve yaş gruplarına göre farklı göstergeler kullanır.

## CARD Ulusal gelirin ötesinde insani gelişme
==HDI== yaşam beklentisi, okullaşma ve kişi başı geliri birleştirir; ==IHDI== insanların bu başarıları ne kadar eşitsiz paylaştığını hesaba katar.
• Türkiye 2023: HDI **0.853**, IHDI **0.708**: eşitsizlik düzeltmesinden sonra **%17 daha düşük**. En büyük düzeltme **gelirde**.
• HDI'de 193 ülke ve bölge arasında **51.**, IHDI'de 169 arasında **60.** İki endeksi de olan aynı 169 ülkede 46.'dan 60.'ya: **14 basamak düşüş** (UNDP İnsani Gelişme Raporu 2025, 2023 verisi).
• Onur, siyasal özgürlük ve hizmet kalitesi ek kanıt ister.
@fig ihdi

## CARD Farklı ölçüler farklı insanları bulur
@fig overlap
• Türkiye'de 18 yaş altı çocuklar, 100 çocukta: yaklaşık 13'ü iki koşulu birden yaşıyor; 4'ü hane geliri göreli yoksulluk sınırında ya da üstünde olduğu hâlde ağır yoksunluk yaşıyor. Gelir taraması tek başına ağır yoksun çocukların yaklaşık **dörtte birini** kaçırır.
• Gelir sınırı: ulusal medyan harcanabilir gelirin %60'ı (hane büyüklüğü ve yapısına göre düzeltilmiş). ==Ağır maddi ve sosyal yoksunluk==: 13 kalemin en az 7'sini karşılayamamak; çocuklar için bunların en az üçü haneyle ilgili olmalı (Eurostat EU-SILC).
• Kitabın Vietnam örneği (Şekil 26.4) de parasal ve çok boyutlu ölçülerin farklı grupları yoksul saydığını gösterir.
• Box 26.7: ==Katılımcı yoksulluk değerlendirmeleri== (Dünya Bankası, 1990'ların başı) ve ==Katılımcı Kırsal Değerlendirme== (1980'ler): yoksulların sesini ve deneyimini merkeze koyar. Ruanda: büyüme ve yoksulluk azalmasına rağmen insanlar hayatlarının iyileşmediğini anlatıyor (Dawson 2015).
• Box 26.8: Bhutan'ın ==Gayri Safi Milli Mutluluk== endeksi (1970'lerde kral önerdi; 2015 endeksi 9 alan) ve Dünya Mutluluk Raporu (ilk 2012; 2019'da Finlandiya, Danimarka, Norveç en üstte).
• Kitabın özeti: yoksulluk "bakanın gözündedir": farklı yaklaşımlar farklı büyüklükler ve farklı yoksul gruplar bulur; tamamlayıcı ölçüm şart.

## GEN mpi
## GEN overlap

## Q
SRC: Yoksulluk slayt 5 · MPI Türkiye
EN: According to the study cited in the lecture, how did multidimensional poverty in Türkiye change between 2014 and 2022?
TR: Türkiye'de çok boyutlu yoksulluk 2014–2022'de nasıl değişti?
+ The share classified as poor fell from 43.2% to 29.1%, and the average deprivation score among the poor fell from 50.4% to 45.4%
- The share classified as poor rose from 29.1% to 43.2%
- The share fell from 50.4% to 45.4%, and intensity fell from 43.2% to 29.1%
- It remained unchanged at about 29%
- The share classified as poor fell from 43.2% to 29.1%, but the average deprivation score rose
HINT: H ve A.
EX: **Doğru cevap: H %43.2 → %29.1, A %50.4 → %45.4.**
Bölgesel fark büyük: Ankara %11.4, Şanlıurfa–Diyarbakır %68.3.
**Diğer şıklar neden yanlış?**
• rose: yön ters.
• swapped: oran ve yoğunluk sayıları yer değiştirmiş.
• unchanged: 2022 değeri %29.1, ama 2014'ten düştü.
• intensity rose: yoğunluk da düştü (50.4'ten 45.4'e).

## Q
SRC: Yoksulluk slayt 5 · MPI tanımı
EN: A Multidimensional Poverty Index (MPI) combines:
TR: MPI neyi birleştirir?
+ the share of people classified as poor with how much deprivation they experience
- life expectancy, schooling and income per person
- the poverty headcount with the Gini coefficient
- female and male HDI scores
- the share of income received by the poorest fifth
HINT: H × A.
EX: **Doğru cevap: yoksul payı × yoksunluk yoğunluğu.**
Türkiye çalışmasında hane ağırlıklı yoksunlukların en az üçte birini yaşıyorsa yoksul.
**Diğer şıklar neden yanlış?**
• life expectancy etc.: HDI.
• headcount + Gini: böyle bir endeks yok.
• female and male HDI: GDI.
• income share: gelir dağılımı ölçüsü; MPI yaygınlık ile yoğunluğu birleştirir.

## Q
SRC: Yoksulluk slayt 6 · HDI ve IHDI
EN: Türkiye's HDI in 2023 was 0.853 and its IHDI 0.708. Which dimension showed the largest inequality adjustment?
TR: En büyük eşitsizlik düzeltmesi hangi boyutta?
+ Income
- Life expectancy
- Schooling
- All three dimensions were adjusted equally
- None, because Türkiye's IHDI equals its HDI
HINT: Slaytta "Income shows the largest adjustment."
EX: **Doğru cevap: gelir.**
Toplam kayıp %17; Türkiye ortak 169 ülkede 46.'dan 60.'ya düşüyor.
**Diğer şıklar neden yanlış?**
• life expectancy, schooling: düzeltilir ama en büyüğü gelir.
• equally: boyutların kayıpları farklı.
• none: IHDI 0.708 < HDI 0.853; eşitsizlik kaybı var.

## Q
SRC: Yoksulluk slayt 7 · Çocuk yoksunluğu
EN: Per 100 children in Türkiye: 13 meet both the income and severe deprivation criteria, 19 the income criterion only, 4 the deprivation criterion only and 64 neither. What does this show?
TR: Bu tablo neyi gösterir?
+ An income screen alone misses about one in four severely deprived children
- Income poverty and deprivation identify exactly the same children
- Most severely deprived children live above the income threshold
- 32 children are severely deprived
- Income poverty is unrelated to child deprivation
HINT: 4 / (13 + 4).
EX: **Doğru cevap: gelir taraması ağır yoksunların yaklaşık dörtte birini kaçırır.**
**Adım adım:** ağır yoksun 13 + 4 = 17; bunların 4'ü gelir sınırının üstünde: 4/17 ≈ %24.
**Diğer şıklar neden yanlış?**
• same children: 19 + 4 çocuk yalnızca bir ölçütte.
• most above: 17'nin 13'ü sınırın altında.
• 32: 13 + 19, gelir sınırının altındakiler.
• unrelated: 13 çocuk iki ölçüte de giriyor; ilişki var ama örtüşme tam değil.

## Q
SRC: Kitap Box 26.7 · Katılımcı yaklaşımlar
EN: Participatory Poverty Assessments and Participatory Rural Appraisal aim to:
TR: Katılımcı yoksulluk değerlendirmeleri neyi amaçlar?
+ place the voices and experiences of people living in poverty at the centre of poverty assessment
- replace household surveys with satellite data
- measure GDP per person more accurately
- assign a single universal list of capabilities
- rank countries by GDP growth
HINT: Ruanda örneği.
EX: **Doğru cevap: yoksulların sesini ve deneyimini merkeze koymak.**
Ruanda'da büyüme ve ölçülen yoksulluk azalmasına rağmen insanlar yaşamlarının iyileşmediğini anlatıyor: nesnel ölçü ile yaşanan deneyim arasında uyumsuzluk.
**Diğer şıklar neden yanlış?**
• satellite data: ilgisiz.
• GDP: parasal ölçü.
• universal list: Nussbaum'un yaklaşımı; Sen buna karşı.
• GDP growth: katılımcı yaklaşımlar yoksulların sesini merkeze koyar; büyüme sıralaması yapmaz.

## Q
SRC: Kitap Box 26.8 · Mutluluk
EN: Which country has measured national development using a "Gross National Happiness" index instead of conventional economic measures?
TR: "Gayri Safi Milli Mutluluk" endeksini hangi ülke kullanır?
+ Bhutan
- Finland
- Denmark
- Rwanda
- Norway
HINT: 1970'lerde kral önerdi.
EX: **Doğru cevap: Bhutan.**
2015 endeksi psikolojik iyi oluş, kültürel çeşitlilik ve topluluk canlılığı dahil dokuz alan içerir.
**Diğer şıklar neden yanlış?**
• Finland, Denmark: Dünya Mutluluk Raporu 2019'da en üst sıralarda, ama GNH endeksini geliştiren ülke değil.
• Rwanda: katılımcı değerlendirme örneği (Box 26.7).
• Norway: HDI'de birinci; Gayri Safi Milli Mutluluk Butan'ın.

## Q
SRC: Sınav tarzı · Çok boyutlu yoksulluk
EN: A rural household's income is above the national poverty line, but its children do not attend school, the family cooks with dung and it has no safe drinking water. What does this case show about poverty measurement?
TR: Kırsal hanenin geliri ulusal yoksulluk sınırının üstünde ama çocuklar okula gitmiyor, aile tezekle pişiriyor, güvenli içme suyu yok. Bu yoksulluk ölçümü hakkında ne gösterir?
+ A multidimensional measure can identify deprivations in education and living standards that an income line misses
- The household is not poor, because income is the only valid poverty measure
- The income line must be wrong because it should be relative to the median
- The Gini coefficient will show the household's deprivations
- The household is poor only if its consumption falls below the absolute line
HINT: MPI: sağlık, eğitim, yaşam standardı.
EX: **Doğru cevap: çok boyutlu ölçü gelir sınırının kaçırdığı eğitim ve yaşam standardı yoksunluklarını yakalar.**
Böl. 27: çok boyutlu yoksulluk endeksi (MPI) yoksunlukları sağlık, eğitim ve yaşam standardı boyutlarında ölçer (okula devam, pişirme yakıtı, içme suyu gibi). Gelir yeterli görünse de hane birçok alanda yoksun olabilir; parasal ve çok boyutlu ölçüler farklı insanları yoksul sayabilir.
**Diğer şıklar neden yanlış?**
• income only: Böl. 26–27'nin ana mesajı tersini söylüyor.
• should be relative: sorun mutlak ya da göreli olması değil; gelirin bu yoksunlukları göstermemesi.
• Gini: eşitsizlik ölçüsü; bir hanenin yoksunluklarını göstermez.
• consumption below the line: tüketim de parasal ölçü; aynı eksiklik.

--- LESSON u6c | G | Eşitsizlik: Lorenz, Gini ve Türkiye
FX: Gelir akım, servet stok :: eşitsizlik eğitim, sağlık, istihdam, etki ve hane içinde de
FX: Sonuç eşitsizliği ve fırsat eşitsizliği :: Gini, dilimler ve yoksulluk oranı "sonuç" ölçüleri
FX: Türkiye Gini (TÜİK) :: 2006 0.428 · 2014 0.391 · 2023 0.420 · 2025 0.410
FX: En alt %60'ın payı :: Türkiye %29.8 (2006) → %31.4 (2025); OECD: Danimarka ≈ %41, Türkiye %30, Brezilya %28
FX: Türkiye en üst/en alt beşte bir :: 2025: 48.0/6.4 = 7.5 kat

## CARD Eşitsizliğin biçimleri
• ==Gelir bir akım==, ==servet bir stok==. Eşitsizlik eğitim, sağlık, istihdam ve etkiyle de ilgili; hane içi farklar dahil. Cinsiyet, etnik köken, kast, engellilik ve yer fırsatlara erişimi etkiler; ücretsiz bakım ücretli iş ya da eğitim zamanını kısıtlar. Gözlenen fark bir farkı gösterir; nedenlerini açıklamak ek kanıt ister.
• Kitap (Böl. 27): eşitsizlik iki ana biçimde tanımlanır: ==sonuç eşitsizliği== (refahın nüfusa dağılımı: gelir, varlık, toprak, sağlık, eğitim) ve ==fırsat eşitsizliği==. 100 kişilik bir nüfusta herkes gelirin %1'ini alıyorsa tam eşitlik; tek kişi bütün geliri alıyorsa tam eşitsizlik.
• **Neden önemli?** ==İçsel (intrinsic)== nedenler: eşitsizlik kendi başına adaletsiz (eşit fırsat konusunda daha çok, eşit sonuç konusunda daha az uzlaşı). ==Araçsal (instrumental)== nedenler: olumsuz ekonomik ya da siyasal etkiler. Cinsiyet eşitsizliği toplumlar arasında en yaygın eşitsizlik biçimi.
• Box 27.1: COVID-19 kırılgan grupları orantısız vurdu; G20 mali ve parasal destek paketi ortalama GDP'nin %25'i (Kanada yaklaşık %50), Sahra altı Afrika'da yalnızca %3.5.

## CARD Lorenz eğrisi ve Gini
==Lorenz eğrisi==: insanlar en yoksuldan en zengine sıralanınca birikimli gelir payları. Eşitlik doğrusu eşit nüfus paylarına eşit gelir payı demek. ==Gini== göreli eşitsizlik arttıkça yükselir; 0 eşitlik; yayınlar 0–1 ya da 0–100 ölçeği kullanır. Karşılaştırmalar tutarlı tanım ve tarih ister; Gini tek başına nedenleri ya da dezavantajlı grupları göstermez.
• Kitap: küresel gelir eşitsizliği yaklaşık 0.65; Brezilya ve Güney Afrika gibi yüksek eşitsizlikli ülkeler 0.60 civarı; birçok Avrupa ülkesi vergiden sonra net gelirde 0.30 ya da altı.
@fig lorenzTR
| TÜİK anket yılı | 2006 | 2014 | 2023 | 2025 |
| Türkiye Gini | 0.428 | 0.391 | 0.420 | 0.410 |
Türkiye'nin gelir dağılımı 2025'te 2006'ya göre **biraz daha eşit**. En düşük gelirli %60 toplam gelirin 2006'da **%29.8**'ini, 2025'te **%31.4**'ünü aldı. OECD karşılaştırmasında aynı grup Danimarka'da yaklaşık %41, Türkiye'de %30, Brezilya'da %28.

## CARD Gelir payları
Her beşte bir aynı sayıda insan içerir; payları toplam kaynağın yoksul ve zengin gruplara nasıl dağıldığını gösterir.
@fig quintAB
@fig quintTR
| Türkiye (TÜİK) | En alt | 2. | Orta | 4. | En üst | Üst/alt |
| 2006 (2005 geliri) | 5.1 | 9.9 | 14.8 | 21.9 | 48.4 | 9.5 |
| 2014 (2013 geliri) | 6.2 | 10.9 | 15.3 | 21.7 | 45.9 | 7.4 |
| 2023 (2022 geliri) | 6.1 | 10.2 | 14.3 | 20.6 | 48.7 | 8.0 |
| 2025 (2024 geliri) | 6.4 | 10.4 | 14.6 | 20.7 | 48.0 | 7.5 |
Türkiye'de en yüksek gelirli beşte bir harcanabilir gelirin **yarısına yakınını** alıyor. En üst dilimin payı 2014 anketinde %45.9'a düştü, 2023'te %48.7'ye çıktı; 2025'te en alttakinin **7.5 katı**. Yoğunlaşmış kaynaklar eğitim, sağlık, güvenlik ve siyasal etkiye eşitsiz erişimi pekiştirir.

## CARD Türkiye uluslararası karşılaştırmada
@fig giniG20
• OECD verisinde (2022 geliri) Türkiye **0.427** ile OECD örnekleminde **üçüncü**, G20 örnekleminde **ikinci** en yüksek; OECD medyanı 0.312.
• Dünya Bankası, 2022 gelir Ginisi: Almanya 0.337, Meksika 0.435, **Türkiye 0.445**, Brezilya 0.519. Tüketim Ginisi: Çin 0.360, Hindistan 0.255, Endonezya 0.355, Güney Afrika 0.541. OECD ve Dünya Bankası tanımları farklı.
@fig transfers
• Eurostat (0–100): Türkiye'nin Ginisi 2025'te **43.9**'a düştü ama örneklemin **en yükseği** (2025 verisi olan 31 ülke arasında da). AB-27 29.2; fark 2024'te 15.4, 2025'te 14.7 puan.
• Emekli maaşı dışındaki transferleri katmak Türkiye'de Giniyi yalnızca **1.1 puan**, AB-27'de **4.9 puan** düşürüyor.
• Tanım farkı: TÜİK **sahibinin oturduğu konutun tahmini kirasını** gelire katar, Eurostat katmaz (TÜİK 0.410 = 41.0).
• Box 27.3: Dünya Değerler Araştırması: çok eşitsiz Brezilya'da insanların büyük kısmı eşitsizliğin azaltılmasını istiyor (%26'sı 1 puan verdi); Güney Afrika'da destek daha düşük; görece eşit İsveç'te desteğin ABD'den yüksek olması dikkat çekici.

## GEN quint

## Q
SRC: Yoksulluk slayt 11 · Türkiye Gini
EN: According to TÜİK surveys, how did Türkiye's Gini coefficient evolve?
TR: TÜİK verisine göre Türkiye'nin Ginisi nasıl değişti?
+ 0.428 in 2006, 0.391 in 2014, 0.420 in 2023 and 0.410 in 2025
- 0.391 in 2006, 0.428 in 2014, 0.410 in 2023 and 0.420 in 2025
- It rose steadily from 0.391 to 0.445
- It fell steadily from 0.445 to 0.391
- 0.410 in 2006, 0.420 in 2014, 0.391 in 2023 and 0.428 in 2025
HINT: En düşük 2014.
EX: **Doğru cevap: 0.428 → 0.391 → 0.420 → 0.410.**
Dağılım 2025'te 2006'ya göre biraz daha eşit.
**Diğer şıklar neden yanlış?**
• swapped: yıllar karıştırılmış.
• steady rise / fall: seri dalgalı; 0.445 Dünya Bankası'nın 2022 tahmini, TÜİK serisi değil.
• reversed: sıralama tamamen ters çevrilmiş.

## Q
SRC: Yoksulluk slayt 11 · En alt %60
EN: In the TÜİK surveys, the share of total income received by the lowest-income 60% of the population was:
TR: En düşük gelirli %60'ın payı neydi?
+ 29.8% in 2006 and 31.4% in 2025
- 31.4% in 2006 and 29.8% in 2025
- 41% in both years
- 48.0% in 2025
- 6.4% in 2006 and 7.5% in 2025
HINT: Biraz arttı.
EX: **Doğru cevap: %29.8 → %31.4.**
OECD karşılaştırmasında aynı grup: Danimarka ≈ %41, Türkiye %30, Brezilya %28.
**Diğer şıklar neden yanlış?**
• reversed: yön ters.
• 41%: Danimarka.
• 48.0%: en üst beşte birin 2025 payı.
• 6.4 and 7.5: en alt beşte birin payı ve üst/alt oranıyla karıştırılmış.

## Q
SRC: Yoksulluk slayt 13 · Gelir payları
EN: In Türkiye's 2025 survey (2024 income), the highest-income fifth received 48.0% of disposable income and the lowest fifth 6.4%. How many times the bottom share is the top share?
TR: En üst pay en alttakinin kaç katı?
+ 7.5 times
- 8.0 times
- 41.6 times
- 9.5 times
- 6.4 times
HINT: 48.0 / 6.4.
EX: **Doğru cevap: 7.5 kat.**
**Diğer şıklar neden yanlış?**
• 8.0: 2023 (ve OECD 2022) oranı.
• 41.6: fark (48.0 − 6.4) kat sanılmış.
• 9.5: 2006 oranı.
• 6.4: alt beşte birin payı oran sanılmış; 48.0 / 6.4 = 7.5.

## Q
SRC: Yoksulluk slayt 12 · OECD ve G20
EN: Using OECD data for 2022 income, Türkiye's Gini of 0.427 ranked:
TR: OECD verisinde Türkiye'nin sırası neydi?
+ third-highest in the OECD sample and second-highest in the G20 sample
- lowest in the OECD sample
- highest in both samples
- close to the OECD median of 0.312
- lowest in the G20 sample
HINT: G20'de yalnızca Brezilya daha yüksek.
EX: **Doğru cevap: OECD'de üçüncü, G20'de ikinci en yüksek.**
G20 (OECD verisi): Brezilya 0.451, Türkiye 0.427, Meksika 0.400, ABD 0.396.
**Diğer şıklar neden yanlış?**
• lowest: tersine en yükseklerden.
• highest in both: OECD'de Kosta Rika ve Şili, G20'de Brezilya daha yüksek.
• near median: medyandan çok yüksek.
• lowest: tersine, G20'de ikinci en yüksek.

## Q
SRC: Yoksulluk slayt 14 · Transferler
EN: Including non-pension social transfers lowers the Gini by 1.1 points in Türkiye but by 4.9 points in the EU-27 (Eurostat, 2025). What does this suggest?
TR: Bu fark neyi gösterir?
+ Non-pension transfers redistribute much less in Türkiye than in the EU-27
- Türkiye's market income is more equal than the EU's
- Türkiye has no pension system
- Eurostat and TÜİK use identical income definitions
- Social transfers increase inequality in Türkiye
HINT: Transferlerin yeniden dağıtım etkisi.
EX: **Doğru cevap: emekli maaşı dışı transferler Türkiye'de çok daha az yeniden dağıtıyor.**
Transfersiz Gini: Türkiye 52.3, AB 47.8; emekli maaşı dahil 45.0 ve 34.1; bütün transferlerle 43.9 ve 29.2.
**Diğer şıklar neden yanlış?**
• market income more equal: transfersiz Gini Türkiye'de daha yüksek (52.3).
• no pensions: emekli maaşı Giniyi 52.3'ten 45.0'a düşürüyor.
• identical: TÜİK sahibinin oturduğu konutun tahmini kirasını katar, Eurostat katmaz.
• increase: Gini 1.1 puan düşüyor; transferler eşitsizliği azaltıyor ama az.

## Q
SRC: Yoksulluk slayt 14 · Tanım farkı
EN: One difference between TÜİK and Eurostat income definitions highlighted in the lecture is that:
TR: TÜİK ile Eurostat arasındaki tanım farkı nedir?
+ TÜİK includes the estimated rent of owner-occupied housing, which Eurostat excludes
- Eurostat includes the estimated rent of owner-occupied housing, which TÜİK excludes
- TÜİK measures consumption, Eurostat measures wealth
- Eurostat does not adjust for household size
- TÜİK excludes all social transfers from income
HINT: Hocanın kırmızıyla vurguladığı not.
EX: **Doğru cevap: TÜİK konut sahibinin tahmini kirasını katar.**
Bu yüzden TÜİK'in 0.410'u (41.0) Eurostat'ın 43.9'undan farklı.
**Diğer şıklar neden yanlış?**
• reversed: yön ters.
• consumption vs wealth: ikisi de harcanabilir gelir.
• household size: ikisi de düzeltir.
• transfers: slaytın vurguladığı fark ev sahibinin konut kirası tahmini.

## Q
SRC: Kitap Böl. 27 · Neden önemli?
EN: Arguments that inequality matters because it can have negative economic or political effects are called:
TR: Eşitsizliğin olumsuz ekonomik ya da siyasal etkileri yüzünden önemli olduğu argümanına ne denir?
+ instrumental reasons
- intrinsic reasons
- inequality of opportunity
- absolute poverty arguments
- relative poverty arguments
HINT: İçsel ve araçsal.
EX: **Doğru cevap: araçsal nedenler.**
İçsel nedenler eşitsizliğin kendi başına adaletsiz olduğunu söyler.
**Diğer şıklar neden yanlış?**
• intrinsic: kendi başına adaletsizlik.
• opportunity: eşitsizliğin bir biçimi, gerekçe türü değil.
• absolute poverty: yoksulluk kavramı.
• relative poverty: bir ölçüm yaklaşımı; eşitsizliğin neden önemli olduğu gerekçesi değil.

## Q
SRC: Sınav tarzı · Kesişen Lorenz eğrileri
EN: The Lorenz curves of two countries cross: country A gives a larger share of income to the poorest fifth, while country B gives a smaller share to the richest fifth. What can be concluded?
TR: İki ülkenin Lorenz eğrileri kesişiyor: A en yoksul beşte bire daha çok pay veriyor, B en zengin beşte bire daha az pay veriyor. Ne sonuç çıkar?
+ Neither distribution is unambiguously more equal; a single index such as the Gini may rank them differently from another measure
- Country A is unambiguously more equal because its poorest fifth receives more
- Country B is unambiguously more equal because its richest fifth receives less
- Both must have the same Gini coefficient because their curves cross
- The country with the higher average income is more equal
HINT: Bir eğri öbürünün hep üstündeyse kesin sıralama vardır.
EX: **Doğru cevap: hiçbiri kesin olarak daha eşit değil.**
Lorenz eğrisi eşitlik çizgisinden ne kadar uzaksa gelir o kadar yoğunlaşmıştır. Bir ülkenin eğrisi öbürününkinin **her yerde** üstündeyse o ülke açıkça daha eşittir. Eğriler kesişince dağılımın bir ucunda biri, öbür ucunda öbürü daha eşittir; Gini gibi tek bir özet ölçü bu farkları tek sayıya indirir ve farklı ölçüler farklı sıralama verebilir. O yüzden gelir paylarına (beşte birlere) ayrı ayrı bakmak gerekir (örnek soru 16).
**Diğer şıklar neden yanlış?**
• A more equal: üst uçta B daha eşit.
• B more equal: alt uçta A daha eşit.
• same Gini: kesişmek Gini'lerin eşit olduğunu göstermez; eşit de olabilir, farklı da.
• higher average income: ortalama gelir dağılım hakkında bilgi vermez.

## Q
SRC: Sınav tarzı · Türkiye gelir dilimleri
EN: According to the poverty and inequality slides, what share of disposable income did Türkiye's highest-income fifth receive in the 2023 survey, and how many times the bottom fifth's income did it receive in 2025?
TR: Slayta göre Türkiye'de en yüksek gelirli beşte bir 2023 anketinde harcanabilir gelirin yüzde kaçını aldı ve 2025'te en alt beşte birin kaç katını aldı?
+ 48.7%, and 7.5 times
- 45.9%, and 7.5 times
- 48.7%, and 4.5 times
- 20%, and 1 time
- 60%, and 10 times
HINT: En düşük 2014'te (45.9).
EX: **Doğru cevap: %48.7 ve 7.5 kat.**
Yoksulluk slaytı: Türkiye'de en yüksek gelirli beşte bir harcanabilir gelirin **yaklaşık yarısını** alır. Payı 2014 anketinde **%45.9**'a düştü, 2023'te **%48.7**'ye yükseldi. 2025'te en alt beşte birin **7.5 katını** aldı. Her beşte bir, hane büyüklüğü ve bileşimine göre düzeltilmiş harcanabilir gelire göre sıralanan nüfusun %20'si.
**Diğer şıklar neden yanlış?**
• 45.9%: 2014'teki en düşük değer.
• 4.5 times: oran yanlış.
• 20%, 1 time: tam eşitlikte her beşte bir %20 alırdı.
• 60%, 10 times: uydurma büyüklükler.

--- LESSON u6d | P | Sosyal politika ve büyüme–yoksulluk–eşitsizlik
FX: Büyüme yoksulluğu en çok kazanç dezavantajlılara ulaştığında azaltır :: yoksulluk düşerken eşitsizlik artabilir
FX: Evrensellik / hedefleme / sosyal sigorta :: erişimin genişliği / uygunluk ölçütü / primle risk paylaşımı
FX: Esping-Andersen :: liberal (hedefli), korporatist (meslekle risk paylaşımı), sosyal demokrat (evrensel)
FX: Bolsa Família, MGNREGA :: idari hedefleme (gelir eşiği) ve kendiliğinden hedefleme (iş şartı)

## CARD Büyüme, yoksulluk ve eşitsizlik; sosyal politikanın rolü
• Yükselen ortalama gelir yaşam standardını iyileştirme fırsatı yaratır. Dağılım farklı grupların ne kadar kazandığını belirler: zengin gruplar çok daha fazla kazanırsa **yoksulluk düşerken eşitsizlik artabilir**. Kamu hizmetleri, çalışma koşulları ve yeniden dağıtım da sonucu etkiler. Bir ülkenin kalkınma sicili ortalama gelir, yoksulluk ve eşitsizlikteki değişimleri birleştirmeli; hangi grupların faydalandığına bakmalı.
• ==Sosyal politika== hayat boyu sıkıntıya karşı korur ve fırsatları destekler: eğitim, sağlık, gelir desteği, emeklilik ve bakım hizmetleri yoksunluğu önler; hastalık, işsizlik ya da başka şoklarla başa çıkmaya yardım eder. Faydalar etkili teslimat ve erişime bağlı: kâğıt üzerinde uygunluk güvenilir destek, iyi hizmet ya da yeterli koruma garantisi değildir.
• ==Yeniden dağıtım== kimin finanse ettiğine ve kimin faydalandığına bağlı. Vergiler nakit destek ve hizmetler için kaynak sağlar; dağılım etkisi hangi hanelerin katkı verdiğine, hangi hizmetlerin finanse edildiğine ve kimin kullanabildiğine bağlı. Daha çok harcama dezavantajlıların faydalandığını tek başına göstermez: yer, kalite, ücret ve uygunluk erişimi belirler. Nakit transfer harcanabilir kaynağı artırır; eğitim ve sağlık zamanla fırsatları genişletir.

## CARD Evrensel sunum ve hedefli destek
| Yaklaşım | Tipik örnek | Erişim sorunu |
| Evrensel sunum | kamu sağlık hizmeti | mesafe, ücret, hizmet kalitesi |
| Hedefli yardım | düşük gelirlilere nakit destek | tespit, damgalanma, dışlanma |
| Sosyal sigorta | emeklilik ya da işsizlik koruması | kayıt dışı işçiler kapsam dışı kalabilir |
==Evrensellik== erişimin genişliğini, ==hedefleme== uygunluk ölçütüyle seçimi anlatır; ==sosyal sigorta== primle riskleri havuzlar. Birleştirilebilirler; etkili sistemler erişilebilir hak, yeterli fayda ve sürdürülebilir finansman ister.
• **Hedefleme yöntemleri** (Böl. 27): ==kendiliğinden hedefleme== (iş şartı öyle ağır ki yalnızca gerçekten ihtiyacı olan katılır): Hindistan'da Maharashtra İstihdam Garanti Programı (1960'ların sonundan) ve 2004'te kurulan **MGNREGA**. ==İdari hedefleme==: gelir eşiği gibi uygunluk ölçütü: Brezilya'nın **Bolsa Família** programı (2010'da aylık geliri 140 reali, yaklaşık 85 doları geçmeyen aileler). "Sosyal koruma" terimi bugün çoğunlukla Latin Amerika'da başarıyla uygulanan **koşullu nakit transferlerini** anlatır.
• Bağımsızlık döneminde birçok hükümet sağlık ve eğitimde evrensel sunum kurmaya çalıştı (Zimbabve, Zambiya 1960'lar–70'ler); genişleme ekonomik kriz ve yapısal uyumla durdu.

## CARD Sosyal politika rejimleri ve sosyal fonlar
Box 27.4: Danimarkalı sosyolog **Gøsta Esping-Andersen** (1990):
| Rejim | Özellik |
| Liberal | 19. yüzyıl İngiliz ekonomi politiğine dayanır; sosyal yardımda hedeflemeye güçlü eğilim, risk ve devlet sorumluluğunun dar tanımı |
| Korporatist | kıta Avrupası; risk meslek ya da sektöre dayalı (genelde zorunlu) üyelikle havuzlanır |
| Sosyal demokrat (evrensel) | ulusal dayanışma ideolojisi, bütün riskler tek çatı altında; İskandinav ülkeleri |
Gelişmekte olan ülkelerde rejimler daha az belirgin: Latin Amerika'da korporatizm (1930'lar sanayileşmesiyle, kamu ve büyük firma çalışanlarına sosyal güvenlik), Doğu Asya'da benzer özellikler düşük harcamayla, Güney Asya'da İngiliz sömürgeciliğinin izi, Afrika'da yardıma bağımlılığın etkisi.
Box 27.5: ==Sosyal fonlar==: 1980'lerin istikrar ve uyum döneminde Dünya Bankası krizden doğrudan etkilenenlere ulaşmak için geliştirdi. İlki **Bolivya Acil Sosyal Fonu** (kapanan devlet madenlerinden çıkarılan madenciler); Gana ve Uganda'da benzerleri; 2000'de 50'den fazla ülkede. Krediyle verilir, yerel grup, STK ve küçük girişim projelerine kaynak aktarır; zamanla acil yardımdan topluluk odaklı kalkınmaya kaydı.

## CARD Yoksulluk ve insani gelişmeyi değerlendirmek
Güvenilir bir değerlendirme göstergeleri erişim ve yaşanan deneyim kanıtıyla birleştirir; nüfus, yıl ve tanımları gözeterek küçük bir tamamlayıcı ölçü seti kullanır.
| Alan | İncelenecek kanıt |
| Maddi koşullar | yoksulluk oranları ve derinliği |
| Dağılım | Gini, gelir payları, grup farkları |
| Temel hizmetler | sağlık, eğitim ve altyapıya erişim |
| Sosyal koruma | kapsam, yeterlilik, erişilebilirlik |
| Yaşanan deneyim | güvenlik, onur, katılım |
İyileşen ulusal ortalamalar dışlanmayla birlikte var olabilir. Bir politikanın ardından gelen değişim, politikanın onu yarattığını tek başına kanıtlamaz.

## Q
SRC: Yoksulluk slayt 15 · Büyüme ve eşitsizlik
EN: According to the lecture, which outcome is possible when average income rises?
TR: Ortalama gelir artarken hangisi mümkündür?
+ Poverty can fall while inequality rises, if richer groups gain substantially more
- Poverty and inequality must always move in the same direction
- Inequality always falls when the economy grows
- Poverty can never fall unless inequality falls first
- Inequality must rise whenever poverty falls
HINT: Dağılım kimin ne kadar kazandığını belirler.
EX: **Doğru cevap: yoksulluk düşerken eşitsizlik artabilir.**
Kalkınma sicili ortalama gelir, yoksulluk ve eşitsizliği birlikte değerlendirmeli.
**Diğer şıklar neden yanlış?**
• same direction: zorunlu değil.
• always falls: Brezilya 1981–2001'de büyürken dağılım neredeyse hiç değişmedi.
• never fall: yoksullar da kazanırsa yoksulluk eşitsizlik artarken bile düşebilir.
• must rise: zorunlu bir ilişki yok; yalnızca olası bir sonuç.

## Q
SRC: Yoksulluk slayt 18 · Hedefleme
EN: Which access problem is typically associated with targeted assistance such as low-income cash support?
TR: Hedefli yardımın tipik erişim sorunu nedir?
+ Identification, stigma and exclusion
- Distance, fees and service quality
- Informal workers lacking coverage
- Excessive universal entitlement
- Free riding by high-income households in universal programmes
HINT: Tablo: evrensel, hedefli, sosyal sigorta.
EX: **Doğru cevap: tespit, damgalanma, dışlanma.**
**Diğer şıklar neden yanlış?**
• distance, fees: evrensel sunumun (kamu sağlığı) sorunu.
• informal workers: sosyal sigortanın sorunu.
• universal entitlement: hedeflemenin tanımına ters.
• universal: evrensel programlar üzerine bir tartışma; hedeflemenin tipik sorunu tanımlama, damgalanma ve dışlanma.

## Q
SRC: Kitap Box 27.4 · Rejimler
EN: In Esping-Andersen's typology, which welfare regime pools all risks under one umbrella based on an ideology of national solidarity, as in the Nordic countries?
TR: İskandinav ülkelerindeki, bütün riskleri tek çatıda toplayan rejim hangisi?
+ The social democratic (universalistic) regime
- The liberal regime
- The corporatist regime
- The developmental regime
- The residual safety-net regime
HINT: Ulusal dayanışma.
EX: **Doğru cevap: sosyal demokrat (evrensel).**
**Diğer şıklar neden yanlış?**
• liberal: hedeflemeye eğilimli, dar risk tanımı (İngiliz kökenli).
• corporatist: meslek ya da sektöre dayalı zorunlu üyelikle risk paylaşımı (kıta Avrupası).
• developmental: Esping-Andersen'in üç tipinden biri değil.
• residual: asgari ve ihtiyaç tespitli yardım liberal rejimin özelliği.

## Q
SRC: Kitap Böl. 27 · Kendiliğinden hedefleme
EN: India's Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA) uses which targeting method?
TR: MGNREGA hangi hedefleme yöntemini kullanır?
+ Self-targeting through a work requirement, so that only those who really need it participate
- Administrative targeting based on a household income threshold
- Universal provision regardless of need
- Contribution-based social insurance
- Conditional cash transfers tied to school attendance
HINT: Maharashtra programından uyarlandı.
EX: **Doğru cevap: iş şartıyla kendiliğinden hedefleme.**
İdari hedeflemenin örneği Brezilya'nın Bolsa Família programı (gelir eşiği).
**Diğer şıklar neden yanlış?**
• income threshold: idari hedefleme (Bolsa Família).
• universal: herkes için olurdu.
• social insurance: prim temelli.
• conditional transfers: okula devam şartlı nakit transfer başka bir araç; MGNREGA iş şartıyla kendiliğinden hedefler.

## Q
SRC: Kitap Box 27.5 · Sosyal fonlar
EN: The first social fund supported by the World Bank, the Bolivia Emergency Social Fund, aimed to:
TR: İlk sosyal fon (Bolivya) neyi amaçladı?
+ address the social costs of adjustment for miners laid off when state-run mines closed
- finance universal pensions for all citizens
- provide microfinance loans to women entrepreneurs
- fund participatory budgeting in Brazilian cities
- privatize state-run mines to attract foreign investment
HINT: 1980'lerin uyum dönemi.
EX: **Doğru cevap: uyumun sosyal maliyetlerini (işten çıkarılan madenciler) karşılamak.**
Sosyal fonlar zamanla acil yardımdan topluluk odaklı kalkınmaya kaydı; 2000'de 50'den fazla ülkede.
**Diğer şıklar neden yanlış?**
• universal pensions: sosyal fonlar küçük ölçekli, hedefli projelerdi.
• microfinance: Grameen.
• participatory budgeting: Porto Alegre ve öteki Brezilya belediyeleri.
• privatize: fon özelleştirme aracı değildi; işten çıkarılan madencilerin uyum maliyetini hafifletti.

## Q
SRC: Yoksulluk slayt 19 · Değerlendirme
EN: According to the final slide, which statement about assessing poverty and human development is correct?
TR: Son slayta göre hangisi doğru?
+ A change that follows a policy does not by itself establish that the policy caused it
- Improved national averages guarantee that no group is excluded
- A single indicator is sufficient if it is measured accurately
- Lived experience is irrelevant once income is measured
- Policy effects can be read directly from before-and-after averages
HINT: Nedensellik uyarısı.
EX: **Doğru cevap: sonra gelmek neden olmak değildir.**
Güvenilir değerlendirme maddi koşulları, dağılımı, temel hizmetleri, sosyal korumayı ve yaşanan deneyimi birlikte inceler.
**Diğer şıklar neden yanlış?**
• no exclusion: iyileşen ortalamalar dışlanmayla birlikte olabilir.
• single indicator: tamamlayıcı ölçüler gerekir.
• irrelevant: güvenlik, onur ve katılım kanıtı gerekir.
• before and after: slayt tam tersini söylüyor; ardışıklık nedensellik değil.
`);
