# Panduan Penggunaan Sistem Manajemen Arsip

## 🚀 Cara Menjalankan Aplikasi

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Jalankan Development Server**

   ```bash
   npm run dev
   ```

3. **Buka Browser**
   - Buka `http://localhost:5173`
   - Login dengan kredensial demo

## 👤 Akun Demo

### Admin Account

- **Email**: `admin@arsip.local`
- **Password**: `admin123`
- **Hak Akses**: Full access ke semua fitur

### Staff Account

- **Email**: `staff@arsip.local`
- **Password**: `staff123`
- **Hak Akses**: Terbatas (tidak bisa kelola user)

## 📚 Panduan Fitur

### 1. Login

1. Masukkan email dan password
2. Klik tombol "Login"
3. Akan diarahkan ke Dashboard

### 2. Dashboard

- Lihat statistik ringkasan arsip
- Lihat arsip terbaru
- Lihat daftar klasifikasi
- Klik menu di sidebar untuk navigasi

### 3. Kelola Arsip

#### Lihat Daftar Arsip

1. Klik menu "Arsip" di sidebar
2. Gunakan search untuk mencari arsip
3. Gunakan filter untuk menyaring data:
   - Filter by Klasifikasi
   - Filter by Status
   - Filter by Tanggal
4. Klik "Clear" untuk reset filter

#### Tambah Arsip Baru

1. Klik tombol "➕ Tambah Arsip"
2. Isi form dengan data:
   - No. Arsip (required)
   - Judul (required)
   - Deskripsi (optional)
   - Klasifikasi (required)
   - Status (required)
   - Unit/Asal (required)
   - Tanggal Arsip (required)
   - Upload File (required, max 10MB)
3. Klik "Simpan Arsip"
4. Akan muncul notifikasi sukses
5. Diarahkan kembali ke daftar arsip

#### Lihat Detail Arsip

1. Di daftar arsip, klik judul arsip atau icon 👁️
2. Akan muncul halaman detail dengan:
   - Informasi lengkap arsip
   - Metadata (tanggal dibuat, dll)
   - Tombol download file
3. Admin dapat menghapus arsip dengan tombol "🗑️ Hapus Arsip"

### 4. Kelola Klasifikasi

#### Lihat Daftar Klasifikasi

1. Klik menu "Klasifikasi" di sidebar
2. Tampil tabel klasifikasi

#### Tambah Klasifikasi

1. Klik tombol "➕ Tambah Klasifikasi"
2. Isi form modal:
   - Kode Klasifikasi (contoh: KLS-001)
   - Nama Klasifikasi
   - Uraian
   - Jenis Arsip (Aktif/Inaktif/Usul Musnah)
3. Klik "Simpan"

#### Edit Klasifikasi

1. Klik icon ✏️ pada baris klasifikasi
2. Edit data di form modal
3. Klik "Simpan"

#### Hapus Klasifikasi

1. Klik icon 🗑️ pada baris klasifikasi
2. Konfirmasi penghapusan
3. Klik "Hapus"

### 5. Kelola User (Admin Only)

#### Lihat Daftar User

1. Klik menu "User" di sidebar (hanya admin)
2. Tampil tabel user

#### Tambah User

1. Klik tombol "➕ Tambah User"
2. Isi form modal:
   - Nama
   - Email
   - Password (min. 6 karakter)
   - Role (Admin/Staff)
3. Klik "Simpan"

#### Edit User

1. Klik icon ✏️ pada baris user
2. Edit data (password optional)
3. Klik "Simpan"

#### Nonaktifkan/Aktifkan User

1. Klik icon ⏸️ untuk nonaktifkan
2. Klik icon ▶️ untuk aktifkan kembali

#### Hapus User

1. Klik icon 🗑️ pada baris user
2. Konfirmasi penghapusan
3. Klik "Hapus"
4. **Catatan**: Tidak bisa menghapus diri sendiri

### 6. Logout

1. Klik tombol "🚪 Logout" di pojok kanan atas
2. Konfirmasi logout
3. Akan diarahkan ke halaman login

## 🎯 Tips Penggunaan

### Filter & Search

- Gunakan kombinasi filter untuk hasil lebih spesifik
- Search berfungsi untuk No. Arsip dan Judul
- Filter tanggal menggunakan range (dari-sampai)

### Pagination

- Default: 10 data per halaman
- Gunakan tombol "Previous" dan "Next" untuk navigasi
- Total data dan halaman ditampilkan di tengah

### Validasi Form

- Field dengan tanda `*` wajib diisi
- Error akan muncul di bawah field yang salah
- Form tidak bisa disubmit jika ada error

### Status Arsip

- **Aktif** (hijau): Arsip yang masih aktif digunakan
- **Inaktif** (kuning): Arsip yang sudah tidak aktif
- **Usul Musnah** (merah): Arsip yang diusulkan untuk dimusnahkan

### Upload File

- Tipe file yang didukung: PDF, JPG, PNG
- Ukuran maksimal: 10MB
- File akan disimpan dengan path mock (untuk demo)

## ⚠️ Catatan Penting

### Data Storage

- Saat ini data disimpan di **localStorage** browser
- Data akan hilang jika localStorage dihapus
- Jika ingin reset data, clear localStorage atau refresh

### Mock Features

- File upload hanya simulasi (tidak benar-benar upload ke server)
- Download file menampilkan alert (karena file mock)
- Dalam production, perlu backend API untuk fitur ini

### Role & Permissions

- **Admin**: Full access semua fitur
- **Staff**: Tidak bisa:
  - Kelola user
  - Hapus arsip
  - Edit arsip

### Browser Compatibility

- Pastikan menggunakan browser modern
- Disarankan: Chrome, Firefox, Safari, Edge (versi terbaru)
- JavaScript harus enabled

## 🐛 Troubleshooting

### Aplikasi tidak bisa diakses

- Pastikan server development sudah running (`npm run dev`)
- Cek console browser untuk error
- Pastikan port 5173 tidak digunakan aplikasi lain

### Tidak bisa login

- Pastikan menggunakan email dan password yang benar
- Cek console browser untuk error
- Clear localStorage dan coba lagi

### Data hilang

- Data disimpan di localStorage browser
- Jangan clear browser data jika ingin menyimpan data
- Untuk reset data, gunakan localStorage.clear() di console

### Error saat submit form

- Pastikan semua field required sudah diisi
- Cek validasi error di bawah setiap field
- Pastikan file tidak melebihi 10MB

## 📞 Support

Jika menemui masalah atau butuh bantuan:

1. Cek dokumentasi di README.md
2. Cek console browser untuk error message
3. Periksa network tab untuk request/response

## 🔄 Update & Maintenance

### Update Dependencies

```bash
npm update
```

### Build untuk Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

**Selamat menggunakan Sistem Manajemen Arsip! 📚**
