# Nesne Yönelimli Programlamada (OOP) Yazılım Kalitesini Sağlamaya Yönelik Bakım Yapılabilirlik Çerçevesi

* **Makale Başlığı:** A Maintainability Framework to Ensure the Software Quality in Object-Oriented Programming
* **Yazarlar:** Siti Rochimah, Tiara Rahmania Hadiningrum, Bella Dwi Mardiana, Daniel Oranova Siahaan, Rizky Januar Akbar, Ary Mazharuddin Shiddiqi
* **Dergi ve Tarih:** IEEE Access, Cilt 13, Sayfa 195796–195821, Kasım 2025

---

## 1. Giriş: Yazılımda Bakım Sorunu ve Bu Makalenin Amacı
Yazılım projeleri büyüdükçe ve yeni özellikler eklendikçe, kodun iç yapısı zamanla karmaşıklaşır ve bozulmaya başlar. Yazılım mühendisliğinde bu duruma **Teknik Borç (Technical Debt)** denir. Kodu temizlemek ve yapısını iyileştirmek için **Refactoring (Kodun Yeniden Düzenlenmesi)** teknikleri kullanılır. Ancak mevcut yaklaşımlarda üç büyük sorun vardır:

1. **Kişisel Tecrübeye Bağlılık:** Geliştiriciler hangi soruna hangi refactoring yöntemini uygulayacaklarına genellikle sezgisel olarak karar verirler; standart bir kural yoktur.
2. **Ölçüm Yetersizliği:** Mevcut araçlar kod hatalarını bulabilir ama refactoring sonrasında kodun gerçekten daha okunabilir, modüler ve test edilebilir hale gelip gelmediğini matematiksel olarak kanıtlayamaz.
3. **Standart Eksikliği:** Yapılan iyileştirmeler uluslararası yazılım kalite standardı olan **ISO/IEC 25023** ile doğrudan ilişkilendirilmemektedir.

**Makalenin Temel Hedefi:** Yazarlar, OOP projelerindeki yapısal bozulmaları (Code Smells) gidermek için uygulanan refactoring işlemlerinin yazılım kalitesini gerçekten artırıp artırmadığını **matematiksel formüllerle** ve **ISO/IEC 25023** metrikleriyle nesnel olarak ölçen yeni bir çerçeve (framework) geliştirmiştir.

---

## 2. Kod Kokuları (Code Smells) Nedir ve Nasıl Sınıflandırılır?
**Kod Kokusu (Code Smell):** Programın çalışmasını hemen durdurmayan ancak arka planda tasarımın kötüleştiğini gösteren, ileride hata yapma riskini artıran ve kodun bakımını zorlaştıran yapısal kusurlardır. Makalede **5 ana kategori altında 17 farklı kod kokusu** incelenmiştir:

1. **Bloaters (Aşırı Büyüyen Yapılar):** Zamanla kontrolsüzce büyüyen kodlardır.
   * *Long Method (Uzun Metot):* Tek bir metodun onlarca satır kod içerip birden fazla işi yapmasıdır.
   * *Large Class (Büyük Sınıf):* Tek bir sınıfın çok fazla görev ve değişken üstlenmesidir.
   * *Primitive Obsession:* Küçük nesneler (örneğin Para Birimi, Telefon Numarası) oluşturmak yerine sürekli `int`, `string` gibi temel veri tiplerinin kullanılmasıdır.

2. **Object-Oriented Abusers (OOP İlkelerini Yanlış Kullananlar):** Nesne yönelimli programlamanın temel kurallarına (kalıtım, polimorfizm, kapsülleme) aykırı yapılardır.
   * *Switch Statement:* Polimorfizm kullanmak yerine uzun `switch-case` veya `if-else` blokları yazmaktır.
   * *Refused Bequest:* Alt sınıfın, üst sınıftan miras aldığı metotları kullanmamasıdır.
   * *Temporary Field & Alternative Classes:* Sadece belirli durumlarda kullanılan geçici değişkenler ve aynı işi farklı isimlerle yapan sınıflardır.

3. **Dispensables (Gereksiz / Fazlalık Yapılar):** Silindiğinde programın çalışmasını bozmayan gereksiz parçalardır.
   * *Duplicate Code (Tekrar Eden Kod):* Aynı kod bloğunun kopyala-yapıştır yapılarak farklı yerlerde kullanılmasıdır.
   * *Lazy Class (Tembel Sınıf):* Neredeyse hiçbir iş yapmayan, sistemde gereksiz kalabalık oluşturan sınıflardır.

4. **Couplers (Aşırı Bağımlı Yapılar):** Sınıfların birbirine gereğinden fazla bağımlı olmasıdır.
   * *Feature Envy (Özellik Kıskançlığı):* Bir metodun kendi sınıfının verilerinden çok başka bir sınıfın verilerini kullanmasıdır.
   * *Inappropriate Intimacy, Message Chains, Middleman, Incomplete Library Class:* Sınıfların birbirinin gizli detaylarına erişmesi ve `a.getB().getC().getD()` gibi uzun çağrı zincirleri oluşturmasıdır.

5. **Change Preventers (Değişikliği Zorlaştıran Yapılar):** Küçük bir güncelleme yapmak istendiğinde projenin birçok yerini değiştirmeyi gerektiren sorunlardır.
   * *Divergent Change:* Tek bir sınıfın farklı sebeplerle sürekli değiştirilmesidir.
   * *Shotgun Surgery (Pompalı Tüfek Ameliyatı):* Tek bir özelliği değiştirmek için sistemdeki 10 farklı sınıfta küçük değişiklikler yapmak zorunda kalmaktır.
   * *Parallel Inheritance Hierarchy:* Bir sınıfa alt sınıf eklendiğinde başka bir yerde de mecburen yeni bir alt sınıf açmaktır.

---

## 3. Refactoring (Yeniden Düzenleme) Teknikleri ve Literatür Özeti
**Refactoring:** Yazılımın dışarıdan görünen davranışını (kullanıcıya sunduğu sonucu) hiç değiştirmeden, iç kod yapısını daha temiz, anlaşılır ve esnek hale getirme işlemidir. Literatürde incelenen 30 çalışmanın 18'i refactoring'in kaliteyi artırdığını gösterirken, 12'si plansız yapılan refactoring işlemlerinin yeni hatalar doğurabildiğini (örneğin Cedrim ve ark. %33.3 oranında yeni kod kokusu oluşabildiğini) ortaya koymuştur.

Bu nedenle makalede OOP sistemlerinde en etkili ve güvenli kabul edilen **3 temel refactoring tekniği** seçilmiştir:

| Refactoring Tekniği | Ne İşe Yarar? (Basit Açıklama) | Hangi Kod Kokularını Çözer? |
| :--- | :--- | :--- |
| **Extract Method** *(Metot Çıkarma)* | Çok uzun ve karmaşık bir metodun içindeki belirli bir görev bloğunu kesip ayrı, kısa ve anlamlı isimli bir metot haline getirir. | Long Method, Duplicate Code, Switch Statement, Shotgun Surgery, Primitive Obsession |
| **Move Method** *(Metot Taşıma)* | Başka bir sınıfın verilerini daha çok kullanan bir metodu, ait olduğu gerçek sınıfa taşır. | Feature Envy, Lazy Class, Inappropriate Intimacy |
| **Extract Class** *(Sınıf Çıkarma)* | Çok fazla görevi olan büyük bir sınıfı bölerek, her biri tek bir sorumluluğa sahip yeni ve küçük sınıflar oluşturur. | Large Class, Divergent Change, Parallel Inheritance Hierarchy |

---

## 4. Araştırma Metodolojisi ve ISO/IEC 25023 Kalite Metrikleri
Yazarlar önerdikleri yöntemi doğrulamak için **4 aşamalı** bilimsel bir süreç izlemişlerdir:

* **1. Aşama — Veri Hazırlama:** 2020–2024 yılları arasında **PHP** ve **Java** ile geliştirilmiş **10 gerçek proje** seçilmiştir (8 tanesi GitHub'daki açık kaynak projeler: *iTrust, Hadoop, Invoice Ninja, Bagisto, Elasticsearch, Triangle POS, School Management System, Flight Booking System*; 2 tanesi ise üniversitenin endüstriyel projeleridir).
* **2. Aşama — Kod Kokusu Tespiti ve İlk Ölçüm:** *SonarQube, DeepSource, CodeClimate* ve *Codacy* araçlarıyla kod kokuları bulunmuş; refactoring yapılmadan önceki kalite puanları *PhpMetrics/PHPUnit* (PHP) ve *JHawk/JDepend* (Java) ile ölçülmüştür.
* **3. Aşama — Uzman Doğrulaması (Cohen's Kappa):** En az 10 yıl deneyimli iki yazılım uzmanı, yapılan refactoring işlemlerini 5 kriter üzerinden (kod kokusu azaldı mı, işlevsellik korundu mu, okunabilirlik arttı mı vb.) körleme yöntemiyle değerlendirmiştir.
* **4. Aşama — Refactoring Sonrası Karşılaştırma:** Düzenleme sonrası metrikler tekrar ölçülmüş ve $\Delta Metric = \overline{Metric}_{sonra} - \overline{Metric}_{önce}$ formülüyle değişim yüzdesi hesaplanmıştır.

### ISO/IEC 25023 Standardından Seçilen 5 Kalite Metriği
ISO/IEC 25023 standardındaki **Bakım Yapılabilirlik (Maintainability)** başlığı altından şu 5 metrik kullanılmıştır (0 ile 1 arasında değer alır; 1'e yaklaştıkça kalite artar):
1. **MMo-1-G (Modülerlik - Bağımsızlık):** Sınıfların birbirine ne kadar az bağımlı olduğunu ölçer.
2. **MMo-2-S (Modülerlik - Karmaşıklık):** Kodun içindeki karar yollarının (döngüsel karmaşıklık) ne kadar sade olduğunu ölçer.
3. **MAn-2-S (Analiz Edilebilirlik):** Bir hata oluştuğunda sebebini bulmayı kolaylaştıran loglama, hata yakalama ve girdi kontrol mekanizmalarının yeterliliğini ölçer.
4. **MRe-1-G (Yeniden Kullanılabilirlik):** Yazılan sınıfların projenin başka yerlerinde tekrar kullanılmaya ne kadar uygun olduğunu ölçer.
5. **MTe-1-G (Test Edilebilirlik):** Sınıfların dış bağımlılık olmadan birim testlerle (Unit Test) ne kadar kolay test edilebildiğini ölçer.

---

## 5. Matematiksel Formülasyonlar ve Başarı Kriterleri
Makalenin en önemli yeniliği, bir refactoring işleminin gerçekten başarılı sayılması ($\Delta Metric > 0$) için net matematiksel sınırlar (eşik değerler) koymasıdır:

1. **MMo-1-G (Bileşen Bağımsızlığı) Formülü:**  
   Bir sınıfın kararsızlık değeri $I = \frac{EC}{AC + EC}$ formülüyle bulunur ($AC$: bu sınıfa bağımlı olan dış sınıflar; $EC$: bu sınıfın kullandığı dış sınıflar). İyi bir tasarımda $I \le 0.5$ olmalıdır. İyileşme koşulu:
   $$\Delta Mod1 > 0 \iff \left(\forall x \in P', \; EC_x \le AC_x\right) \land \left(A \ge Mod1 \times B\right)$$

2. **MMo-2-S (Döngüsel Karmaşıklık - Cyclomatic Complexity) Formülü:**  
   Koddaki bağımsız çalışma yollarının sayısı $CC = E - N + 2P$ ile hesaplanır. Düşük riskli ve okunabilir kod için **$\mathbf{CC \le 10}$** şartı aranır. $CC > 10$ ise kod karmaşık ve riskli kabul edilir.

3. **MAn-2-S (Analiz Edilebilirlik) Formülü:**  
   Sınıftaki tanısal fonksiyonlar ($DiagFunc$): detaylı hata logları ($LO_c$), açıklayıcı hata yakalama blokları ($EH_c$) ve hatalı veriyi engelleyen girdi kontrolleridir ($VI_c$). Refactoring sonrasında bu kontrollerin sayısı azalmamalıdır ($|Diag| \le |Diag'|$).

4. **MRe-1-G (Yeniden Kullanılabilirlik) Eşik Şartları:**  
   Bir sınıfın "yeniden kullanılabilir" kabul edilmesi için **6 şartın tamamını aynı anda** sağlaması gerekir:
   * Dış bağımlılık sayısı az olmalı: **$EC < 5$**
   * Sınıf içi uyum yüksek olmalı (metotlar ortak veriyi kullanmalı): **$LCOM < 0.5$**
   * Döngüsel karmaşıklık düşük olmalı: **$CC \le 10$**
   * Sınıf çok uzun olmamalı: **$LOC < 100$ satır**
   * Kalıtım ağacı derinliği sığ olmalı: **$DIT < 2$**
   * Açık (public) metot sayısı sınırlı olmalı: **$PM < 10$**

5. **MTe-1-G (Test Edilebilirlik) Koşulu:**  
   Refactoring sonrasında sistemdeki test fonksiyonlarının gereksinimleri karşılama oranı korunmalı veya artmalıdır ($\Delta Tes \ge 0$).

---

## 6. Deneysel Sonuçlar ve Uzman Değerlendirmesi
10 PHP ve Java projesi üzerinde 17 farklı kod kokusuna uygulanan refactoring işlemlerinin ortalama kalite artış oranları aşağıdaki tabloda özetlenmiştir:

| Kalite Özelliği | Metrik Adı | Ortalama İyileşme | En Çok Fayda Sağlayan Kod Kokuları |
| :--- | :--- | :---: | :--- |
| **Modülerlik (Bağımsızlık)** | **MMo-1-G** | **+%11.46** | Large Class, Long Method, Primitive Obsession |
| **Modülerlik (Karmaşıklık)** | **MMo-2-S** | **+%0.80** | Alternative Classes, Large Class, Long Method |
| **Analiz Edilebilirlik** | **MAn-2-S** | **+%1.20** | Primitive Obsession, Feature Envy, Large Class |
| **Yeniden Kullanılabilirlik** | **MRe-1-G** | **+%0.82** | Alternative Classes, Large Class, Long Method |
| **Test Edilebilirlik** | **MTe-1-G** | **+%3.07** | Primitive Obsession, Long Method, Refused Bequest |

### Uzman Doğrulaması (Cohen's Kappa) Bulguları
* İncelenen 17 kod kokusunun **13 tanesinde** (*Long Method, Large Class, Switch Statement, Duplicate Code, Feature Envy, Shotgun Surgery* vb.) iki uzman arasında **$\kappa = 1.00$ (Tam Uzlaşı)** sağlanmıştır.
* *Message Chains* kokusunda **$\kappa = 0.62$**, *Primitive Obsession, Alternative Classes* ve *Inappropriate Intimacy* kokularında ise **$\kappa = 0.55$** bulunmuştur. Bu sonuç, bazı karmaşık kokuların çözümünde projenin yapısına göre farklı refactoring yöntemlerinin tercih edilebildiğini göstermektedir.

---

## 7. Eleştirel Değerlendirme: Güçlü Yönler ve Sınırlılıklar

### Makalenin Güçlü Yönleri
* **Nesnellik ve Kanıtlanabilirlik:** Refactoring işlemini sadece "kod daha güzel göründü" yorumundan kurtarıp ISO/IEC 25023 standardına dayalı matematiksel ispatlara bağlamıştır.
* **Gerçek Proje Çeşitliliği:** Sadece küçük yapay kod parçaları değil, *Hadoop* ve *Elasticsearch* gibi büyük açık kaynak sistemler ile gerçek kurum projeleri test edilmiştir.

### Makalenin Sınırlılıkları ve Dikkat Çeken Noktalar
1. **Test Edilebilirlik (MTe-1-G) Düşüşleri:** *Duplicate Code* (-0.111) ve *Feature Envy* (-0.070) gibi bazı durumlarda MTe-1-G puanı düşmüştür. Bunun sebebi, `Extract Class` ile yeni sınıflar oluşturulduğunda test edilmesi gereken yeni birimlerin artması ($B$ değerinin büyümesi), ancak mevcut test sayısının ($A$) aynı anda güncellenmemesidir.
2. **Dil Kısıtlaması:** Deneyler yalnızca **Java** ve **PHP** dillerinde yapılmıştır; Python, TypeScript veya Go gibi modern dillerdeki sonuçlar incelenmemiştir.
3. **Sabit Eşik Değerleri:** Yeniden kullanılabilirlik için konulan "maksimum 100 satır kod ($LOC < 100$)" gibi kurallar her proje türünde (örneğin karmaşık bilimsel hesaplama sınıflarında) esneklik gerektirebilir.

---

## 8. Sonuç ve Gelecek Çalışmalar
Bu makale, nesne yönelimli yazılımlarda kod kokularını gidermek için uygulanan refactoring tekniklerinin **modülerlik (%11.46)** ve **test edilebilirlik (%3.07)** başta olmak üzere yazılım kalitesini somut olarak artırdığını matematiksel olarak kanıtlamıştır. Geliştirilen formüller, yazılım ekiplerine hangi refactoring işleminin sistemi gerçekten iyileştirdiğini ölçme imkânı sunmaktadır.

**Gelecek Çalışma Önerileri:**
* **CI/CD Entegrasyonu:** Önerilen matematiksel kuralların GitHub Actions veya SonarQube gibi araçlara eklenerek her kod gönderiminde (commit) otomatik kalite kontrolü yapılması.
* **Yapay Zeka ve LLM Desteği:** Makine öğrenmesi ve Büyük Dil Modellerinin (LLM) bu formüllerle birleştirilerek, kod kokusunu otomatik tespit edip kalite puanını kesin olarak artıracak refactoring kodunu kendiliğinden üreten akıllı sistemlerin geliştirilmesi.
