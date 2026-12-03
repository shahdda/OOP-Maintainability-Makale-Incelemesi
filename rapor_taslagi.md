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
