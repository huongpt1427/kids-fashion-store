import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import OrderSuccess from "./pages/OrderSuccess";

// Admin
import AdminGuard from "./admin/components/AdminGuard";
import Dashboard from "./admin/pages/Dashboard";
import AdminOrders from "./admin/pages/Orders";
import AdminProducts from "./admin/pages/Products";
import AdminCustomers from "./admin/pages/Customers";
import AdminImports from "./admin/pages/Imports";
import AdminSuppliers from "./admin/pages/Suppliers";

const UserLayout = ({ children }) => (
  <>
    <Header />
    <main className="min-h-screen bg-gray-50">{children}</main>
    <Footer />
  </>
);

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            {/* ── USER ROUTES ── */}
            <Route path="/" element={<UserLayout><Home /></UserLayout>} />
            <Route path="/products" element={<UserLayout><Products /></UserLayout>} />
            <Route path="/products/:id" element={<UserLayout><ProductDetail /></UserLayout>} />
            <Route path="/cart" element={<UserLayout><Cart /></UserLayout>} />
            <Route path="/checkout" element={<UserLayout><Checkout /></UserLayout>} />
            <Route path="/login" element={<Login />} />
            <Route path="/order-success" element={<OrderSuccess />} />

            {/* ── ADMIN ROUTES ── */}
            <Route path="/admin" element={<AdminGuard><Dashboard /></AdminGuard>} />
            <Route path="/admin/orders" element={<AdminGuard><AdminOrders /></AdminGuard>} />
            <Route path="/admin/products" element={<AdminGuard><AdminProducts /></AdminGuard>} />
            <Route path="/admin/customers" element={<AdminGuard><AdminCustomers /></AdminGuard>} />
            <Route path="/admin/imports" element={<AdminGuard><AdminImports /></AdminGuard>} />
            <Route path="/admin/suppliers" element={<AdminGuard><AdminSuppliers /></AdminGuard>} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;