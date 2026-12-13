# Peridya

Peridya, günlük işler, eğitim, tasarım ve yazılım geliştirme için ücretsiz tarayıcı tabanlı araçlar sunan açık kaynaklı bir platformdur.

**[Peridya'yı kullan](https://peridya-tools.vercel.app/)**

## Özellikler

- Görsel düzenleme, sıkıştırma ve format dönüştürme
- Yapay zekâ destekli çeviri, özetleme ve ses transkripsiyonu
- PDF, dosya ve medya araçları
- Metin, veri, matematik ve üretkenlik araçları
- Geliştirici, tasarım, güvenlik, eğitim ve iş araçları
- Türkçe dahil çoklu dil desteği

Araçların büyük bölümü doğrudan tarayıcıda çalışır. Bazı yapay zekâ araçları ilk kullanımda harici kaynaklardan model dosyalarını indirir. Canlı dikte tarayıcı sağlayıcısının ses tanıma hizmetini kullanabilir; döviz dönüştürücü harici kur verisi alır.

## Teknoloji

Next.js 16, TypeScript, React, Tailwind CSS, Zustand ve Transformers.js.

## Yerel kurulum

Node.js 20 veya üzeri ve Bun gereklidir.

```bash
git clone https://github.com/emreaslan0609-prog/peridya-tools.git
cd peridya-tools
bun install
bun dev
```

Geliştirme adresi: http://localhost:3000

```bash
bun run build
bun run test
bun run lint
```

## Katkı ve geri bildirim

Hata ve önerilerinizi [GitHub Issues](https://github.com/emreaslan0609-prog/peridya-tools/issues) üzerinden iletebilirsiniz.

## Lisans ve kaynak proje

Peridya, [BrowseryTools](https://github.com/aghyad97/browserytools) projesinden uyarlanmıştır.

Orijinal proje: Copyright (C) 2026 Aghyad.

Peridya uyarlaması ve kaynak kodu GNU Affero General Public License v3.0 (AGPL-3.0) kapsamında sunulur. Ağ üzerinden hizmet olarak çalıştırılan değiştirilmiş sürümlerin ilgili kaynak kodu aynı lisans kapsamında kullanıcılarına sunulmalıdır. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakınız.
