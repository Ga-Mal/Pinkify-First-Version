# Pinkify | Fashion Redefined

Pinkify is a modern, high-performance fashion e-commerce application built to deliver a premium shopping experience. It features a sleek, responsive design, real-time feedback, and a robust admin management system.

## ✨ Features

- **Modern & Responsive UI**: Built with **Tailwind CSS 4**, featuring glassmorphism, smooth animations, and a mobile-first approach.
- **Product Catalog**: Browse a wide range of fashion items with detailed product views.
- **User Authentication**: Secure Login and Registration powered by **Supabase**.
- **Shopping Cart**: Real-time cart management using **Zustand** for global state.
- **Admin Dashboard**: Dedicated management area for administrators to handle products (Role-Based Access Control).
- **Interactive Elements**: Micro-animations, hover effects, and instant user feedback with **SweetAlert2** and **React Hot Toast**.
- **Contact Form**: Integrated with **Web3Forms** for easy customer communication.

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite
- **Styling**: Tailwind CSS 4, React Icons
- **Routing**: React Router DOM 7
- **State Management**: Zustand
- **Backend & Auth**: Supabase
- **Utilities**: SweetAlert2, React Hot Toast

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- Node.js (Latest LTS recommended)
- npm or yarn

### Installation

1. **Clone the repository** (if applicable) or navigate to the project directory.

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory and add your Supabase and Web3Forms credentials:

   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
   ```

   > **Note**: The application requires these keys to function correctly (Authentication, Database, Contact Form).

4. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   The application will run at `http://localhost:5173`.

## 📂 Project Structure

```text
src/
├── assets/         # Static images and icons
├── components/     # Reusable UI components (Nav, Footer, etc.)
├── data/           # Static data files
├── pages/          # Application views (Home, Cart, Products, etc.)
├── utils/          # Helper functions and configurations
├── zustand/        # State management stores
├── App.jsx         # Main application layout and routing
└── main.jsx        # Entry point
```

## 📜 Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the app for production.
- `npm run preview`: Previews the production build locally.
- `npm run lint`: Runs ESLint to check for code quality issues.
