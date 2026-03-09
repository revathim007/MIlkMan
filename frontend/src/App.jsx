import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import AdminCustomers from './pages/AdminCustomers';
import AdminCategories from './pages/AdminCategories';
import AdminProducts from './pages/AdminProducts';
import AdminOrders from './pages/AdminOrders';
import AdminSubscriptions from './pages/AdminSubscriptions';
import CustomerDashboard from './pages/CustomerDashboard';
import CustomerProducts from './pages/CustomerProducts';
import CustomerCart from './pages/CustomerCart';
import CustomerCheckout from './pages/CustomerCheckout';
import CustomerOrders from './pages/CustomerOrders';
import CustomerSubscriptions from './pages/CustomerSubscriptions';
import CustomerProfile from './pages/CustomerProfile';
import { useContext } from 'react';
import AuthContext from './context/AuthContext';

const ProtectedRoute = ({ children, role }) => {
  const { user } = useContext(AuthContext);
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return children;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <Toaster position="top-right" />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Admin Routes */}
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute role="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/customers" 
              element={
                <ProtectedRoute role="admin">
                  <AdminCustomers />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/categories" 
              element={
                <ProtectedRoute role="admin">
                  <AdminCategories />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/products" 
              element={
                <ProtectedRoute role="admin">
                  <AdminProducts />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/orders" 
              element={
                <ProtectedRoute role="admin">
                  <AdminOrders />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/subscriptions" 
              element={
                <ProtectedRoute role="admin">
                  <AdminSubscriptions />
                </ProtectedRoute>
              } 
            />

            {/* Customer Routes */}
            <Route 
              path="/customer" 
              element={
                <ProtectedRoute role="customer">
                  <CustomerDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/customer/products" 
              element={
                <ProtectedRoute role="customer">
                  <CustomerProducts />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/customer/cart" 
              element={
                <ProtectedRoute role="customer">
                  <CustomerCart />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/customer/checkout" 
              element={
                <ProtectedRoute role="customer">
                  <CustomerCheckout />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/customer/orders" 
              element={
                <ProtectedRoute role="customer">
                  <CustomerOrders />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/customer/subscriptions" 
              element={
                <ProtectedRoute role="customer">
                  <CustomerSubscriptions />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/customer/profile" 
              element={
                <ProtectedRoute role="customer">
                  <CustomerProfile />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
