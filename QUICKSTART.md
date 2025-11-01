# 🚀 Quick Start - Sistem Manajemen Arsip

## Setup (5 menit)

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open browser
http://localhost:5173
```

## 🔑 Login Demo

**Admin:** admin@arsip.local / admin123  
**Staff:** staff@arsip.local / staff123

## 📋 Fitur Cepat

### ✅ Tambah Arsip

1. Login → Menu "Arsip" → "Tambah Arsip"
2. Isi form → Upload file → "Simpan"

### ✅ Lihat Arsip

1. Menu "Arsip" → Lihat daftar
2. Klik judul untuk detail
3. Filter/Search untuk cari arsip

### ✅ Kelola Klasifikasi

1. Menu "Klasifikasi"
2. "Tambah Klasifikasi" → Isi form → "Simpan"

### ✅ Kelola User (Admin)

1. Menu "User" (admin only)
2. "Tambah User" → Isi form → "Simpan"

## 📚 Dokumentasi Lengkap

- **README.md** - Overview & setup lengkap
- **PANDUAN.md** - Panduan detail per fitur
- **CHECKLIST.md** - Checklist requirement

## 🎯 Route Map

```
/login              → Halaman login
/dashboard          → Dashboard ringkasan
/archives           → Daftar arsip (list + filter)
/archives/new       → Form tambah arsip
/archives/:id       → Detail arsip
/classifications    → CRUD klasifikasi
/users              → CRUD user (admin only)
```

## 💡 Tips

- **Search** berdasarkan no. arsip atau judul
- **Filter** kombinasikan untuk hasil spesifik
- **Badge warna**: Hijau=Aktif, Kuning=Inaktif, Merah=Usul Musnah
- **Admin** dapat hapus/edit, Staff hanya view

## 🏗️ Tech Stack

- React 19 + Vite
- React Router v6
- LocalStorage (mock backend)
- Custom CSS

## 📦 Build Production

```bash
npm run build
npm run preview
```

---

**Ready to use! 🎉**
