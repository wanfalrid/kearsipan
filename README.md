# Sistem Manajemen Arsip

Sistem manajemen arsip digital berbasis web menggunakan React + Vite.

## 📋 Fitur Utama

### 1. Autentikasi & Otorisasi

- Login dengan email & password
- Role-based access (Admin & Staff)
- Protected routes
- Session management dengan localStorage

### 2. Dashboard

- Statistik ringkasan arsip (Total, Aktif, Inaktif, Usul Musnah)
- Daftar arsip terbaru
- Ringkasan klasifikasi
- Grafik dan visualisasi data

### 3. Manajemen Arsip

- **List Arsip**: Tabel dengan pagination, search, dan filter
- **Tambah Arsip**: Form lengkap dengan validasi
- **Detail Arsip**: Informasi lengkap dan download file
- **Edit Arsip**: Ubah data arsip (Admin only)
- **Hapus Arsip**: Dengan konfirmasi (Admin only)

**Filter Arsip:**

- Search by nomor/judul
- Filter by klasifikasi
- Filter by status (aktif/inaktif/usul-musnah)
- Filter by rentang tanggal

### 4. Manajemen Klasifikasi

- CRUD klasifikasi arsip
- Kode, nama, deskripsi, dan jenis arsip
- Digunakan dalam form arsip

### 5. Manajemen User (Admin Only)

- CRUD user
- Atur role (Admin/Staff)
- Toggle status aktif/nonaktif
- Tidak bisa menghapus diri sendiri

### 6. Komponen UI

- Toast notifications
- Modal dialogs
- Confirmation dialogs
- Status badges
- Responsive layout
- Loading states

## 🚀 Tech Stack

- **React 19** - UI Framework
- **React Router v6** - Routing
- **Vite** - Build tool & dev server
- **CSS Modules** - Styling
- **LocalStorage** - Mock data persistence

## 📁 Struktur Project

```
src/
├── components/          # Komponen React
│   ├── common/         # Komponen reusable
│   │   ├── Badge.jsx
│   │   ├── ConfirmModal.jsx
│   │   ├── Modal.jsx
│   │   ├── PrivateRoute.jsx
│   │   ├── RoleRoute.jsx
│   │   └── Toast.jsx
│   └── layout/         # Layout komponen
│       ├── DashboardLayout.jsx
│       ├── Sidebar.jsx
│       └── Topbar.jsx
├── data/               # Mock data
│   └── mockData.js
├── hooks/              # Custom hooks
│   ├── useAuth.js
│   ├── useForm.js
│   └── useToast.js
├── pages/              # Halaman aplikasi
│   ├── Archives.jsx
│   ├── ArchiveDetail.jsx
│   ├── NewArchive.jsx
│   ├── Classifications.jsx
│   ├── Dashboard.jsx
│   ├── Login.jsx
│   └── Users.jsx
├── services/           # Service layer / API
│   ├── archiveService.js
│   ├── authService.js
│   ├── classificationService.js
│   └── userService.js
├── utils/              # Utility functions
│   ├── helpers.js
│   ├── storage.js
│   └── validators.js
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## 🔧 Setup & Installation

### Prerequisites

- Node.js (v16 atau lebih baru)
- npm atau yarn

### Installation

1. Clone repository

```bash
git clone <repository-url>
cd kearsipan
```

2. Install dependencies

```bash
npm install
```

3. Jalankan development server

```bash
npm run dev
```

4. Buka browser di `http://localhost:5173`

## 👤 Demo Credentials

### Admin

- **Email**: admin@arsip.local
- **Password**: admin123

### Staff

- **Email**: staff@arsip.local
- **Password**: staff123

## 🎯 Routes

| Route              | Akses         | Deskripsi           |
| ------------------ | ------------- | ------------------- |
| `/login`           | Public        | Halaman login       |
| `/dashboard`       | Authenticated | Dashboard ringkasan |
| `/archives`        | Authenticated | Daftar arsip        |
| `/archives/new`    | Authenticated | Tambah arsip baru   |
| `/archives/:id`    | Authenticated | Detail arsip        |
| `/classifications` | Authenticated | Kelola klasifikasi  |
| `/users`           | Admin only    | Kelola user         |

## 🔐 Authorization Rules

- **Staff**: Dapat mengakses semua route kecuali `/users`
- **Admin**: Dapat mengakses semua route termasuk `/users`
- **Admin**: Dapat menghapus dan mengedit arsip
- **Staff**: Hanya dapat melihat arsip

## 📝 Struktur Data

### Archive

```javascript
{
  id: "string",
  archiveNumber: "ARSIP/001/2025",
  title: "string",
  description: "string",
  classificationId: "string",
  originUnit: "string",
  archiveDate: "2025-11-01",
  status: "aktif" | "inaktif" | "usul-musnah",
  fileUrl: "string",
  createdAt: "ISO string",
  createdBy: "user-id"
}
```

### Classification

```javascript
{
  id: "string",
  code: "KLS-001",
  name: "string",
  description: "string",
  archiveType: "aktif" | "inaktif" | "usul-musnah"
}
```

### User

```javascript
{
  id: "string",
  name: "string",
  email: "string",
  password: "string",
  role: "admin" | "staff",
  isActive: boolean
}
```

## 🛠️ Build untuk Production

```bash
npm run build
```

Build output akan ada di folder `dist/`.

## 📦 API Endpoints (Future Backend)

Saat ini menggunakan mock data di localStorage. Berikut endpoint yang diharapkan:

### Auth

- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user

### Archives

- `GET /api/archives` - Get all archives (with filters)
- `GET /api/archives/:id` - Get archive by ID
- `POST /api/archives` - Create archive
- `PUT /api/archives/:id` - Update archive
- `DELETE /api/archives/:id` - Delete archive

### Classifications

- `GET /api/classifications` - Get all classifications
- `GET /api/classifications/:id` - Get classification by ID
- `POST /api/classifications` - Create classification
- `PUT /api/classifications/:id` - Update classification
- `DELETE /api/classifications/:id` - Delete classification

### Users

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## 🎨 Styling

- Custom CSS dengan BEM-like naming
- Responsive design (mobile-first)
- Consistent color palette
- Modern UI dengan gradients dan shadows

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

MIT License

## 👨‍💻 Developer

Sistem Manajemen Arsip - UAS Project 2025

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
