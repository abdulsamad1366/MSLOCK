# Malik Hardware E-Commerce Scaffold

A complete, premium B2C and B2B React e-commerce application for **Malik Hardware** using Vite, React Router v6, Tailwind CSS v3, and Context API.

## Project Vision & Vibe
Established in 1972, Malik Hardware represents security, reliability, and architectural luxury. The interface follows an industrial aesthetic with rich red highlights, premium gold luxury accents, matte black structures, and clean white product presentations.

---

## 🛠️ Getting Started

Follow these steps to run the Malik Hardware application locally:

### 1. Clone the repository
Ensure you are in the project folder root:
```bash
# Navigate to project root
cd mslock
```

### 2. Install dependencies
Install all required Node modules:
```bash
npm install
```

### 3. Run Development Server
Start the development server with Hot Module Replacement (HMR):
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Create Production Build
Verify the production build compiles cleanly:
```bash
npm run build
```

---

## 🎨 Tailwind CSS Design Tokens

The following brand-specific color utility classes are configured in `tailwind.config.js` and should be used strictly:

| Brand Color | Hex Value | Tailwind Class | Usage Description |
| :--- | :--- | :--- | :--- |
| **Primary Action Red** | `#D32F2F` | `bg-brand-red` / `text-brand-red` | Primary Action elements, Sticky Navbar background |
| **Hover State Red** | `#B71C1C` | `bg-brand-red-dark` | Button hover state, interactive links |
| **Structure Black** | `#1A1A1A` | `bg-brand-black` / `text-brand-black` | Headings, Footer background, Admin Portal sidebar |
| **Luxury Accent Gold** | `#C5A059` | `bg-brand-gold` / `text-brand-gold` | Secondary accents, star ratings, premium knurled hardware tags |
| **Luxury Bright Gold** | `#D4AF37` | `bg-brand-gold-light` / `text-brand-gold-light` | Highlight states, gold badges, subtle accent rings |
| **Section Background Light** | `#F4F4F4` | `bg-surface-light` | Page layout backdrops, form sheets |
| **Card White** | `#FFFFFF` | `bg-surface-white` | Product cards, dialog panels, white-bg illustrations |

### Fonts Configuration
- **Heading Font**: Montserrat (`font-heading`)
- **Body Font**: Roboto (`font-body`)

---

## 🔐 Administrative Access Credentials

To log into the administrator portal (`/admin`), navigate to the **Admin Login** button on the top right:
- **Operator ID / Username**: `admin`
- **Secure Access Token / Password**: `admin1972`

Once authorized, you can access the operational dashboard, product inventory manager, and trade logistics tracking panels.

---

## 📁 Repository Structure

```text
malik-hardware/
├── public/
│   └── favicon.ico         # Custom locksmith SVG favicon data
├── src/
│   ├── components/
│   │   ├── common/         # Button.jsx, Input.jsx, Badge.jsx
│   │   ├── layout/         # Navbar.jsx, Footer.jsx, AdminSidebar.jsx
│   │   └── product/        # ProductCard.jsx, CategoryCircle.jsx, CartDrawer.jsx
│   ├── pages/
│   │   ├── customer/       # Home.jsx, Shop.jsx, ProductDetail.jsx, About.jsx, Partner.jsx, Blog.jsx
│   │   └── admin/          # Login.jsx, Dashboard.jsx, ProductManager.jsx, OrderManager.jsx
│   ├── context/            # CartContext.jsx, AuthContext.jsx
│   ├── data/               # products.js, categories.js
│   ├── hooks/              # useCart.js, useAuth.js
│   ├── utils/              # formatters.js
│   ├── App.jsx
│   └── main.jsx
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```
