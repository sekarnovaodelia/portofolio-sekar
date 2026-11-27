# Portofolio Sekar Nova Odelia

Website portofolio pribadi untuk menampilkan profil, skill, dan proyek yang pernah saya kerjakan. Mendukung dark mode dan dua bahasa (Indonesia & English).

**Live:** https://sekar-portofolio.vercel.app/

![Preview](./public/preview.png)

## Fitur

- Tampilan responsif untuk desktop, tablet, dan HP
- Dark mode dan light mode
- Pilihan bahasa Indonesia / English
- Filter proyek berdasarkan kategori (Web App, Desktop App)
- Galeri screenshot dengan lightbox untuk setiap proyek
- Halaman detail proyek (Tani Sugih) berisi penjelasan, fitur, dan tech stack
- Animasi scroll dan transisi dengan Framer Motion

## Tech Stack

| Bagian | Teknologi |
| --- | --- |
| Framework | React |
| Build tool | Vite |
| Styling | Tailwind CSS |
| Animasi | Framer Motion |
| Routing | React Router |
| Icon | Material Symbols |

## Proyek yang Ditampilkan

| Proyek | Kategori | Teknologi |
| --- | --- | --- |
| [Tani Sugih](https://tanisugih.com/index.php) | Web App | PHP, JavaScript, MySQL |
| Stok Manajemen Sistem | Web App | PHP, MySQL |
| [Resep Nusantara](https://resep-nusantara-rose.vercel.app/) | Web App | React Native, Supabase |
| Sistem Apotek | Desktop App | Java, MySQL, NetBeans |

## Struktur Folder

```
src/
├── components/
│   ├── layout/        # Navbar, Footer
│   └── sections/      # Hero, About, Skills, Portfolio, Contact, TaniSugihDetail
├── context/           # ThemeContext, LanguageContext
├── ui/                # Komponen kecil (ScrollReveal)
├── App.jsx            # Routing
└── main.jsx
public/
├── stok/              # Screenshot proyek
└── tanisugih/         # Screenshot Tani Sugih
```

## Kontak

- GitHub: [@sekarnovaodelia](https://github.com/sekarnovaodelia)
- Email: sekarnovaodelia@gmail.com

---

Dibuat oleh Sekar Nova Odelia.