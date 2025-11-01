# 📂 Struktur Project - Sistem Manajemen Arsip

```
kearsipan/
│
├── public/                      # Static assets
│
├── src/
│   ├── assets/                  # Images, icons, etc
│   │
│   ├── components/              # React Components
│   │   ├── common/             # Reusable components
│   │   │   ├── Badge.jsx       # Status badge component
│   │   │   ├── Badge.css
│   │   │   ├── ConfirmModal.jsx # Confirmation dialog
│   │   │   ├── ConfirmModal.css
│   │   │   ├── Modal.jsx       # Generic modal
│   │   │   ├── Modal.css
│   │   │   ├── PrivateRoute.jsx # Route protection
│   │   │   ├── RoleRoute.jsx   # Role-based route
│   │   │   ├── Toast.jsx       # Notification toast
│   │   │   └── Toast.css
│   │   │
│   │   └── layout/             # Layout components
│   │       ├── DashboardLayout.jsx # Main layout wrapper
│   │       ├── DashboardLayout.css
│   │       ├── Sidebar.jsx     # Navigation sidebar
│   │       ├── Sidebar.css
│   │       ├── Topbar.jsx      # Top navigation bar
│   │       └── Topbar.css
│   │
│   ├── data/                   # Mock data
│   │   └── mockData.js         # Mock users, archives, classifications
│   │
│   ├── hooks/                  # Custom React hooks
│   │   ├── useAuth.jsx         # Authentication hook
│   │   ├── useForm.js          # Form handling hook
│   │   └── useToast.js         # Toast notification hook
│   │
│   ├── pages/                  # Page components
│   │   ├── ArchiveDetail.jsx   # Archive detail page
│   │   ├── ArchiveDetail.css
│   │   ├── ArchiveForm.css     # Shared form styles
│   │   ├── Archives.jsx        # Archive list page
│   │   ├── Archives.css
│   │   ├── Classifications.jsx # Classifications page
│   │   ├── Classifications.css
│   │   ├── Dashboard.jsx       # Dashboard page
│   │   ├── Dashboard.css
│   │   ├── Login.jsx           # Login page
│   │   ├── Login.css
│   │   ├── NewArchive.jsx      # New archive form
│   │   ├── Users.jsx           # Users management page
│   │   └── Users.css
│   │
│   ├── services/               # API/Service layer
│   │   ├── archiveService.js   # Archive CRUD operations
│   │   ├── authService.js      # Authentication service
│   │   ├── classificationService.js # Classification CRUD
│   │   └── userService.js      # User CRUD operations
│   │
│   ├── utils/                  # Utility functions
│   │   ├── helpers.js          # Helper functions (date, format, etc)
│   │   ├── storage.js          # LocalStorage wrapper
│   │   └── validators.js       # Form validation utilities
│   │
│   ├── App.jsx                 # Main App component (Routes)
│   ├── App.css                 # Global app styles
│   ├── main.jsx                # Entry point
│   └── index.css               # Base CSS reset & globals
│
├── .gitignore
├── eslint.config.js            # ESLint configuration
├── index.html                  # HTML template
├── package.json                # Dependencies & scripts
├── README.md                   # Project documentation
├── PANDUAN.md                  # User guide (Indonesian)
├── CHECKLIST.md                # Requirements checklist
├── QUICKSTART.md               # Quick start guide
└── vite.config.js              # Vite configuration
```

## 📋 Penjelasan Struktur

### 🎨 Components

#### **common/** - Komponen Reusable

Komponen yang bisa dipakai di berbagai tempat:

- `Badge` - Label status dengan warna
- `Modal` - Dialog popup generic
- `ConfirmModal` - Modal konfirmasi khusus
- `Toast` - Notifikasi floating
- `PrivateRoute` - Wrapper untuk route yang perlu auth
- `RoleRoute` - Wrapper untuk route dengan role tertentu

#### **layout/** - Komponen Layout

Struktur layout aplikasi:

- `DashboardLayout` - Wrapper layout utama
- `Sidebar` - Menu navigasi samping
- `Topbar` - Header dengan info user & logout

### 📄 Pages

Setiap halaman punya file JSX dan CSS sendiri:

- `Login` - Halaman login
- `Dashboard` - Dashboard ringkasan
- `Archives` - List arsip dengan filter
- `NewArchive` - Form tambah arsip
- `ArchiveDetail` - Detail arsip
- `Classifications` - CRUD klasifikasi
- `Users` - CRUD user (admin only)

### 🎣 Hooks

Custom hooks untuk logic reusable:

- `useAuth` - State & function untuk authentication
- `useForm` - Handle form state & validation
- `useToast` - Show/hide toast notifications

### 🔧 Services

Service layer untuk operasi data (mock API):

- `authService` - Login, logout, get current user
- `archiveService` - CRUD arsip + statistics
- `classificationService` - CRUD klasifikasi
- `userService` - CRUD user

### 🛠️ Utils

Utility functions:

- `helpers.js` - Format date, generate ID, dll
- `storage.js` - Wrapper localStorage
- `validators.js` - Rules validasi form

### 💾 Data

- `mockData.js` - Data dummy untuk development

## 🔄 Data Flow

```
Component → Service → LocalStorage
    ↓
   Hook (useAuth, useForm)
    ↓
 Component Update
```

## 🎯 Naming Conventions

### Files

- Components: `PascalCase.jsx`
- Styles: `PascalCase.css`
- Services: `camelCase.js`
- Utils: `camelCase.js`
- Hooks: `useCamelCase.js`

### CSS Classes

- BEM-like: `.component-name__element--modifier`
- Utility: `.text-center`, `.mt-20`

### Functions

- camelCase: `getUserData()`, `handleSubmit()`
- Events: `handleClick()`, `onSubmit()`

## 📦 Dependencies

### Production

- `react` - UI framework
- `react-dom` - DOM rendering
- `react-router-dom` - Routing

### Development

- `vite` - Build tool
- `eslint` - Linting
- `@vitejs/plugin-react` - Vite React plugin

## 🚀 Scripts

```json
{
  "dev": "vite", // Development server
  "build": "vite build", // Production build
  "preview": "vite preview", // Preview production build
  "lint": "eslint ." // Run linter
}
```

## 📝 Best Practices

### Component Structure

```jsx
// 1. Imports
import { useState } from "react";
import ComponentName from "./Component";
import "./Component.css";

// 2. Component Definition
const MyComponent = () => {
  // 3. State & Hooks
  const [state, setState] = useState();

  // 4. Functions
  const handleClick = () => {};

  // 5. Effects
  useEffect(() => {}, []);

  // 6. Render
  return <div>...</div>;
};

// 7. Export
export default MyComponent;
```

### Service Structure

```javascript
const Service = {
  async getAll() {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    // Get data from storage
    const data = storage.getData();

    // Return data
    return data;
  },
};

export default Service;
```

## 🔐 Security Notes

- Password tidak pernah di-return dari service
- Auth check sebelum render protected routes
- Validasi input di client side
- (Production: Perlu validasi server side juga)

## 🎨 Styling Strategy

1. **Global Styles** (`index.css`) - Reset, base
2. **Component Styles** - Scoped per component
3. **Utility Classes** - Helper classes
4. **Responsive** - Mobile-first approach

---

**Struktur ini mengikuti best practices React & maintainability! 🏗️**
