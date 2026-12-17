# Nihad Cəbrayılov — Frontend Developer Portfolio

**Nihad Cəbrayılov** üçün hazırlanmış şəxsi portfolio veb səhifəsi. React və Vite üzərində qurulmuş bu layihə scroll-a bağlı animasiyalar, üfüqi layihə karuseli, sertifikat baxışı (lightbox), CV yükləmə və əlaqə modalı kimi funksionallıqları özündə birləşdirir.

---

## ✨ Xüsusiyyətlər

- **Header & Mobil Menyu (`Header.jsx`)**: Sabit başlıq, `JN` loqosu, naviqasiya linkləri və mobil cihazlar üçün tam ekran açılan menyu.
- **Scroll-Əsaslı Hero (`Hero.jsx`)**: Portret şəkli, animasiyalı başlıq (`Frontend Developer`) və üzən bacarıq etiketləri (`React developer`, `HTML / CSS / JS`, `UX / UI`).
- **Təqdimat və Xidmətlər (`Intro.jsx`)**: Scroll ilə açılan kartlar və təqdim olunan xidmətlər siyahısı.
- **Seçilmiş İşlər (`Works.jsx`)**: Üfüqi scroll karuselində layihə kartları (*E-commerce Product Page*, *Age Calculator App*, *Newsletter Sign-up Form*) — canlı demo və GitHub keçidləri ilə.
- **Haqqımda & CV (`About.jsx`)**: Təhsil, bacarıqlar və birbaşa PDF CV yükləmə düyməsi (`/assets/Nihad-Cabrayilov-CV.pdf`).
- **İş Prosesim (`Process.jsx`)**: *Araşdırma*, *Planlama*, *Kodlama* və *Təhvil* mərhələləri (scroll və hover vurğulaması ilə).
- **Sertifikatlar (`Certificates.jsx`)**: BoostCamp 9.0 (Frontend, UX/UI Design) və HackerRank (CSS Basic) sertifikatları.
- **Əlaqə və Modallar (`Contact.jsx`, `Modals.jsx`)**: `mailto:` əsaslı mesaj formu modalı, sertifikat böyütmə (lightbox) pəncərəsi və sosial şəbəkə keçidləri.

---

## 🛠 İstifadə Olunan Texnologiyalar

- **React 19** (`react`, `react-dom`)
- **Vite 8** (`@vitejs/plugin-react`)
- **Oxlint** (kod yoxlanışı)
- **CSS3** (Custom Properties, Grid/Flexbox, `IntersectionObserver` və scroll animasiyaları)
- **Google Fonts** (`Unbounded`, `Instrument Serif`, `Inter`)

---

## 📁 Layihə Strukturu

```text
portfoiloPage/
├── public/
│   └── assets/                  # Loqo, portret, sertifikat şəkilləri, layihə önizləmələri və CV (PDF)
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Sabit naviqasiya və mobil menyu
│   │   ├── Hero.jsx             # Əsas giriş bölməsi
│   │   ├── Intro.jsx            # Təqdimat və xidmətlər
│   │   ├── Works.jsx            # Layihələr karuseli
│   │   ├── About.jsx            # Haqqımda və CV yükləmə
│   │   ├── Process.jsx          # İş prosesi mərhələləri
│   │   ├── Certificates.jsx     # Sertifikatlar bölməsi
│   │   ├── Contact.jsx          # Əlaqə və footer
│   │   └── Modals.jsx           # Mesaj formu və sertifikat lightbox modalı
│   ├── App.jsx                  # Əsas tətbiq komponenti
│   ├── index.css                # Qlobal stillər və animasiyalar
│   └── main.jsx                 # React giriş nöqtəsi
├── index.html                   # HTML şablonu
├── package.json                 # Asılılıqlar və skriptlər
└── vite.config.js               # Vite konfiqurasiyası
```

---

## 🚀 Quraşdırma və İşə Salma

Layihəni lokal mühitdə işə salmaq üçün:

```bash
# Repozitoriyanı klonlayın
git clone https://github.com/NihadJabrailov/porfolioPage.git
cd porfolioPage

# Asılılıqları quraşdırın
npm install

# İnkişaf serverini başladın
npm run dev
```

### Digər Skriptlər

```bash
# Məhsul (production) versiyasını yığmaq
npm run build

# Yığılmış versiyanı lokalda yoxlamaq
npm run preview

# Kod keyfiyyətini (lint) yoxlamaq
npm run lint
```

---

## 📬 Əlaqə

- **E-poçt:** [cabrailofnihad@gmail.com](mailto:cabrailofnihad@gmail.com)
- **GitHub:** [@NihadJabrailov](https://github.com/NihadJabrailov)
- **LinkedIn:** [nihad-jabrayilov](https://www.linkedin.com/in/nihad-jabrayilov-6aa6a13a1/)
- **Instagram:** [@cabrailof](https://www.instagram.com/cabrailof/)
- **Frontend Mentor:** [@NihadJabrailov](https://www.frontendmentor.io/profile/NihadJabrailov)
