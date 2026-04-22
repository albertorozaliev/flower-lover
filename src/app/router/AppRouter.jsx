import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from '../../pages/HomePage/HomePage';
import CatalogPage from '../../pages/CatalogPage/CatalogPage';
import AboutPage from '../../pages/AboutPage/AboutPage';
import ProductPage from '../../pages/ProductPage/ProductPage';
import BouquetBuilderPage from '../../pages/BouquetBuilderPage/BouquetBuilderPage';
import FavoritesPage from '../../pages/FavoritesPage/FavoritesPage';
import CartPage from '../../pages/CartPage/CartPage';
import CheckoutPage from '../../pages/CheckoutPage/CheckoutPage';
import LoginPage from '../../pages/LoginPage/LoginPage';
import RegisterPage from '../../pages/RegisterPage/RegisterPage';
import ProfilePage from '../../pages/ProfilePage/ProfilePage';
import OrdersPage from '../../pages/OrdersPage/OrdersPage';
import OrderDetailsPage from '../../pages/OrderDetailsPage/OrderDetailsPage';
import AdminDashboardPage from '../../pages/AdminDashboardPage/AdminDashboardPage';
import AdminProductsPage from '../../pages/AdminProductsPage/AdminProductsPage';
import AdminUsersPage from '../../pages/AdminUsersPage/AdminUsersPage';
import AdminOrdersPage from '../../pages/AdminOrdersPage/AdminOrdersPage';
import NotFoundPage from '../../pages/NotFoundPage/NotFoundPage';

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/catalog" element={<CatalogPage />} />
      <Route path="/catalog/:id" element={<ProductPage />} />
      <Route path="/bouquet-builder" element={<BouquetBuilderPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/profile/orders" element={<OrdersPage />} />
      <Route path="/profile/orders/:id" element={<OrderDetailsPage />} />

      <Route path="/admin" element={<AdminDashboardPage />} />
      <Route path="/admin/products" element={<AdminProductsPage />} />
      <Route path="/admin/users" element={<AdminUsersPage />} />
      <Route path="/admin/orders" element={<AdminOrdersPage />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRouter;
