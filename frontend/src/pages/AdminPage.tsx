import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  Users,
  Package,
  ShoppingBag,
  BarChart3,
  Search,
  Menu,
  Plus,
  Pencil,
  Trash2,
  Loader2,
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

// Admin API services
import { getAdminProducts, createProduct, updateProduct, deleteProduct, type AdminProduct, type ProductFormData } from "@/lib/admin/products";
import { getAdminUsers, updateUserRole, deleteUser, type AdminUser } from "@/lib/admin/users";
import { getAdminArticles, createArticle, updateArticle, deleteArticle, type AdminArticle, type ArticleFormData } from "@/lib/admin/articles";
import { getAdminOrders, updateOrderStatus, type AdminOrder } from "@/lib/admin/orders";

// UI Components
import { ImageUpload } from "@/components/ImageUpload";
import { GalleryUpload } from "@/components/GalleryUpload";

const adminTabs = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "users", label: "Users", icon: Users },
  { id: "products", label: "Products", icon: Package },
  { id: "articles", label: "Articles", icon: Package },
  { id: "orders", label: "Orders", icon: ShoppingBag },
];

// ---------- Users Modal ----------
function UserModal({
  isOpen,
  onClose,
  user,
  onSuccess,
}: {
  isOpen: boolean;
  onClose: () => void;
  user: AdminUser | null;
  onSuccess: () => void;
}) {
  const [role, setRole] = useState(user?.role || "user");
  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (user) setRole(user.role);
  }, [user]);

  const handleSubmit = async () => {
    if (!user) return;
    setLoading(true);
    try {
      await updateUserRole(user.id, role);
      toast.success("User role updated");
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      onSuccess();
      onClose();
    } catch {
      toast.error("Update failed");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-card rounded-2xl w-full max-w-md p-6">
        <h2 className="text-xl font-bold mb-4">Edit User</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input type="text" value={user.name} disabled className="w-full border border-border bg-muted rounded-lg px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input type="email" value={user.email} disabled className="w-full border border-border bg-muted rounded-lg px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full border border-border rounded-lg px-3 py-2">
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button onClick={onClose} className="px-4 py-2 border rounded-lg hover:bg-muted">Cancel</button>
            <button onClick={handleSubmit} disabled={loading} className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 flex items-center gap-2">
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Product Modal ----------
function ProductModal({
  isOpen,
  onClose,
  product,
  onSuccess,
}: {
  isOpen: boolean;
  onClose: () => void;
  product?: AdminProduct | null;
  onSuccess: () => void;
}) {
  const [formData, setFormData] = useState<ProductFormData>({
    name: "",
    tagline: "",
    description: "",
    price: 0,
    old_price: null,
    image: "",
    category: "starter",
    featured: false,
    age_range: "",
    parts: 0,
    in_stock: true,
    stock: 0,
    rating: 0,
    reviews_count: 0,
    specs: [],
    highlights: [],
    gallery: [],
  });
  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        tagline: product.tagline || "",
        description: product.description,
        price: product.price,
        old_price: product.old_price ?? null,
        image: product.image,
        category: product.category,
        featured: product.featured || false,
        age_range: product.age_range || "",
        parts: product.parts || 0,
        in_stock: product.in_stock,
        stock: product.stock,
        rating: product.rating || 0,
        reviews_count: product.reviews_count || 0,
        specs: product.specs || [],
        highlights: product.highlights || [],
        gallery: product.gallery || [],
      });
    } else {
      setFormData({
        name: "",
        tagline: "",
        description: "",
        price: 0,
        old_price: null,
        image: "",
        category: "starter",
        featured: false,
        age_range: "",
        parts: 0,
        in_stock: true,
        stock: 0,
        rating: 0,
        reviews_count: 0,
        specs: [],
        highlights: [],
        gallery: [],
      });
    }
  }, [product]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (product) {
        await updateProduct(product.id, formData);
        toast.success("Product updated");
      } else {
        await createProduct(formData);
        toast.success("Product created");
      }
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
      onSuccess();
      onClose();
    } catch (err: any) {
      console.error("Product save error:", err);
      const response = err.response?.data;
      if (response?.errors) {
        const errorMessages = Object.values(response.errors).flat().join(", ");
        toast.error(`Validation error: ${errorMessages}`);
      } else if (response?.message) {
        toast.error(response.message);
      } else {
        toast.error("Operation failed");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleArrayField = (field: "specs" | "highlights", value: string) => {
    if (field === "specs") {
      const lines = value.split("\n").filter(l => l.trim());
      const parsed = lines.map(line => {
        const [label, val] = line.split(":").map(s => s.trim());
        return { label: label || "", value: val || "" };
      });
      setFormData(prev => ({ ...prev, [field]: parsed }));
    } else {
      const arr = value.split("\n").filter(l => l.trim());
      setFormData(prev => ({ ...prev, [field]: arr }));
    }
  };

  const getArrayFieldValue = (field: "specs" | "highlights"): string => {
    if (field === "specs") {
      return (formData.specs as { label: string; value: string }[]).map(s => `${s.label}: ${s.value}`).join("\n");
    }
    return (formData[field] as string[]).join("\n");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-card rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
        <h2 className="text-xl font-bold mb-4">{product ? "Edit Product" : "Add Product"}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full border border-border bg-background rounded-lg px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Price *</label>
              <input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                required
                className="w-full border border-border bg-background rounded-lg px-3 py-2"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Tagline</label>
            <input
              type="text"
              value={formData.tagline}
              onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
              className="w-full border border-border bg-background rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              required
              className="w-full border border-border bg-background rounded-lg px-3 py-2"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Main Image</label>
              <ImageUpload value={formData.image} onChange={(url) => setFormData({ ...formData, image: url })} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full border border-border bg-background rounded-lg px-3 py-2"
              >
                <option value="starter">Starter</option>
                <option value="advanced">Advanced</option>
                <option value="professional">Professional</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Stock *</label>
              <input
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) })}
                required
                className="w-full border border-border bg-background rounded-lg px-3 py-2"
              />
            </div>
            <div className="flex items-center gap-2 mt-6">
              <input
                type="checkbox"
                checked={formData.in_stock}
                onChange={(e) => setFormData({ ...formData, in_stock: e.target.checked })}
                id="in_stock"
                className="h-4 w-4"
              />
              <label htmlFor="in_stock" className="text-sm font-medium">In Stock</label>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Age Range</label>
              <input
                type="text"
                value={formData.age_range}
                onChange={(e) => setFormData({ ...formData, age_range: e.target.value })}
                placeholder="8+"
                className="w-full border border-border bg-background rounded-lg px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Parts</label>
              <input
                type="number"
                value={formData.parts}
                onChange={(e) => setFormData({ ...formData, parts: parseInt(e.target.value) })}
                className="w-full border border-border bg-background rounded-lg px-3 py-2"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Specs (one per line: "Label: Value")</label>
            <textarea
              value={getArrayFieldValue("specs")}
              onChange={(e) => handleArrayField("specs", e.target.value)}
              rows={3}
              placeholder="Modules: 12&#10;Sensors: 3"
              className="w-full border border-border bg-background rounded-lg px-3 py-2 font-mono text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Highlights (one per line)</label>
            <textarea
              value={getArrayFieldValue("highlights")}
              onChange={(e) => handleArrayField("highlights", e.target.value)}
              rows={2}
              placeholder="Block-based programming&#10;3 integrated sensors"
              className="w-full border border-border bg-background rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Gallery Images</label>
            <GalleryUpload
              images={formData.gallery || []}
              onChange={(urls) => setFormData({ ...formData, gallery: urls })}
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 border border-border rounded-lg hover:bg-muted">Cancel</button>
            <button type="submit" disabled={loading} className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 flex items-center gap-2">
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {product ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ---------- Article Modal ----------
function ArticleModal({
  isOpen,
  onClose,
  article,
  onSuccess,
}: {
  isOpen: boolean;
  onClose: () => void;
  article?: AdminArticle | null;
  onSuccess: () => void;
}) {
  const [formData, setFormData] = useState<ArticleFormData>({
    title: "",
    excerpt: "",
    content: "",
    category: "",
    author: "",
    author_role: "",
    date: new Date().toISOString().split("T")[0],
    read_time: "",
    image: "",
    tags: [],
    emoji: "",
  });
  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (article) {
      setFormData({
        title: article.title,
        excerpt: article.excerpt,
        content: article.content,
        category: article.category,
        author: article.author,
        author_role: article.author_role || "",
        date: article.date.split("T")[0],
        read_time: article.read_time,
        image: article.image,
        tags: article.tags || [],
        emoji: article.emoji || "",
      });
    } else {
      setFormData({
        title: "",
        excerpt: "",
        content: "",
        category: "",
        author: "",
        author_role: "",
        date: new Date().toISOString().split("T")[0],
        read_time: "",
        image: "",
        tags: [],
        emoji: "",
      });
    }
  }, [article]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (article) {
        await updateArticle(article.id, formData);
        toast.success("Article updated");
      } else {
        await createArticle(formData);
        toast.success("Article created");
      }
      queryClient.invalidateQueries({ queryKey: ["admin-articles"] });
      onSuccess();
      onClose();
    } catch (err: any) {
      const response = err.response?.data;
      if (response?.errors) {
        const errorMessages = Object.values(response.errors).flat().join(", ");
        toast.error(`Validation error: ${errorMessages}`);
      } else if (response?.message) {
        toast.error(response.message);
      } else {
        toast.error("Operation failed");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleTags = (value: string) => {
    const tags = value.split(",").map(t => t.trim()).filter(t => t);
    setFormData(prev => ({ ...prev, tags }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-card rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
        <h2 className="text-xl font-bold mb-4">{article ? "Edit Article" : "Add Article"}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="w-full border border-border bg-background rounded-lg px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Category *</label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                required
                className="w-full border border-border bg-background rounded-lg px-3 py-2"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Author *</label>
              <input
                type="text"
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                required
                className="w-full border border-border bg-background rounded-lg px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Author Role</label>
              <input
                type="text"
                value={formData.author_role}
                onChange={(e) => setFormData({ ...formData, author_role: e.target.value })}
                className="w-full border border-border bg-background rounded-lg px-3 py-2"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Date *</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
                className="w-full border border-border bg-background rounded-lg px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Read Time *</label>
              <input
                type="text"
                value={formData.read_time}
                onChange={(e) => setFormData({ ...formData, read_time: e.target.value })}
                placeholder="5 min"
                required
                className="w-full border border-border bg-background rounded-lg px-3 py-2"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Excerpt *</label>
            <textarea
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
              rows={2}
              required
              className="w-full border border-border bg-background rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Content *</label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              rows={5}
              required
              className="w-full border border-border bg-background rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Image</label>
            <ImageUpload value={formData.image} onChange={(url) => setFormData({ ...formData, image: url })} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Tags (comma separated)</label>
            <input
              type="text"
              value={formData.tags.join(", ")}
              onChange={(e) => handleTags(e.target.value)}
              placeholder="robotics, education, guide"
              className="w-full border border-border bg-background rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Emoji</label>
            <input
              type="text"
              value={formData.emoji}
              onChange={(e) => setFormData({ ...formData, emoji: e.target.value })}
              placeholder="🚀"
              className="w-full border border-border bg-background rounded-lg px-3 py-2"
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded-lg hover:bg-muted">Cancel</button>
            <button type="submit" disabled={loading} className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 flex items-center gap-2">
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {article ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ---------- Main Admin Page ----------
export default function AdminPage() {
  const { user, isLoading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [userModalOpen, setUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);
  const [articleModalOpen, setArticleModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<AdminArticle | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const queryClient = useQueryClient();

  // Products
  const { data: adminProducts = [], isLoading: productsLoading } = useQuery({
    queryKey: ["admin-products"],
    queryFn: getAdminProducts,
    enabled: !!user && user.role === "admin",
  });

  // Users
  const { data: adminUsers = [], isLoading: usersLoading } = useQuery({
    queryKey: ["admin-users"],
    queryFn: getAdminUsers,
    enabled: !!user && user.role === "admin",
  });

  // Articles
  const { data: adminArticles = [], isLoading: articlesLoading } = useQuery({
    queryKey: ["admin-articles"],
    queryFn: getAdminArticles,
    enabled: !!user && user.role === "admin",
  });

  // Orders
  const { data: adminOrders = [], isLoading: ordersLoading } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: getAdminOrders,
    enabled: !!user && user.role === "admin",
  });

  // Mutations
  const deleteProductMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
      toast.success("Product deleted");
    },
    onError: () => toast.error("Delete failed"),
  });

  const deleteUserMutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      toast.success("User deleted");
    },
    onError: () => toast.error("Delete failed"),
  });

  const deleteArticleMutation = useMutation({
    mutationFn: deleteArticle,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-articles"] });
      toast.success("Article deleted");
    },
    onError: () => toast.error("Delete failed"),
  });

  const updateOrderStatusMutation = useMutation({
    mutationFn: ({ orderId, status }: { orderId: number; status: string }) =>
      updateOrderStatus(orderId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
      toast.success("Order status updated");
    },
    onError: () => toast.error("Failed to update status"),
  });

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || user.role !== "admin") return null;

  // Stats
  const totalRevenue = adminOrders.reduce((sum, order) => sum + order.total, 0);
  const stats = [
    { label: "Users", value: adminUsers.length.toString(), icon: Users },
    { label: "Products", value: adminProducts.length.toString(), icon: Package },
    { label: "Articles", value: adminArticles.length.toString(), icon: Package },
    { label: "Orders", value: adminOrders.length.toString(), icon: ShoppingBag },
    { label: "Revenue", value: `$${totalRevenue.toLocaleString()}`, icon: BarChart3 },
  ];

  // Filters
  const filteredProducts = adminProducts.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredUsers = adminUsers.filter(u =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredArticles = adminArticles.filter(a =>
    a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20 sm:pt-24 pb-16 sm:pb-20">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-foreground">Admin Dashboard</h1>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg border border-border text-muted-foreground hover:text-foreground"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          <div className="grid lg:grid-cols-[240px_1fr] gap-6 sm:gap-8">
            {/* Sidebar */}
            <div className={`bg-card rounded-2xl border border-border p-4 shadow-card h-fit ${sidebarOpen ? "block" : "hidden lg:block"}`}>
              <nav className="space-y-1">
                {adminTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => { setActiveTab(tab.id); setSidebarOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      activeTab === tab.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <tab.icon className="h-4 w-4" /> {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Content */}
            <div className="bg-card rounded-2xl border border-border p-4 sm:p-6 shadow-card">
              {activeTab === "overview" && (
                <div>
                  <h2 className="font-heading text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6">Overview</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-8">
                    {stats.map((stat) => (
                      <div key={stat.label} className="bg-muted rounded-xl p-3 sm:p-4">
                        <div className="flex items-center justify-between mb-2">
                          <stat.icon className="h-4 sm:h-5 w-4 sm:w-5 text-muted-foreground" />
                        </div>
                        <p className="text-xl sm:text-2xl font-extrabold text-foreground font-heading">{stat.value}</p>
                        <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "users" && (
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6">
                    <h2 className="font-heading text-lg sm:text-xl font-bold text-foreground">Users</h2>
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input
                          type="text"
                          placeholder="Search users..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-9 pr-4 py-2 border border-border bg-background rounded-lg text-sm w-full sm:w-64"
                        />
                      </div>
                    </div>
                  </div>
                  {usersLoading ? (
                    <div className="flex justify-center py-12">
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    </div>
                  ) : filteredUsers.length === 0 ? (
                    <p className="text-center text-muted-foreground py-12">No users found.</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 px-3 sm:px-4 text-xs font-semibold text-muted-foreground uppercase">Name</th>
                            <th className="text-left py-3 px-3 sm:px-4 text-xs font-semibold text-muted-foreground uppercase hidden md:table-cell">Email</th>
                            <th className="text-left py-3 px-3 sm:px-4 text-xs font-semibold text-muted-foreground uppercase">Role</th>
                            <th className="text-right py-3 px-3 sm:px-4 text-xs font-semibold text-muted-foreground uppercase">Actions</th>
                           </tr>
                        </thead>
                        <tbody>
                          {filteredUsers.map((user) => (
                            <tr key={user.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                              <td className="py-3 px-3 sm:px-4 text-sm font-medium text-foreground">{user.name}</td>
                              <td className="py-3 px-3 sm:px-4 text-sm text-muted-foreground hidden md:table-cell">{user.email}</td>
                              <td className="py-3 px-3 sm:px-4 text-sm">
                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.role === "admin" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
                                  {user.role}
                                </span>
                              </td>
                              <td className="py-3 px-3 sm:px-4 text-right">
                                <div className="flex items-center justify-end gap-2">
                                  <button
                                    onClick={() => { setEditingUser(user); setUserModalOpen(true); }}
                                    className="p-1.5 rounded-lg hover:bg-muted transition-colors"
                                  >
                                    <Pencil className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={() => {
                                      if (confirm("Delete this user?")) deleteUserMutation.mutate(user.id);
                                    }}
                                    className="p-1.5 rounded-lg hover:bg-muted transition-colors text-destructive"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "products" && (
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6">
                    <h2 className="font-heading text-lg sm:text-xl font-bold text-foreground">Products</h2>
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input
                          type="text"
                          placeholder="Search products..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-9 pr-4 py-2 border border-border bg-background rounded-lg text-sm w-full sm:w-64"
                        />
                      </div>
                      <button
                        onClick={() => { setEditingProduct(null); setProductModalOpen(true); }}
                        className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 text-sm"
                      >
                        <Plus className="h-4 w-4" /> Add Product
                      </button>
                    </div>
                  </div>

                  {productsLoading ? (
                    <div className="flex justify-center py-12">
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    </div>
                  ) : filteredProducts.length === 0 ? (
                    <p className="text-center text-muted-foreground py-12">No products found.</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 px-3 sm:px-4 text-xs font-semibold text-muted-foreground uppercase">Product</th>
                            <th className="text-left py-3 px-3 sm:px-4 text-xs font-semibold text-muted-foreground uppercase hidden md:table-cell">Category</th>
                            <th className="text-left py-3 px-3 sm:px-4 text-xs font-semibold text-muted-foreground uppercase">Price</th>
                            <th className="text-left py-3 px-3 sm:px-4 text-xs font-semibold text-muted-foreground uppercase">Stock</th>
                            <th className="text-left py-3 px-3 sm:px-4 text-xs font-semibold text-muted-foreground uppercase hidden lg:table-cell">Status</th>
                            <th className="text-right py-3 px-3 sm:px-4 text-xs font-semibold text-muted-foreground uppercase">Actions</th>
                           </tr>
                        </thead>
                        <tbody>
                          {filteredProducts.map((product) => (
                            <tr key={product.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                              <td className="py-3 px-3 sm:px-4">
                                <div className="flex items-center gap-3">
                                  <img src={product.image} alt={product.name} className="h-8 w-8 rounded-lg object-cover" />
                                  <span className="text-sm font-medium text-foreground">{product.name}</span>
                                </div>
                              </td>
                              <td className="py-3 px-3 sm:px-4 text-sm text-muted-foreground capitalize hidden md:table-cell">{product.category}</td>
                              <td className="py-3 px-3 sm:px-4 text-sm font-semibold text-foreground">${product.price}</td>
                              <td className="py-3 px-3 sm:px-4 text-sm">{product.stock}</td>
                              <td className="py-3 px-3 sm:px-4 hidden lg:table-cell">
                                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${product.in_stock ? "text-success bg-success/10" : "text-warning bg-warning/10"}`}>
                                  {product.in_stock ? "In Stock" : "Pre-order"}
                                </span>
                              </td>
                              <td className="py-3 px-3 sm:px-4 text-right">
                                <div className="flex items-center justify-end gap-2">
                                  <button
                                    onClick={() => { setEditingProduct(product); setProductModalOpen(true); }}
                                    className="p-1.5 rounded-lg hover:bg-muted transition-colors"
                                  >
                                    <Pencil className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={() => {
                                      if (confirm("Delete this product?")) deleteProductMutation.mutate(product.id);
                                    }}
                                    className="p-1.5 rounded-lg hover:bg-muted transition-colors text-destructive"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "articles" && (
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6">
                    <h2 className="font-heading text-lg sm:text-xl font-bold text-foreground">Articles</h2>
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input
                          type="text"
                          placeholder="Search articles..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-9 pr-4 py-2 border border-border bg-background rounded-lg text-sm w-full sm:w-64"
                        />
                      </div>
                      <button
                        onClick={() => { setEditingArticle(null); setArticleModalOpen(true); }}
                        className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 text-sm"
                      >
                        <Plus className="h-4 w-4" /> Add Article
                      </button>
                    </div>
                  </div>

                  {articlesLoading ? (
                    <div className="flex justify-center py-12">
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    </div>
                  ) : filteredArticles.length === 0 ? (
                    <p className="text-center text-muted-foreground py-12">No articles found.</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 px-3 sm:px-4 text-xs font-semibold text-muted-foreground uppercase">Title</th>
                            <th className="text-left py-3 px-3 sm:px-4 text-xs font-semibold text-muted-foreground uppercase hidden md:table-cell">Category</th>
                            <th className="text-left py-3 px-3 sm:px-4 text-xs font-semibold text-muted-foreground uppercase">Author</th>
                            <th className="text-right py-3 px-3 sm:px-4 text-xs font-semibold text-muted-foreground uppercase">Actions</th>
                           </tr>
                        </thead>
                        <tbody>
                          {filteredArticles.map((article) => (
                            <tr key={article.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                              <td className="py-3 px-3 sm:px-4">
                                <div className="flex items-center gap-3">
                                  {article.image && <img src={article.image} alt={article.title} className="h-8 w-8 rounded-lg object-cover" />}
                                  <span className="text-sm font-medium text-foreground">{article.title}</span>
                                </div>
                              </td>
                              <td className="py-3 px-3 sm:px-4 text-sm text-muted-foreground hidden md:table-cell">{article.category}</td>
                              <td className="py-3 px-3 sm:px-4 text-sm text-muted-foreground">{article.author}</td>
                              <td className="py-3 px-3 sm:px-4 text-right">
                                <div className="flex items-center justify-end gap-2">
                                  <button
                                    onClick={() => { setEditingArticle(article); setArticleModalOpen(true); }}
                                    className="p-1.5 rounded-lg hover:bg-muted transition-colors"
                                  >
                                    <Pencil className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={() => {
                                      if (confirm("Delete this article?")) deleteArticleMutation.mutate(article.id);
                                    }}
                                    className="p-1.5 rounded-lg hover:bg-muted transition-colors text-destructive"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "orders" && (
                <div>
                  <h2 className="font-heading text-lg font-bold mb-4">Orders</h2>
                  {ordersLoading ? (
                    <div className="flex justify-center py-12">
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    </div>
                  ) : adminOrders.length === 0 ? (
                    <p className="text-center text-muted-foreground py-12">No orders found.</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-2 px-3 text-xs font-semibold">Order ID</th>
                            <th className="text-left py-2 px-3 text-xs font-semibold hidden md:table-cell">Customer</th>
                            <th className="text-left py-2 px-3 text-xs font-semibold">Total</th>
                            <th className="text-left py-2 px-3 text-xs font-semibold">Status</th>
                            <th className="text-left py-2 px-3 text-xs font-semibold hidden lg:table-cell">Date</th>
                            <th className="text-left py-2 px-3 text-xs font-semibold">Actions</th>
                           </tr>
                        </thead>
                        <tbody>
                          {adminOrders.map((order) => (
                            <tr key={order.id} className="border-b hover:bg-muted/30">
                              <td className="py-2 px-3 text-sm">{order.id}</td>
                              <td className="py-2 px-3 text-sm hidden md:table-cell">{order.user_name || `User ${order.user_id}`}</td>
                              <td className="py-2 px-3 text-sm font-semibold">${order.total}</td>
                              <td className="py-2 px-3">
                                <select
                                  value={order.status}
                                  onChange={(e) => {
                                    const newStatus = e.target.value;
                                    updateOrderStatusMutation.mutate({ orderId: order.id, status: newStatus });
                                  }}
                                  className="text-xs px-2 py-1 rounded border border-border bg-background"
                                >
                                  <option value="pending">Pending</option>
                                  <option value="processing">Processing</option>
                                  <option value="shipped">Shipped</option>
                                  <option value="delivered">Delivered</option>
                                  <option value="cancelled">Cancelled</option>
                                </select>
                              </td>
                              <td className="py-2 px-3 text-sm hidden lg:table-cell">
                                {new Date(order.created_at).toLocaleDateString()}
                              </td>
                              <td className="py-2 px-3 text-sm">
                                {updateOrderStatusMutation.isLoading && updateOrderStatusMutation.variables?.orderId === order.id && (
                                  <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />

      <ProductModal
        isOpen={productModalOpen}
        onClose={() => setProductModalOpen(false)}
        product={editingProduct}
        onSuccess={() => queryClient.invalidateQueries({ queryKey: ["admin-products"] })}
      />
      <UserModal
        isOpen={userModalOpen}
        onClose={() => setUserModalOpen(false)}
        user={editingUser}
        onSuccess={() => queryClient.invalidateQueries({ queryKey: ["admin-users"] })}
      />
      <ArticleModal
        isOpen={articleModalOpen}
        onClose={() => setArticleModalOpen(false)}
        article={editingArticle}
        onSuccess={() => queryClient.invalidateQueries({ queryKey: ["admin-articles"] })}
      />
    </div>
  );
}