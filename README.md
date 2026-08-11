<div align="center">
  <br>
  <h1>🚀 Polyglot E-Commerce Drop-off Analyzer</h1>
  <strong>Yapay Zeka Destekli, Kurumsal Seviye Çok Dilli (Polyglot) Gözlemlenebilirlik ve Sepet Terk Analizörü</strong>
  <br><br>

  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Go](https://img.shields.io/badge/Go-00ADD8?style=for-the-badge&logo=go&logoColor=white)](https://golang.org/)
  [![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
  [![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=java&logoColor=white)](https://www.java.com/)
  [![Rust](https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=white)](https://www.rust-lang.org/)
  [![PHP](https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white)](https://www.php.net/)
  [![C#](https://img.shields.io/badge/C%23-239120?style=for-the-badge&logo=c-sharp&logoColor=white)](https://docs.microsoft.com/en-us/dotnet/csharp/)
  <br>
  [![Discord](https://img.shields.io/badge/Discord-Join%20Us-7289DA?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/example)
  [![Twitter](https://img.shields.io/badge/Twitter-Follow%20Us-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white)](https://twitter.com/example)
  [![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
</div>

<hr>

## 📖 Proje Hakkında (About the Project)

**Polyglot E-Commerce Drop-off Analyzer**, e-ticaret sitelerinde kullanıcıların ödeme aşamasında veya sepet ekranında yaşadığı çökme, kopma ve hataları (Drop-off) saniyeler içinde analiz eden **kurumsal ölçekli bir mikroservis mimarisidir.** 

Tek bir dile bağlı kalmak yerine; her işin uzmanı olan programlama dilini kullanarak (Go ile yüksek veri yutma, Rust ile tarayıcıda Wasm sıkıştırma, Python ile Yapay Zeka analizi, Java ile finansal işlemler) devasa bir sistem kurgulanmıştır. Sistem, hata yaşandığı anda hem Yazılım (Developer) hem de Pazarlama (Marketing) ekiplerine aksiyon alınabilir raporlar sunar.

---

## 🎯 Temel Yetenekler (Core Capabilities)

Highlight.io gibi modern gözlemlenebilirlik (observability) araçlarından ilham alınarak tasarlanmıştır:

- 🎥 **Oturum Tekrarı (Session Replay):** Rust WebAssembly ile tarayıcıdaki DOM mutasyonlarını saniyeler içinde sıkıştırır ve kaydeder.
- 🚨 **Hata İzleme (Error Monitoring):** Java tabanlı banka API'lerindeki 504 Gateway Timeout gibi kritik hataları anında yakalar.
- 🧠 **Yapay Zeka Destekli Log Analizi:** Python (LangChain & FastAPI) ile logları okur, hatanın kök nedenini (root cause) bulur ve yazılımcıya "Şurayı düzelt" der.
- 📈 **Pazarlama Kurtarma Sistemi:** Hata yüzünden sepeti terk eden müşterilerin maliyetini hesaplar ve otomatik %5 indirim maili / SMS kurgusu oluşturur.

---

## 🏗 Mimari ve Kullanılan Teknolojiler

Proje, `services/` klasörü altında işlevlerine göre ayrılmış mikroservislerden oluşur:

| Servis Adı | Teknoloji | Görevi |
| :--- | :--- | :--- |
| **API Gateway & UI** | `React`, `Express`, `TypeScript` | Kullanıcı arayüzü ve istek yönlendirici |
| **Log Ingestion** | `Go`, `Fiber`, `Kafka` | Saniyede on binlerce logu çökmeden yutma (High Throughput) |
| **AI Analyzer** | `Python`, `FastAPI`, `LangChain` | Yapay zeka veri işleme ve kök neden (Root-cause) bulma |
| **Payment Gateway** | `Java`, `Spring Boot` | Kurumsal banka ödeme altyapısı simülasyonu |
| **Session Compressor** | `Rust`, `WebAssembly` | Tarayıcı tarafında DOM hareketlerini süper hızda LZ4 ile sıkıştırma |
| **Legacy Catalog** | `PHP` | Geleneksel ürün katalog ve sepet (WooCommerce/Magento) simülasyonu |
| **Inventory WMS** | `C#`, `.NET Core` | Kurumsal stok rezervasyon ve depo yönetim sistemi |
| **Infrastructure** | `Terraform`, `HCL` | AWS (ECS Fargate, Lambda, EC2) otomatik kurulum kodları |

---

## 🚀 Hızlı Başlangıç (Quick Start with Docker)

Sistemi tek tek kurmak yerine **Docker** ile saniyeler içinde tüm mimariyi (7 dili birden) ayağa kaldırabilirsiniz.

### Gereksinimler
- [Docker](https://www.docker.com/get-started) ve Docker Compose yüklü olmalıdır.

### Adımlar

1. **Projeyi Klonlayın**
   ```bash
   git clone https://github.com/KULLANICI_ADINIZ/REPO_ADINIZ.git
   cd REPO_ADINIZ
   ```

2. **Konteynerleri Başlatın**
   Tüm mikroservisleri (Go, Python, Java, PHP, C#) derleyip başlatmak için:
   ```bash
   docker-compose up --build
   ```

3. **Gözlemleyin**
   Sistem ayağa kalktıktan sonra farklı portlarda (Örn: Go 3000, Python 8000, PHP 8081, C# 5000) mikroservisleriniz çalışmaya başlayacaktır.

*(Sadece React/Node.js kısmını yerel olarak test etmek isterseniz `npm install` ve `npm run dev` kullanabilirsiniz.)*

---

## 🤝 Topluluk ve Katkıda Bulunma (Community & Contributing)

Projeyi geliştirmek için harika fikirleriniz mi var? Sizi aramızda görmekten mutluluk duyarız!

1. Bu depoyu (repository) forklayın.
2. Kendi özellik dalınızı (feature branch) oluşturun: `git checkout -b feature/YeniOzellik`
3. Değişikliklerinizi commit edin: `git commit -m 'feat: Harika bir özellik eklendi'`
4. Dalınıza push yapın: `git push origin feature/YeniOzellik`
5. Bir Pull Request oluşturun.

💬 Sorularınız için **Discord** kanalımıza katılabilir veya **GitHub Issues** üzerinden bize ulaşabilirsiniz.

---

## 📜 Lisans (License)

Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır. Açık kaynaktır ve özgürce kullanılabilir.
