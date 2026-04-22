import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Package, Heart, Settings, ShoppingBag, LogOut, ChevronRight, Menu, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { getUserOrders, type Order } from "@/lib/orders";
import { getProducts, type Product } from "@/lib/products";
import { toast } from "sonner";

const tabs = [
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "saved", label: "Saved Products", icon: Heart },
  { id: "profile", label: "Profile Settings", icon: Settings },
];

export default function DashboardPage() {
  const { user, isLoading: authLoading, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("orders");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [profileForm, setProfileForm] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [profileLoading, setProfileLoading] = useState(false);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/login");
    }
  }, [authLoading, user, navigate]);

  // Fetch orders when authenticated and orders tab active
  useEffect(() => {
    if (user && activeTab === "orders") {
      setOrdersLoading(true);
      getUserOrders()
        .then(setOrders)
        .catch((err) => {
          console.error("Failed to fetch orders", err);
          toast.error("Could not load orders");
        })
        .finally(() => setOrdersLoading(false));
    }
  }, [user, activeTab]);

  // Fetch products for saved tab (could be user-specific later)
  useEffect(() => {
    if (activeTab === "saved") {
      setProductsLoading(true);
      getProducts()
        .then(setProducts)
        .catch(() => toast.error("Could not load products"))
        .finally(() => setProductsLoading(false));
    }
  }, [activeTab]);

  // Set profile form when user loads
  useEffect(() => {
    if (user) {
      setProfileForm({
        name: user.name,
        email: user.email,
        phone: "", // backend doesn't have phone yet – keep as empty
      });
    }
  }, [user]);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileLoading(true);
    // TODO: implement API endpoint for updating profile
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast.success("Profile updated (demo)");
    setProfileLoading(false);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return null; // redirecting
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20 sm:pt-24 pb-16 sm:pb-20">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-foreground">My Dashboard</h1>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg border border-border text-muted-foreground hover:text-foreground"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          <div className="grid lg:grid-cols-[260px_1fr] gap-6 sm:gap-8">
            {/* Sidebar */}
            <div className={`bg-card rounded-2xl border border-border p-4 shadow-card h-fit ${sidebarOpen ? "block" : "hidden lg:block"}`}>
              <div className="flex items-center gap-3 p-3 mb-4">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">{user.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                </div>
              </div>
              <nav className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => { setActiveTab(tab.id); setSidebarOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      activeTab === tab.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <tab.icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                ))}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/5 transition-colors"
                >
                  <LogOut className="h-4 w-4" /> Sign Out
                </button>
              </nav>
            </div>

            {/* Content */}
            <div className="bg-card rounded-2xl border border-border p-4 sm:p-6 shadow-card">
              {activeTab === "orders" && (
                <div>
                  <h2 className="font-heading text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6">Order History</h2>
                  {ordersLoading ? (
                    <div className="flex justify-center py-12">
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    </div>
                  ) : orders.length === 0 ? (
                    <p className="text-muted-foreground text-center py-12">No orders yet.</p>
                  ) : (
                    <div className="space-y-3 sm:space-y-4">
                      {orders.map((order) => (
                        <div key={order.id} className="flex items-center justify-between p-3 sm:p-4 bg-muted rounded-xl gap-3">
                          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                            <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                              <Package className="h-4 sm:h-5 w-4 sm:w-5" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-foreground truncate">Order #{order.id}</p>
                              <p className="text-xs text-muted-foreground truncate">
                                {order.items.map(i => i.name).join(", ")} · {new Date(order.created_at).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="text-sm font-bold text-foreground">${order.total}</p>
                            <span className={`text-xs font-medium ${order.status === "delivered" ? "text-success" : "text-primary"}`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === "saved" && (
                <div>
                  <h2 className="font-heading text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6">Saved Products</h2>
                  {productsLoading ? (
                    <div className="flex justify-center py-12">
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    </div>
                  ) : products.length === 0 ? (
                    <p className="text-muted-foreground text-center py-12">No products found.</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      {products.slice(0, 4).map((p) => (
                        <Link key={p.id} to={`/product/${p.id}`} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-muted rounded-xl hover:bg-muted/80 transition-colors">
                          <img src={p.image} alt={p.name} className="h-14 w-14 sm:h-16 sm:w-16 rounded-xl object-cover flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-foreground truncate">{p.name}</p>
                            <p className="text-base sm:text-lg font-bold text-primary font-heading">${p.price}</p>
                          </div>
                          <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === "profile" && (
                <div>
                  <h2 className="font-heading text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6">Profile Settings</h2>
                  <form onSubmit={handleProfileUpdate} className="space-y-4 max-w-lg">
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Full Name</label>
                      <input
                        type="text"
                        value={profileForm.name}
                        onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                        className="w-full border border-border bg-background text-sm px-4 py-3 rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Email</label>
                      <input
                        type="email"
                        value={profileForm.email}
                        onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                        className="w-full border border-border bg-background text-sm px-4 py-3 rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Phone</label>
                      <input
                        type="tel"
                        value={profileForm.phone}
                        onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                        placeholder="Optional"
                        className="w-full border border-border bg-background text-sm px-4 py-3 rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={profileLoading}
                      className="bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl hover:bg-primary/90 transition-colors text-sm w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {profileLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                      {profileLoading ? "Saving..." : "Save Changes"}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}