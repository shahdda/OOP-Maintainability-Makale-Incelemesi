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
