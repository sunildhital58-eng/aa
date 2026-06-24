import { Route, Switch, Router as WouterRouter } from "wouter";
import { CartProvider } from "@/contexts/CartContext";
import { AdminProvider, useAdmin } from "@/contexts/AdminContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import Shop from "@/pages/Shop";
import ProductDetail from "@/pages/ProductDetail";
import Cart from "@/pages/Cart";
import Checkout from "@/pages/Checkout";
import Gallery from "@/pages/Gallery";
import Contact from "@/pages/Contact";
import Orders from "@/pages/Orders";
import Appointment from "@/pages/Appointment";
import BeforeAfter from "@/pages/BeforeAfter";
import AdminLogin from "@/pages/admin/AdminLogin";
import AdminLayout from "@/pages/admin/AdminLayout";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminBanners from "@/pages/admin/AdminBanners";
import AdminProducts from "@/pages/admin/AdminProducts";
import AdminGallery from "@/pages/admin/AdminGallery";
import AdminOrders from "@/pages/admin/AdminOrders";
import AdminSettings from "@/pages/admin/AdminSettings";
import AdminAppointments from "@/pages/admin/AdminAppointments";
import AdminServices from "@/pages/admin/AdminServices";
import AdminDentists from "@/pages/admin/AdminDentists";
import NotFound from "@/pages/not-found";
import { useLocation } from "wouter";

function ProtectedAdmin({ children }: { children: React.ReactNode }) {
  const { isAdmin } = useAdmin();
  const [, setLocation] = useLocation();
  if (!isAdmin) {
    setLocation("/admin");
    return null;
  }
  return <AdminLayout>{children}</AdminLayout>;
}

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/">
        {() => <PublicLayout><Home /></PublicLayout>}
      </Route>
      <Route path="/shop">
        {() => <PublicLayout><Shop /></PublicLayout>}
      </Route>
      <Route path="/product/:id">
        {() => <PublicLayout><ProductDetail /></PublicLayout>}
      </Route>
      <Route path="/cart">
        {() => <PublicLayout><Cart /></PublicLayout>}
      </Route>
      <Route path="/checkout">
        {() => <PublicLayout><Checkout /></PublicLayout>}
      </Route>
      <Route path="/gallery">
        {() => <PublicLayout><Gallery /></PublicLayout>}
      </Route>
      <Route path="/contact">
        {() => <PublicLayout><Contact /></PublicLayout>}
      </Route>
      <Route path="/orders">
        {() => <PublicLayout><Orders /></PublicLayout>}
      </Route>
      <Route path="/appointment">
        {() => <PublicLayout><Appointment /></PublicLayout>}
      </Route>
      <Route path="/before-after">
        {() => <PublicLayout><BeforeAfter /></PublicLayout>}
      </Route>

      {/* Admin */}
      <Route path="/admin">
        {() => <AdminLogin />}
      </Route>
      <Route path="/admin/dashboard">
        {() => <ProtectedAdmin><AdminDashboard /></ProtectedAdmin>}
      </Route>
      <Route path="/admin/appointments">
        {() => <ProtectedAdmin><AdminAppointments /></ProtectedAdmin>}
      </Route>
      <Route path="/admin/services">
        {() => <ProtectedAdmin><AdminServices /></ProtectedAdmin>}
      </Route>
      <Route path="/admin/dentists">
        {() => <ProtectedAdmin><AdminDentists /></ProtectedAdmin>}
      </Route>
      <Route path="/admin/banners">
        {() => <ProtectedAdmin><AdminBanners /></ProtectedAdmin>}
      </Route>
      <Route path="/admin/products">
        {() => <ProtectedAdmin><AdminProducts /></ProtectedAdmin>}
      </Route>
      <Route path="/admin/gallery">
        {() => <ProtectedAdmin><AdminGallery /></ProtectedAdmin>}
      </Route>
      <Route path="/admin/orders">
        {() => <ProtectedAdmin><AdminOrders /></ProtectedAdmin>}
      </Route>
      <Route path="/admin/settings">
        {() => <ProtectedAdmin><AdminSettings /></ProtectedAdmin>}
      </Route>

      <Route>
        {() => <NotFound />}
      </Route>
    </Switch>
  );
}

export default function App() {
  return (
    <AdminProvider>
      <CartProvider>
        <WouterRouter>
          <Router />
        </WouterRouter>
      </CartProvider>
    </AdminProvider>
  );
}
