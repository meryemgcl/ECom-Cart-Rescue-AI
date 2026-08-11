# Katkıda Bulunma Rehberi (Contributing Guidelines)

Öncelikle projemize zaman ayırdığınız ve katkıda bulunmak istediğiniz için teşekkür ederiz! Açık kaynak topluluğunun gücü, sizler gibi geliştiricilerin desteğiyle büyür.

## 🚀 Nasıl Katkıda Bulunabilirsiniz?

Projemiz henüz erken aşamada olduğu için her türlü katkıya (Bug fix, yeni özellik, dokümantasyon, çeviri) açığız. Lütfen aşağıdaki adımları takip edin:

### 1. Depoyu Çatallayın (Fork)
GitHub üzerinden bu projeyi kendi hesabınıza `Fork`layın.

### 2. Geliştirme Ortamını Kurun
Projeyi bilgisayarınıza indirin ve yeni bir dal (branch) oluşturun.
```bash
git clone https://github.com/KULLANICI_ADINIZ/ECom-Cart-Rescue-AI.git
cd ECom-Cart-Rescue-AI
git checkout -b feature/harika-yeni-ozellik
```

### 3. Değişikliklerinizi Yapın
Gerekli kodlamaları veya dokümantasyon düzeltmelerini yapın. Commit mesajlarınızı yazarken anlaşılır olmasına özen gösterin:
- `feat:` Yeni bir özellik eklendiğinde.
- `fix:` Bir hata giderildiğinde.
- `docs:` Dokümantasyonda değişiklik yapıldığında.

```bash
git commit -m "feat: Python AI servisine yeni analiz yeteneği eklendi"
```

### 4. Pull Request (PR) Açın
Değişikliklerinizi kendi deponuza push'layın ve ardından orijinal repomuza bir Pull Request açın.
```bash
git push origin feature/harika-yeni-ozellik
```

Pull Request açarken, yaptığınız değişikliğin ne işe yaradığını detaylıca açıklamayı unutmayın.

## 🤝 Kod Standartları
- Yeni bir mikroservis ekliyorsanız, lütfen `docker-compose.yml` dosyasını güncelleyin.
- Sadece emin olduğunuz dilde ve mimaride kod yazın, projemiz Polyglot (Çok Dilli) olduğu için kendi uzmanlık alanınızdaki mikroservise katkı sağlayabilirsiniz.

Tekrar teşekkürler!
