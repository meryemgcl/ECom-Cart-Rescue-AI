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
  [![Terraform](https://img.shields.io/badge/Terraform-7B42BC?style=for-the-badge&logo=terraform&logoColor=white)](https://www.terraform.io/)
</div>

<hr>

## 📖 Proje Hakkında (About the Project)

**Polyglot E-Commerce Drop-off Analyzer**, e-ticaret sitelerinde kullanıcıların ödeme aşamasında veya sepet ekranında yaşadığı çökme, kopma ve hataları (Drop-off) saniyeler içinde analiz eden **kurumsal ölçekli bir mikroservis mimarisidir.** 

Tek bir dile bağlı kalmak yerine; her işin uzmanı olan programlama dilini kullanarak (Go ile yüksek veri yutma, Rust ile tarayıcıda Wasm sıkıştırma, Python ile Yapay Zeka analizi, Java ile finansal işlemler) devasa bir sistem kurgulanmıştır. Sistem, hata yaşandığı anda hem Yazılım (Developer) hem de Pazarlama (Marketing) ekiplerine aksiyon alınabilir raporlar sunar.

---

## ✨ Özellikler (Features)

- **🛒 Checkout Simülasyonu:** Gerçekçi sepet deneyimi ve bilinçli hata (504 Gateway Timeout) fırlatma mekanizması.
- **📊 Gerçek Zamanlı AI Dashboard:** Hataların saniyeler içinde LLM (Yapay Zeka) tarafından yorumlanıp admin paneline yansıması.
- **🌍 Çok Dilli (Polyglot) Mikroservisler:** 7 farklı dilin mükemmel uyumu.
- **☁️ Infrastructure as Code (IaC):** Tüm sistemin Terraform (HCL) ile AWS üzerine tek tıkla kurulabilmesi.
- **👥 İkili Raporlama Sistemi:**
  - *Yazılım Ekibi İçin:* Kod seviyesinde hata analizi ve mimari çözüm (Örn: Circuit Breaker ekleyin).
  - *Pazarlama Ekibi İçin:* Müşteri kayıp maliyeti ve telafi önerisi (Örn: %5 indirim maili atın).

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

## 🚀 Kurulum ve Çalıştırma (Installation)

Sistemin temel Gateway ve Frontend kısmını çalıştırmak için aşağıdaki adımları izleyebilirsiniz. Diğer mikroservisler (Java, Go, Rust vb.) konsept (skeleton) olarak tasarlanmış olup kendi ortamlarında (veya Docker ile) çalıştırılabilir.

### Gereksinimler
- Node.js (v18 veya üzeri)
- npm veya yarn

### Adımlar

1. **Projeyi Klonlayın**
   ```bash
   git clone https://github.com/KULLANICI_ADINIZ/REPO_ADINIZ.git
   cd REPO_ADINIZ
   ```

2. **Bağımlılıkları Yükleyin**
   ```bash
   npm install
   ```

3. **Geliştirme Sunucusunu Başlatın**
   ```bash
   npm run dev
   ```

4. Tarayıcınızda `http://localhost:8080` adresine gidin. Müşteri simülasyonunu test edin!

---

## 🤝 Katkıda Bulunma (Contributing)

1. Bu depoyu (repository) forklayın.
2. Kendi özellik dalınızı (feature branch) oluşturun: `git checkout -b feature/YeniOzellik`
3. Değişikliklerinizi commit edin: `git commit -m 'Harika bir özellik eklendi'`
4. Dalınıza push yapın: `git push origin feature/YeniOzellik`
5. Bir Pull Request oluşturun.

---

## 📜 Lisans (License)

Bu proje MIT Lisansı ile lisanslanmıştır. Daha fazla bilgi için `LICENSE` dosyasına bakabilirsiniz.
