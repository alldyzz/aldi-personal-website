# Aldi Firmansyah Ibrahim - Personal Developer Website

A modern, high-performance personal developer portfolio built with clean glassmorphic design, smooth SPA client-side routing, dark/light mode toggle, and rich interactive components. Inspired by modern tech aesthetics.

---

## 🌟 Fitur Utama
- **Client-Side SPA Routing**: Navigasi mulus antara Home, About, Skills, Education, Experience, Projects, dan Contact tanpa reload.
- **Dynamic Typewriter Headline**: Animasi pengetikan teks dinamis di Hero Section.
- **Interactive Project Showcase**: Filter kategori (All, Full-Stack, Frontend, Automation), pencarian real-time, dynamic "Show More / Show Less", dan modal popup detail proyek.
- **Dark & Light Mode Switcher**: Dukungan tema gelap dan terang dengan penyimpanan preferensi di `localStorage`.
- **Interactive Modals**: Modal detail project dan interactive CV / Resume modal viewer.
- **Zero Runtime Dependencies**: Sangat cepat, dapat langsung dibuka via `index.html` di browser tanpa perlu server/build step.

---

## 🚀 Cara Menjalankan Secara Lokal
Cukup buka file `index.html` langsung di browser pilihan Anda (Chrome, Edge, Firefox, dll).

---

## 📤 Cara Update ke GitHub Repository via PowerShell

### Opsi 1: Menggunakan Script Otomatis `push.ps1`
Jalankan di PowerShell:
```powershell
.\push.ps1 "Pesan commit kamu di sini"
```

### Opsi 2: Perintah Manual di PowerShell
```powershell
# 1. Pastikan Git terdeteksi (jika terminal baru belum reload PATH)
$env:Path = "C:\Program Files\Git\cmd;$env:Path"

# 2. Inisialisasi Git & Branch (hanya perlu sekali di awal)
git init
git branch -M main

# 3. Hubungkan ke Remote Repository GitHub kamu (ganti URL jika berbeda)
git remote add origin https://github.com/alldyzz/aldi-personal-website.git

# 4. Tambahkan file & Commit
git add .
git commit -m "Update portfolio website & add profile photo"

# 5. Push ke GitHub
git push -u origin main
```
