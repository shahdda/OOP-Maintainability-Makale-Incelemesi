/**
 * Makale Uygulama Örneği: Rochimah et al. (IEEE Access, 2025)
 * Konu: Large Class, Long Method ve Switch Statement kod kokularının
 * Extract Class ve Extract Method teknikleri ile ISO/IEC 25023 metriklerine uygun iyileştirilmesi.
 */

class SiparisIslemleriOnce {
    constructor(veritabani, epostaServisi, kdvOrani) {
        this.veritabani = veritabani;
        this.epostaServisi = epostaServisi;
        this.kdvOrani = kdvOrani;
    }

    siparisiTamamla(siparis, musteriTuru) {
        if (!siparis || !siparis.urunler) {
            throw new Error("Hata olustu");
        }
        let araToplam = 0;
        for (let i = 0; i < siparis.urunler.length; i++) {
            araToplam += siparis.urunler[i].fiyat * siparis.urunler[i].adet;
        }
        let indirim = 0;
        switch (musteriTuru) {
            case "VIP": indirim = araToplam * 0.20; break;
            case "KURUMSAL": indirim = araToplam * 0.15; break;
            case "OGRENCI": indirim = araToplam * 0.10; break;
            default: indirim = 0;
        }
        const kdvTutari = (araToplam - indirim) * this.kdvOrani;
        const toplamTutar = araToplam - indirim + kdvTutari;
        this.veritabani.siparisKaydet(siparis.id, toplamTutar);
        this.epostaServisi.mailGonder(siparis.musteriEmail, "Toplam: " + toplamTutar);
        return toplamTutar;
    }
}

class SiparisDogrulayici {
    kontrolEt(siparis) {
        if (!siparis || !Array.isArray(siparis.urunler) || siparis.urunler.length === 0) {
            throw new Error("Girdi Hatasi (VI): Siparis listesi bos olamaz.");
        }
        if (!siparis.musteriEmail) {
            throw new Error("Girdi Hatasi (VI): Musteri e-posta adresi zorunludur.");
        }
    }
}

class FiyatHesaplayici {
    constructor(kdvOrani) {
        this.kdvOrani = kdvOrani;
        this.indirimTablosu = { VIP: 0.20, KURUMSAL: 0.15, OGRENCI: 0.10 };
    }
    toplamHesapla(urunler, musteriTuru) {
        const araToplam = urunler.reduce((toplam, u) => toplam + (u.fiyat * u.adet), 0);
        const indirimOrani = this.indirimTablosu[musteriTuru] || 0;
        const indirimliTutar = araToplam * (1 - indirimOrani);
        return Number((indirimliTutar * (1 + this.kdvOrani)).toFixed(2));
    }
}

class SiparisServisiSonra {
    constructor(dogrulayici, hesaplayici, veritabani, epostaServisi) {
        this.dogrulayici = dogrulayici;
        this.hesaplayici = hesaplayici;
        this.veritabani = veritabani;
        this.epostaServisi = epostaServisi;
    }
    siparisiIsle(siparis, musteriTuru) {
        this.dogrulayici.kontrolEt(siparis);
        const sonTutar = this.hesaplayici.toplamHesapla(siparis.urunler, musteriTuru);
        this.veritabani.siparisKaydet(siparis.id, sonTutar);
        this.epostaServisi.mailGonder(siparis.musteriEmail, "Toplam: " + sonTutar);
        return sonTutar;
    }
}
