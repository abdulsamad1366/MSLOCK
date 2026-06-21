import React from 'react';
import { BrowserRouter, Routes, Route, Outlet, Navigate, useLocation } from 'react-router-dom';

// Context Providers
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

// Hooks
import { useAuth } from './hooks/useAuth';

// Components
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/product/CartDrawer';

// Customer Pages
import { Home } from './pages/customer/Home';
import { Shop } from './pages/customer/Shop';
import { ProductDetail } from './pages/customer/ProductDetail';
import { About } from './pages/customer/About';
import { Partner } from './pages/customer/Partner';
import { Blog } from './pages/customer/Blog';

// Admin Pages
import { Login } from './pages/admin/Login';
import { Dashboard } from './pages/admin/Dashboard';
import { ProductManager } from './pages/admin/ProductManager';
import { OrderManager } from './pages/admin/OrderManager';

/**
 * Route protection wrapper for admin roles.
 * Redirects unauthenticated users or non-admin roles to the admin login page.
 */
const ProtectedRoute = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated || user?.role !== 'admin') {
    // Keep track of the page they wanted to visit
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return children;
};

/**
 * Main customer layout containing sticky Navbar, main content, Footer, and Cart Drawer.
 */
const StoreLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-surface-light">
      <Navbar />
      <div className="flex-grow">
        <Outlet />
      </div>
      <Footer />
      <CartDrawer />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            {/* Front Store Routes */}
            <Route path="/" element={<StoreLayout />}>
              <Route index element={<Home />} />
              <Route path="shop" element={<Shop />} />
              <Route path="shop/:id" element={<ProductDetail />} />
              <Route path="about" element={<About />} />
              <Route path="partner" element={<Partner />} />
              <Route path="blog" element={<Blog />} />
            </Route>

            {/* Admin Login (Standalone layout) */}
            <Route path="/admin/login" element={
              <>
                <Navbar />
                <Login />
                <Footer />
                <CartDrawer />
              </>
            } />

            {/* Protected Admin Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/products"
              element={
                <ProtectedRoute>
                  <ProductManager />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/orders"
              element={
                <ProtectedRoute>
                  <OrderManager />
                </ProtectedRoute>
              }
            />

            {/* Fallback redirection to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
