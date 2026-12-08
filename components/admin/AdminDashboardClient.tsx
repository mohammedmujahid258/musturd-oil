"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  Boxes,
  CheckCircle2,
  ClipboardList,
  Download,
  ExternalLink,
  FileText,
  Film,
  ImageIcon,
  LayoutDashboard,
  LogOut,
  Mail,
  Package,
  Plus,
  PlusCircle,
  Save,
  Search,
  ShieldCheck,
  Star,
  Trash2,
  Upload,
} from "lucide-react";
import type { MustardProduct, PreparationVideoItem, VerificationConfig } from "@/lib/data";
import type {
  CustomerEnquiry,
  CustomerOrder,
  OrderStatus,
  ProductReview,
  RefundStatus,
  SiteContent,
} from "@/lib/db";

type TabId =
  | "overview"
  | "orders"
  | "products"
  | "inventory"
  | "reviews"
  | "images"
  | "videos"
  | "verification"
  | "content"
  | "enquiries";

interface ProjectImageItem {
  url: string;
  name: string;
  source: "built-in" | "uploaded";
}

interface AdminDashboardProps {
  adminEmail: string;
  initialProducts: MustardProduct[];
  initialVideos: PreparationVideoItem[];
  initialVerification: VerificationConfig;
  initialSiteContent: SiteContent;
  initialEnquiries: CustomerEnquiry[];
  initialOrders: CustomerOrder[];
  initialReviews?: ProductReview[];
  initialImages: ProjectImageItem[];
}

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "Dashboard", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Package },
  { id: "inventory", label: "Inventory", icon: Boxes },
  { id: "orders", label: "Orders", icon: ClipboardList },
  { id: "videos", label: "Videos", icon: Film },
  { id: "verification", label: "Verification", icon: ShieldCheck },
  { id: "reviews", label: "Reviews", icon: Star },
  { id: "enquiries", label: "Enquiries", icon: Mail },
  { id: "images", label: "Images & Banners", icon: ImageIcon },
  { id: "content", label: "Settings & Content", icon: FileText },
];

export function AdminDashboardClient({
  adminEmail,
  initialProducts,
  initialVideos,
  initialVerification,
  initialSiteContent,
  initialEnquiries,
  initialOrders,
  initialReviews = [],
  initialImages,
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [products, setProducts] = useState<MustardProduct[]>(initialProducts);
  const [videos, setVideos] = useState<PreparationVideoItem[]>(initialVideos);
  const [verification, setVerification] = useState<VerificationConfig>(initialVerification);
  const [siteContent, setSiteContent] = useState<SiteContent>(initialSiteContent);
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>(initialEnquiries);
  const [orders, setOrders] = useState<CustomerOrder[]>(initialOrders);
  const [reviews, setReviews] = useState<ProductReview[]>(initialReviews);
  const [images, setImages] = useState<ProjectImageItem[]>(initialImages);

  const [busy, setBusy] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  // Product editing / adding state
  const [editingProduct, setEditingProduct] = useState<MustardProduct | null>(null);
  const [showNewProductForm, setShowNewProductForm] = useState(false);

  // New video form state
  const [videoStep, setVideoStep] = useState("01");
  const [videoTitle, setVideoTitle] = useState("");
  const [videoDesc, setVideoDesc] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [videoPosterUrl, setVideoPosterUrl] = useState("");
  const [videoDuration, setVideoDuration] = useState("");

  // New lab report state
  const [reportTitle, setReportTitle] = useState("");
  const [reportBatch, setReportBatch] = useState("");
  const [reportUrl, setReportUrl] = useState("");

  // Password change state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // Search, filter & delete confirmation state
  const [productSearch, setProductSearch] = useState("");
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState<"all" | OrderStatus>("all");
  const [pendingDelete, setPendingDelete] = useState<
    | { kind: "product"; id: string; label: string }
    | { kind: "video"; id: string; label: string }
    | { kind: "review"; id: number; label: string }
    | null
  >(null);
  const confirmDialogRef = useRef<HTMLDialogElement | null>(null);

  // Image assignment state
  const [selectedImageUrl, setSelectedImageUrl] = useState(images[0]?.url || "");
  const [assignProductId, setAssignProductId] = useState(products[0]?.id || "");

  const notify = (type: "ok" | "err", text: string) => {
    setStatusMessage({ type, text });
  };

  const handleLogout = async () => {
    setBusy(true);
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const uploadFile = async (
    file: File,
    kind: "image" | "video" | "report"
  ): Promise<string | null> => {
    setBusy(true);
    setStatusMessage(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("kind", kind);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Upload failed.");
        return null;
      }
      if (kind === "image") {
        setImages((prev) => [{ url: data.url, name: data.filename, source: "uploaded" }, ...prev]);
        setSelectedImageUrl(data.url);
      }
      notify("ok", `Uploaded ${data.filename} successfully.`);
      return data.url as string;
    } catch {
      notify("err", "Network error during upload.");
      return null;
    } finally {
      setBusy(false);
    }
  };

  // ---------- Product Actions ----------
  const handleSaveProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingProduct) return;
    setBusy(true);
    setStatusMessage(null);

    try {
      const isNew = !products.some((p) => p.id === editingProduct.id);
      const url = isNew ? "/api/admin/products" : `/api/admin/products/${editingProduct.id}`;
      const method = isNew ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingProduct),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Failed to save product.");
        return;
      }

      if (isNew) {
        setProducts((prev) => [...prev, data.product]);
      } else {
        setProducts((prev) => prev.map((p) => (p.id === data.product.id ? data.product : p)));
      }
      setEditingProduct(null);
      setShowNewProductForm(false);
      notify("ok", `Saved "${data.product.name}" to database.`);
      router.refresh();
    } catch {
      notify("err", "Network error while saving product.");
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    setBusy(true);
    setStatusMessage(null);
    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Failed to delete product.");
        return;
      }
      setProducts((prev) => prev.filter((p) => p.id !== id));
      notify("ok", `Deleted "${name}".`);
      router.refresh();
    } catch {
      notify("err", "Network error while deleting product.");
    } finally {
      setBusy(false);
    }
  };

  const startNewProduct = () => {
    const newId = `oil-${Date.now().toString().slice(-4)}`;
    setEditingProduct({
      id: newId,
      slug: newId,
      name: "",
      hindiName: "",
      subtitle: "Cold-Pressed Oil",
      category: "cooking-oils",
      origin: "India",
      extractionTemp: "Cold-Pressed",
      pungencyLevel: "Pure & Nutty",
      smokePoint: "Natural",
      badge: "",
      description: "",
      tastingNotes: ["Pure seed aroma"],
      idealFor: ["Daily kitchen use"],
      accentColor: "#B85D19",
      imagePath: images[0]?.url || "/images/mustard-oil.svg",
      contactForPrice: false,
      availability: "available",
      stockQuantity: 50,
      pricingColumns: {
        smallPackLabel: "1 Litre (910g)",
        smallPackPrice: "₹300",
        oneKgPrice: "₹330",
        tin15KgStatus: "Not available",
        tin15KgState: "unavailable",
      },
      variants: [
        { size: "1 Litre (910g)", priceInr: 300, sku: `SS-${newId.toUpperCase()}-1L`, container: "Bottle" },
        { size: "1 KG", priceInr: 330, sku: `SS-${newId.toUpperCase()}-1KG`, container: "Bottle" },
      ],
    });
    setShowNewProductForm(true);
  };

  // ---------- Image Assignment ----------
  const handleAssignImageToProduct = async () => {
    const target = products.find((p) => p.id === assignProductId);
    if (!target || !selectedImageUrl) return;
    setBusy(true);
    setStatusMessage(null);
    try {
      const updated = { ...target, imagePath: selectedImageUrl };
      const res = await fetch(`/api/admin/products/${target.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Failed to update product photo.");
        return;
      }
      setProducts((prev) => prev.map((p) => (p.id === target.id ? data.product : p)));
      notify("ok", `Assigned image to ${target.name}.`);
      router.refresh();
    } catch {
      notify("err", "Network error updating product image.");
    } finally {
      setBusy(false);
    }
  };

  const handleAssignBanner = async (field: "heroBannerImage" | "culinaryBannerImage") => {
    if (!selectedImageUrl) return;
    setBusy(true);
    setStatusMessage(null);
    try {
      const nextContent = { ...siteContent, [field]: selectedImageUrl };
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextContent),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Failed to update banner.");
        return;
      }
      setSiteContent(data.siteContent);
      notify(
        "ok",
        field === "heroBannerImage"
          ? "Updated Hero banner image."
          : "Updated Culinary section banner image."
      );
      router.refresh();
    } catch {
      notify("err", "Network error updating banner.");
    } finally {
      setBusy(false);
    }
  };

  // ---------- Video Actions ----------
  const handleAddVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stepNumber: videoStep,
          title: videoTitle,
          shortDescription: videoDesc,
          videoUrl,
          posterUrl: videoPosterUrl || undefined,
          durationLabel: videoDuration || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Unable to save video.");
        return;
      }
      setVideos((prev) => [...prev, data.video]);
      setVideoTitle("");
      setVideoDesc("");
      setVideoUrl("");
      setVideoPosterUrl("");
      setVideoDuration("");
      notify("ok", `Added preparation video "${data.video.title}".`);
      router.refresh();
    } catch {
      notify("err", "Network error saving video.");
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteVideo = async (id: string) => {
    setBusy(true);
    setStatusMessage(null);
    try {
      const res = await fetch(`/api/admin/videos/${id}`, { method: "DELETE" });
      if (!res.ok) {
        notify("err", "Failed to remove video.");
        return;
      }
      setVideos((prev) => prev.filter((v) => v.id !== id));
      notify("ok", "Removed preparation video.");
      router.refresh();
    } catch {
      notify("err", "Network error removing video.");
    } finally {
      setBusy(false);
    }
  };

  // ---------- Verification Actions ----------
  const handleSaveVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/verification", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(verification),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Failed to save verification settings.");
        return;
      }
      setVerification(data.verification);
      notify("ok", "Updated Purity & Organic Verification details.");
      router.refresh();
    } catch {
      notify("err", "Network error saving verification details.");
    } finally {
      setBusy(false);
    }
  };

  // ---------- Site Content Actions ----------
  const handleSaveSiteContent = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(siteContent),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Failed to save website content.");
        return;
      }
      setSiteContent(data.siteContent);
      notify("ok", "Updated public website content & contact details.");
      router.refresh();
    } catch {
      notify("err", "Network error saving website content.");
    } finally {
      setBusy(false);
    }
  };

  // ---------- Enquiry Actions ----------
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Unable to change password.");
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      notify("ok", data.message || "Admin password updated.");
    } catch {
      notify("err", "Network error while changing password.");
    } finally {
      setBusy(false);
    }
  };

  const handleEnquiryStatus = async (id: number, status: CustomerEnquiry["status"]) => {
    setBusy(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Failed to update enquiry.");
        return;
      }
      setEnquiries((prev) => prev.map((enq) => (enq.id === id ? data.enquiry : enq)));
      notify("ok", `Marked ${data.enquiry.referenceId} as ${status}.`);
    } catch {
      notify("err", "Network error updating enquiry.");
    } finally {
      setBusy(false);
    }
  };

  const handleOrderStatus = async (
    orderId: string,
    status: OrderStatus,
    trackingNote?: string,
    refundStatus?: RefundStatus
  ) => {
    setBusy(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, status, trackingNote, refundStatus }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Failed to update order status.");
        return;
      }
      setOrders((prev) => prev.map((o) => (o.orderId === orderId ? data.order : o)));
      const prodRes = await fetch("/api/admin/products");
      if (prodRes.ok) {
        const prodJson = await prodRes.json();
        setProducts(prodJson.products);
      }
      notify("ok", `Order ${orderId} updated.`);
      router.refresh();
    } catch {
      notify("err", "Network error updating order status.");
    } finally {
      setBusy(false);
    }
  };

  const handleModerateReview = async (id: number, status: ProductReview["status"]) => {
    setBusy(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/reviews", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Failed to moderate review.");
        return;
      }
      setReviews((prev) => prev.map((r) => (r.id === id ? data.review : r)));
      notify("ok", `Review marked ${status}.`);
      router.refresh();
    } catch {
      notify("err", "Network error moderating review.");
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteReview = async (id: number) => {
    setBusy(true);
    setStatusMessage(null);
    try {
      const res = await fetch(`/api/admin/reviews?id=${id}`, { method: "DELETE" });
      if (!res.ok) {
        notify("err", "Failed to delete review.");
        return;
      }
      setReviews((prev) => prev.filter((r) => r.id !== id));
      notify("ok", "Review deleted.");
      router.refresh();
    } catch {
      notify("err", "Network error deleting review.");
    } finally {
      setBusy(false);
    }
  };

  const handleRestoreBackup = async (file: File) => {
    setBusy(true);
    setStatusMessage(null);
    try {
      const text = await file.text();
      const json = JSON.parse(text);
      const res = await fetch("/api/admin/backup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(json),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Failed to restore backup.");
        return;
      }
      const ovRes = await fetch("/api/admin/overview");
      if (ovRes.ok) {
        const ov = await ovRes.json();
        setProducts(ov.products);
        setVideos(ov.videos);
        setVerification(ov.verification);
        setSiteContent(ov.siteContent);
      }
      notify("ok", data.message || "Database backup restored.");
      router.refresh();
    } catch {
      notify("err", "Invalid backup JSON file.");
    } finally {
      setBusy(false);
    }
  };

  const newEnquiryCount = enquiries.filter((e) => e.status === "new").length;
  const pendingOrderCount = orders.filter((o) => o.status === "Pending").length;
  const pendingReviewCount = reviews.filter((r) => r.status === "pending").length;
  const totalSalesInr = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.totalInr, 0);
  const lowStockProducts = products.filter(
    (p) => !p.contactForPrice && (p.stockQuantity ?? 0) <= 10
  );

  const filteredProducts = products.filter((p) => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return true;
    return `${p.name} ${p.hindiName} ${p.subtitle}`.toLowerCase().includes(q);
  });

  const filteredOrders = orders.filter((o) => {
    if (orderStatusFilter !== "all" && o.status !== orderStatusFilter) return false;
    const q = orderSearch.trim().toLowerCase();
    if (!q) return true;
    return `${o.orderId} ${o.customerName} ${o.phone} ${o.city}`.toLowerCase().includes(q);
  });

  const requestDeleteConfirm = (
    target:
      | { kind: "product"; id: string; label: string }
      | { kind: "video"; id: string; label: string }
      | { kind: "review"; id: number; label: string }
  ) => {
    setPendingDelete(target);
    confirmDialogRef.current?.showModal();
  };

  const executeConfirmedDelete = async () => {
    if (!pendingDelete) return;
    const item = pendingDelete;
    confirmDialogRef.current?.close();
    setPendingDelete(null);
    if (item.kind === "product") {
      await handleDeleteProduct(item.id, item.label);
    } else if (item.kind === "video") {
      await handleDeleteVideo(item.id);
    } else if (item.kind === "review") {
      await handleDeleteReview(item.id);
    }
  };

  const handleQuickStockSave = async (product: MustardProduct, nextQty: number) => {
    const clamped = Math.max(0, Math.floor(nextQty));
    setBusy(true);
    setStatusMessage(null);
    try {
      const res = await fetch(`/api/admin/products/${product.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...product,
          stockQuantity: clamped,
          availability: product.contactForPrice
            ? "contact-for-price"
            : clamped <= 0
              ? "out-of-stock"
              : "available",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Unable to update stock.");
        return;
      }
      setProducts((prev) => prev.map((p) => (p.id === product.id ? data.product : p)));
      notify("ok", `Updated stock for ${product.name} to ${clamped}.`);
      router.refresh();
    } catch {
      notify("err", "Network error updating stock.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-dvh bg-[#F6F4EE] text-[#1C1912]">
      {/* Separate Admin Shell: Sidebar on Desktop, Top Bar on Mobile */}
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[264px_1fr]">
        {/* Desktop Sidebar */}
        <aside className="hidden flex-col justify-between border-r border-[#3A4F2B]/15 bg-[#1F2E16] p-5 text-[#FAF6EC] lg:sticky lg:top-0 lg:flex lg:h-dvh">
          <div>
            <div className="border-b border-white/10 pb-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F4C531]">
                Millhouse Admin
              </p>
              <h1 className="mt-1 font-serif text-xl font-bold text-white">Sona Sarson</h1>
              <p className="mt-0.5 truncate text-xs text-[#C5D1B8]">{adminEmail}</p>
            </div>

            <nav aria-label="Admin sidebar navigation" className="mt-5 space-y-1">
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      if (tab.id !== "products") {
                        setEditingProduct(null);
                        setShowNewProductForm(false);
                      }
                      setActiveTab(tab.id);
                    }}
                    className={`flex min-h-[42px] w-full items-center justify-between rounded-xl px-3.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#D49B1A] font-bold text-[#1C1912]"
                        : "text-[#E3EAD8] hover:bg-white/10"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <tab.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {tab.label}
                    </span>
                    {tab.id === "orders" && pendingOrderCount > 0 && (
                      <span className="rounded-full bg-[#B85D19] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                        {pendingOrderCount}
                      </span>
                    )}
                    {tab.id === "enquiries" && newEnquiryCount > 0 && (
                      <span className="rounded-full bg-white/20 px-2 py-0.5 font-mono text-[10px] font-bold">
                        {newEnquiryCount}
                      </span>
                    )}
                    {tab.id === "reviews" && pendingReviewCount > 0 && (
                      <span className="rounded-full bg-white/20 px-2 py-0.5 font-mono text-[10px] font-bold">
                        {pendingReviewCount}
                      </span>
                    )}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  startNewProduct();
                  setActiveTab("products");
                }}
                className="mt-2 flex min-h-[42px] w-full items-center gap-2.5 rounded-xl border border-[#F4C531]/40 bg-white/5 px-3.5 text-sm font-semibold text-[#F4C531] hover:bg-white/15"
              >
                <PlusCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Add Product
              </button>
            </nav>
          </div>

          <div className="space-y-2 border-t border-white/10 pt-4">
            <Link
              href="/"
              className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 text-xs font-semibold text-white hover:bg-white/15"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              View Public Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              disabled={busy}
              className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl bg-red-950/60 text-xs font-semibold text-red-200 hover:bg-red-900"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Logout
            </button>
          </div>
        </aside>

        {/* Main Content Workspace */}
        <div className="min-w-0 px-4 py-6 sm:px-6 lg:px-8">
          {/* Mobile Header & Pill Navigation */}
          <div className="mb-5 flex flex-col gap-3 rounded-2xl bg-[#1F2E16] p-4 text-[#FAF6EC] lg:hidden">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#F4C531]">
                  Sona Sarson Admin
                </p>
                <p className="truncate text-xs text-[#C5D1B8]">{adminEmail}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Link
                  href="/"
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-white/25 px-3.5 text-xs font-semibold"
                >
                  Site
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-full bg-[#D49B1A] px-3.5 text-xs font-bold text-[#1C1912]"
                >
                  Logout
                </button>
              </div>
            </div>
            <div role="tablist" aria-label="Admin sections" className="flex gap-2 overflow-x-auto pb-1">
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold ${
                      active ? "bg-[#D49B1A] text-[#1C1912]" : "bg-white/10 text-white"
                    }`}
                  >
                    <tab.icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback Banner */}
          {statusMessage && (
            <div
              role="status"
              aria-live="polite"
              className={`mb-5 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-medium ${
                statusMessage.type === "ok"
                  ? "border-[#3A4F2B]/30 bg-[#EEF2E6] text-[#24361A]"
                  : "border-red-700/30 bg-red-50 text-red-900"
              }`}
            >
              {statusMessage.type === "ok" && (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#3A4F2B]" aria-hidden="true" />
              )}
              <span>{statusMessage.text}</span>
            </div>
          )}

      {/* TAB 1: OVERVIEW */}
      {activeTab === "overview" && (
        <div className="mt-6 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-amber-900/15 bg-[#FFFDF7] p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#6B5D4A]">Products</p>
              <p className="mt-2 font-mono text-3xl font-bold text-[#1C1912]">{products.length}</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setEditingProduct(null);
                    setShowNewProductForm(false);
                    setActiveTab("products");
                  }}
                  className="text-xs font-semibold text-[#24361A] hover:underline"
                >
                  View Products →
                </button>
                <button
                  type="button"
                  onClick={() => {
                    startNewProduct();
                    setActiveTab("products");
                  }}
                  className="text-xs font-semibold text-[#8C3B14] hover:underline"
                >
                  + Add Product
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-amber-900/15 bg-[#FFFDF7] p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#6B5D4A]">
                Total Sales (Active)
              </p>
              <p className="mt-2 font-mono text-3xl font-bold text-[#24361A]">
                ₹{totalSalesInr.toLocaleString("en-IN")}
              </p>
              <p className="mt-1 text-xs text-[#5D5342]">
                Across {orders.filter((o) => o.status !== "Cancelled").length} non-cancelled orders
              </p>
            </div>

            <div className="rounded-2xl border border-amber-900/15 bg-[#FFFDF7] p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#6B5D4A]">
                Customer Orders
              </p>
              <p className="mt-2 font-mono text-3xl font-bold text-[#1C1912]">{orders.length}</p>
              <p className="mt-1 text-xs text-[#8C3B14]">{pendingOrderCount} pending</p>
              <button
                type="button"
                onClick={() => setActiveTab("orders")}
                className="mt-2 text-xs font-semibold text-[#24361A] hover:underline"
              >
                Manage orders →
              </button>
            </div>

            <div className="rounded-2xl border border-amber-900/15 bg-[#FFFDF7] p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#6B5D4A]">
                Customer Enquiries
              </p>
              <p className="mt-2 font-mono text-3xl font-bold text-[#1C1912]">
                {enquiries.length}
              </p>
              <p className="mt-1 text-xs text-[#3A4F2B]">{newEnquiryCount} new unread</p>
            </div>
          </div>

          {/* Low-Stock Alerts */}
          {lowStockProducts.length > 0 && (
            <div className="rounded-3xl border border-amber-600/30 bg-amber-50 p-5">
              <div className="flex items-center gap-2 text-amber-900">
                <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h2 className="font-serif text-lg font-bold">
                  Low-Stock Alerts ({lowStockProducts.length})
                </h2>
              </div>
              <ul className="mt-3 flex flex-wrap gap-2">
                {lowStockProducts.map((p) => (
                  <li
                    key={p.id}
                    className="rounded-full border border-amber-800/20 bg-white px-3.5 py-1 text-xs font-semibold text-[#1C1912]"
                  >
                    {p.name} ({p.hindiName}):{" "}
                    <span className="font-mono text-red-700">{p.stockQuantity ?? 0} left</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Database Backup & Recovery */}
          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#3A4F2B]/20 bg-[#FFFDF7] p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-xl font-bold text-[#1C1912]">
                Database Backup &amp; Recovery
              </h2>
              <p className="mt-1 text-xs text-[#4B4333]">
                Download a complete JSON snapshot of products, orders, reviews, enquiries, and settings, or restore from a saved backup.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href="/api/admin/backup"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#24361A] px-5 text-xs font-semibold text-[#FAF6EC] hover:bg-[#3A4F2B]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Backup JSON
              </a>
              <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#3A4F2B]/30 bg-[#EEF2E6] px-5 text-xs font-semibold text-[#24361A] hover:bg-[#3A4F2B] hover:text-white">
                <Upload className="h-4 w-4" aria-hidden="true" />
                Restore From Backup
                <input
                  type="file"
                  accept=".json"
                  className="sr-only"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (f) await handleRestoreBackup(f);
                    e.target.value = "";
                  }}
                />
              </label>
            </div>
          </div>

          <div className="rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6">
            <h2 className="font-serif text-xl font-bold text-[#1C1912]">Recent Customer Enquiries</h2>
            {enquiries.length === 0 ? (
              <p className="mt-3 text-sm text-[#5D5342]">
                No customer enquiries submitted yet. Submissions from the Contact form appear here automatically.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {enquiries.slice(0, 5).map((enq) => (
                  <div
                    key={enq.id}
                    className="flex flex-col justify-between gap-2 rounded-2xl border border-amber-900/10 bg-[#FAF6EC] p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-semibold text-[#1C1912]">
                        {enq.name}{" "}
                        <span className="font-mono text-xs text-[#8C3B14]">({enq.referenceId})</span>
                      </p>
                      <p className="text-xs text-[#4B4333]">{enq.message}</p>
                    </div>
                    <span className="self-start rounded-full bg-[#24361A] px-3 py-1 font-mono text-[11px] text-[#F4C531]">
                      {enq.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Security: Change Admin Password */}
          <form
            onSubmit={handleChangePassword}
            className="rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6"
          >
            <h2 className="font-serif text-xl font-bold text-[#1C1912]">
              Admin Password &amp; Session Security
            </h2>
            <p className="mt-1 text-xs text-[#4B4333]">
              Rotate your password anytime. Updating your password invalidates all other active sessions.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3 sm:items-end">
              <div className="field-group">
                <label htmlFor="cur-pw" className="field-label">
                  Current Password
                </label>
                <input
                  id="cur-pw"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="field-input"
                />
              </div>
              <div className="field-group">
                <label htmlFor="new-pw" className="field-label">
                  New Password (min. 12 chars)
                </label>
                <input
                  id="new-pw"
                  type="password"
                  required
                  minLength={12}
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="field-input"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#24361A] px-6 text-sm font-semibold text-[#FAF6EC] hover:bg-[#3A4F2B] disabled:opacity-60"
              >
                Update Password
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB: ORDERS */}
      {activeTab === "orders" && (
        <div className="mt-6 space-y-5 rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#1C1912]">
                Customer Orders ({filteredOrders.length})
              </h2>
              <p className="text-xs text-[#5D5342]">
                Confirming an order automatically deducts product stock; cancelling a confirmed order restores stock.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <div className="relative flex items-center">
                <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#6B5D4A]" aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search Order ID, name, phone…"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  className="min-h-[40px] rounded-full border border-amber-900/20 bg-[#FAF6EC] pl-9 pr-4 text-xs"
                />
              </div>
              <select
                aria-label="Filter orders by status"
                value={orderStatusFilter}
                onChange={(e) => setOrderStatusFilter(e.target.value as "all" | OrderStatus)}
                className="min-h-[40px] rounded-full border border-amber-900/20 bg-[#FAF6EC] px-3.5 text-xs font-semibold"
              >
                <option value="all">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {filteredOrders.length === 0 ? (
            <p className="text-sm text-[#5D5342]">No orders match your filter.</p>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((ord) => (
                <article
                  key={ord.orderId}
                  className="rounded-2xl border border-amber-900/15 bg-[#FAF6EC] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-amber-900/10 pb-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-bold text-[#8C3B14]">
                          {ord.orderId}
                        </span>
                        <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#24361A] border border-[#3A4F2B]/20">
                          {ord.paymentMethod}
                        </span>
                      </div>
                      <h3 className="mt-1 font-serif text-lg font-bold text-[#1C1912]">
                        {ord.customerName} · <span className="font-mono text-sm">{ord.phone}</span>
                      </h3>
                      <p className="text-xs text-[#4B4333]">
                        {ord.address}, {ord.city}, {ord.state} – {ord.pincode}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <select
                        aria-label={`Order status for ${ord.orderId}`}
                        value={ord.status}
                        disabled={busy}
                        onChange={(e) =>
                          handleOrderStatus(ord.orderId, e.target.value as OrderStatus)
                        }
                        className="min-h-[40px] rounded-full border border-[#3A4F2B]/30 bg-white px-4 text-xs font-bold text-[#1C1912]"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                      <a
                        href={`/api/orders/${encodeURIComponent(ord.orderId)}/invoice`}
                        className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-[#3A4F2B]/30 bg-[#EEF2E6] px-3.5 text-xs font-semibold text-[#24361A] hover:bg-[#3A4F2B] hover:text-white"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        PDF Invoice
                      </a>
                      <Link
                        href={`/order-confirmation/${encodeURIComponent(ord.orderId)}`}
                        className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-amber-900/20 bg-white px-3.5 text-xs font-semibold text-[#1C1912] hover:bg-amber-50"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        Track View
                      </Link>
                    </div>
                  </div>

                  {/* Shipping Note & Refund / Cancellation Moderation */}
                  <div className="mt-3 grid gap-3 rounded-xl border border-amber-900/10 bg-white/80 p-3 text-xs sm:grid-cols-2">
                    <div>
                      <label className="block font-semibold text-[#4B4333]">
                        Shipping / Courier Note
                      </label>
                      <div className="mt-1 flex gap-2">
                        <input
                          type="text"
                          defaultValue={ord.trackingNote}
                          placeholder="e.g. Dispatched via courier, AWB #..."
                          onBlur={(e) => {
                            if (e.target.value !== ord.trackingNote) {
                              handleOrderStatus(ord.orderId, ord.status, e.target.value);
                            }
                          }}
                          className="min-h-[36px] flex-1 rounded-lg border border-amber-900/20 bg-white px-2.5 text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block font-semibold text-[#4B4333]">
                        Cancellation / Refund Status
                        {ord.cancellationReason ? ` (Reason: ${ord.cancellationReason})` : ""}
                      </label>
                      <select
                        value={ord.refundStatus}
                        disabled={busy}
                        onChange={(e) =>
                          handleOrderStatus(
                            ord.orderId,
                            ord.status,
                            undefined,
                            e.target.value as RefundStatus
                          )
                        }
                        className="mt-1 min-h-[36px] w-full rounded-lg border border-amber-900/20 bg-white px-2.5 text-xs font-semibold"
                      >
                        <option value="none">None</option>
                        <option value="requested">Requested by Customer</option>
                        <option value="approved">Approved</option>
                        <option value="refunded">Refunded</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </div>
                  </div>

                  <ul className="mt-3 space-y-1 text-xs text-[#3F3729]">
                    {ord.items.map((item) => (
                      <li key={item.sku} className="flex justify-between gap-4">
                        <span>
                          <strong>{item.name}</strong> — {item.size} × {item.qty}
                        </span>
                        <span className="font-mono font-semibold">
                          ₹{item.lineTotalInr.toLocaleString("en-IN")}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-amber-900/10 pt-3 text-xs">
                    <span className="font-mono text-[#6B5D4A]">
                      Ordered: {new Date(ord.createdAt).toLocaleString()}
                    </span>
                    <span className="font-mono text-sm font-bold text-[#1C1912]">
                      Total: ₹{ord.totalInr.toLocaleString("en-IN")}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: PRODUCTS */}
      {activeTab === "products" && (
        <div className="mt-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-900/15 bg-[#FFFDF7] p-4 sm:px-6">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#1C1912]">
                Products Catalog ({products.length})
              </h2>
              <p className="text-xs text-[#5D5342]">
                Changes saved here update the public storefront and price table automatically.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setEditingProduct(null);
                  setShowNewProductForm(false);
                }}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors ${
                  !editingProduct
                    ? "border-[#24361A] bg-[#24361A] text-[#FAF6EC]"
                    : "border-amber-900/20 bg-white text-[#1C1912] hover:bg-amber-50"
                }`}
              >
                <Package className="h-4 w-4" aria-hidden="true" />
                View Products ({products.length})
              </button>
              <button
                type="button"
                onClick={startNewProduct}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors ${
                  showNewProductForm
                    ? "bg-[#B85D19] text-white"
                    : "bg-[#D49B1A] text-[#1C1912] hover:bg-[#F4C531]"
                }`}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add Product
              </button>
            </div>
          </div>

          {editingProduct && (
            <form
              onSubmit={handleSaveProduct}
              className="space-y-5 rounded-3xl border border-[#3A4F2B]/30 bg-[#FFFDF7] p-6 shadow-sm"
            >
              <div className="flex items-center justify-between border-b border-amber-900/10 pb-3">
                <h3 className="font-serif text-xl font-bold text-[#1C1912]">
                  {showNewProductForm ? "Add New Product" : `Edit Product: ${editingProduct.name}`}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setEditingProduct(null);
                    setShowNewProductForm(false);
                  }}
                  className="text-xs font-semibold text-[#6B5D4A] hover:text-[#1C1912]"
                >
                  Back to View Products
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="field-group">
                  <label className="field-label">Product Name (English) *</label>
                  <input
                    required
                    placeholder="e.g. Mustard Oil"
                    value={editingProduct.name}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, name: e.target.value })
                    }
                    className="field-input"
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Product Name (Hindi) *</label>
                  <input
                    required
                    placeholder="e.g. सरसों"
                    value={editingProduct.hindiName}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, hindiName: e.target.value })
                    }
                    className="field-input"
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Oil Type</label>
                  <select
                    value={editingProduct.category}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        category: e.target.value as MustardProduct["category"],
                      })
                    }
                    className="field-input"
                  >
                    <option value="cooking-oils">Cooking Oil</option>
                    <option value="wellness-specialty">Wellness &amp; Specialty Oil</option>
                  </select>
                </div>
                <div className="field-group">
                  <label className="field-label">Subtitle / Seed Origin</label>
                  <input
                    placeholder="e.g. Lakdi Kolhu Black Mustard"
                    value={editingProduct.subtitle}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, subtitle: e.target.value })
                    }
                    className="field-input"
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Availability</label>
                  <select
                    value={
                      editingProduct.availability ||
                      (editingProduct.contactForPrice ? "contact-for-price" : "available")
                    }
                    onChange={(e) => {
                      const val = e.target.value as MustardProduct["availability"];
                      setEditingProduct({
                        ...editingProduct,
                        availability: val,
                        contactForPrice: val === "contact-for-price",
                      });
                    }}
                    className="field-input"
                  >
                    <option value="available">Available</option>
                    <option value="out-of-stock">Out of Stock</option>
                    <option value="contact-for-price">Contact for price</option>
                  </select>
                </div>
                <div className="field-group">
                  <label className="field-label">Stock Quantity (Units)</label>
                  <input
                    type="number"
                    min={0}
                    value={editingProduct.stockQuantity ?? 50}
                    onChange={(e) => {
                      const qty = Math.max(0, Number(e.target.value) || 0);
                      setEditingProduct({
                        ...editingProduct,
                        stockQuantity: qty,
                        availability:
                          editingProduct.contactForPrice
                            ? "contact-for-price"
                            : qty <= 0
                              ? "out-of-stock"
                              : "available",
                      });
                    }}
                    className="field-input"
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Product Image</label>
                  <div className="flex items-center gap-2">
                    <Image
                      src={editingProduct.imagePath || "/images/mustard-oil.svg"}
                      alt={editingProduct.name || "Product preview"}
                      width={48}
                      height={48}
                      className="h-12 w-12 shrink-0 rounded-xl border border-amber-900/15 bg-[#F5EDD9] object-contain p-1"
                    />
                    <select
                      value={editingProduct.imagePath}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, imagePath: e.target.value })
                      }
                      className="field-input min-w-0 flex-1"
                    >
                      {images.map((img) => (
                        <option key={img.url} value={img.url}>
                          {img.name} ({img.source})
                        </option>
                      ))}
                    </select>
                    <label className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center rounded-xl border border-[#3A4F2B]/30 bg-[#EEF2E6] px-3 text-xs font-semibold text-[#24361A] hover:bg-[#3A4F2B] hover:text-white">
                      Upload
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp,.svg"
                        className="sr-only"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (f) {
                            const url = await uploadFile(f, "image");
                            if (url) {
                              setEditingProduct((prev) =>
                                prev ? { ...prev, imagePath: url } : prev
                              );
                            }
                          }
                          e.target.value = "";
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="field-group">
                <label className="field-label">Description</label>
                <textarea
                  rows={2}
                  placeholder="Describe the oil, seed source, and culinary/wellness uses..."
                  value={editingProduct.description}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, description: e.target.value })
                  }
                  className="field-input min-h-[80px]"
                />
              </div>

              {/* Pricing table columns */}
              <div className="grid gap-4 rounded-2xl border border-amber-900/15 bg-[#FAF6EC] p-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="field-group">
                  <label className="field-label">Litre / Small Pack Label</label>
                  <input
                    value={editingProduct.pricingColumns.smallPackLabel}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        pricingColumns: {
                          ...editingProduct.pricingColumns,
                          smallPackLabel: e.target.value,
                        },
                      })
                    }
                    className="field-input"
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Litre / Small Pack Price (e.g. ₹260)</label>
                  <input
                    value={editingProduct.pricingColumns.smallPackPrice}
                    onChange={(e) => {
                      const val = e.target.value;
                      const numeric = Number(val.replace(/[^\d.]/g, "")) || 0;
                      const nextVariants = [...editingProduct.variants];
                      if (nextVariants[0]) {
                        nextVariants[0] = {
                          ...nextVariants[0],
                          size: editingProduct.pricingColumns.smallPackLabel,
                          priceInr: numeric,
                          priceDisplay: val,
                        };
                      }
                      setEditingProduct({
                        ...editingProduct,
                        pricingColumns: {
                          ...editingProduct.pricingColumns,
                          smallPackPrice: val,
                        },
                        variants: nextVariants,
                      });
                    }}
                    className="field-input"
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">1 KG Price (e.g. ₹280)</label>
                  <input
                    value={editingProduct.pricingColumns.oneKgPrice}
                    onChange={(e) => {
                      const val = e.target.value;
                      const numeric = Number(val.replace(/[^\d.]/g, "")) || 0;
                      const nextVariants = [...editingProduct.variants];
                      if (nextVariants[1]) {
                        nextVariants[1] = {
                          ...nextVariants[1],
                          priceInr: numeric,
                          priceDisplay: val,
                        };
                      }
                      setEditingProduct({
                        ...editingProduct,
                        pricingColumns: {
                          ...editingProduct.pricingColumns,
                          oneKgPrice: val,
                        },
                        variants: nextVariants,
                      });
                    }}
                    className="field-input"
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">15 KG Tin Price / Status</label>
                  <input
                    value={editingProduct.pricingColumns.tin15KgStatus}
                    onChange={(e) => {
                      const val = e.target.value;
                      const lower = val.toLowerCase();
                      const state = lower.includes("not available")
                        ? "unavailable"
                        : lower.includes("not clear")
                          ? "unclear"
                          : lower.includes("contact")
                            ? "contact"
                            : "available";
                      setEditingProduct({
                        ...editingProduct,
                        pricingColumns: {
                          ...editingProduct.pricingColumns,
                          tin15KgStatus: val,
                          tin15KgState: state,
                        },
                      });
                    }}
                    className="field-input"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={busy}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#24361A] px-6 text-sm font-semibold text-[#FAF6EC] hover:bg-[#3A4F2B] disabled:opacity-60"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                {busy ? "Saving…" : showNewProductForm ? "Create Product" : "Save Product Changes"}
              </button>
            </form>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex flex-1 items-center sm:max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#6B5D4A]" aria-hidden="true" />
              <input
                type="search"
                placeholder="Search products by English or Hindi name…"
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                className="field-input w-full rounded-full pl-10"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const availability =
                product.availability ||
                (product.contactForPrice ? "contact-for-price" : "available");
              return (
                <div
                  key={product.id}
                  className="flex flex-col justify-between rounded-2xl border border-amber-900/15 bg-[#FFFDF7] p-5"
                >
                  <div>
                    <div className="flex items-start gap-3.5">
                      <Image
                        src={product.imagePath}
                        alt={product.name}
                        width={64}
                        height={64}
                        className="h-16 w-16 shrink-0 rounded-xl border border-amber-900/10 bg-[#F5EDD9] object-contain p-1"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full bg-[#F3EBD8] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#8C3B14]">
                            {product.category === "cooking-oils" ? "Cooking Oil" : "Wellness Oil"}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                              availability === "out-of-stock"
                                ? "bg-red-100 text-red-800"
                                : availability === "contact-for-price"
                                  ? "bg-amber-100 text-amber-900"
                                  : "bg-[#EEF2E6] text-[#24361A]"
                            }`}
                          >
                            {availability === "out-of-stock"
                              ? "Out of Stock"
                              : availability === "contact-for-price"
                                ? "Contact"
                                : `In Stock (${product.stockQuantity ?? 50})`}
                          </span>
                        </div>
                        <h3 className="mt-1 font-serif text-lg font-bold text-[#1C1912]">
                          {product.name} ({product.hindiName})
                        </h3>
                        <p className="text-xs text-[#6B5D4A]">{product.subtitle}</p>
                      </div>
                    </div>

                    <div className="mt-3 rounded-xl bg-[#FAF6EC] px-3 py-2 font-mono text-xs text-[#3F3729]">
                      {product.contactForPrice ? (
                        <span>Contact for price</span>
                      ) : (
                        <div className="flex flex-wrap gap-x-3 gap-y-1">
                          <span>
                            {product.pricingColumns.smallPackLabel}:{" "}
                            <strong>{product.pricingColumns.smallPackPrice}</strong>
                          </span>
                          <span>
                            1 KG: <strong>{product.pricingColumns.oneKgPrice}</strong>
                          </span>
                          <span>
                            15 KG: <strong>{product.pricingColumns.tin15KgStatus}</strong>
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-end gap-2 border-t border-amber-900/10 pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        setShowNewProductForm(false);
                        setEditingProduct(product);
                      }}
                      className="min-h-[38px] rounded-full border border-[#3A4F2B]/30 px-4 text-xs font-semibold text-[#24361A] hover:bg-[#EEF2E6]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() =>
                        requestDeleteConfirm({
                          kind: "product",
                          id: product.id,
                          label: product.name,
                        })
                      }
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-full border border-red-700/25 px-3 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB: INVENTORY */}
      {activeTab === "inventory" && (
        <div className="mt-6 rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6">
          <h2 className="font-serif text-2xl font-bold text-[#1C1912]">
            Inventory &amp; Stock Control
          </h2>
          <p className="mt-1 text-xs text-[#5D5342]">
            Update stock quantities directly. Setting stock to 0 automatically marks a product as Out of Stock.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-amber-900/15 font-mono text-xs uppercase tracking-wider text-[#6B5D4A]">
                  <th className="py-3 pr-4">Product</th>
                  <th className="py-3 px-4">Availability</th>
                  <th className="py-3 px-4">Current Stock</th>
                  <th className="py-3 pl-4 text-right">Quick Update</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-amber-900/10">
                {products.map((prod) => (
                  <tr key={prod.id}>
                    <td className="py-3.5 pr-4 font-serif font-bold text-[#1C1912]">
                      {prod.name} ({prod.hindiName})
                    </td>
                    <td className="py-3.5 px-4 text-xs font-semibold">
                      {prod.contactForPrice
                        ? "Contact for price"
                        : prod.availability === "out-of-stock" || (prod.stockQuantity ?? 0) <= 0
                          ? "Out of Stock"
                          : "In Stock"}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold">
                      {prod.contactForPrice ? "—" : prod.stockQuantity ?? 50}
                    </td>
                    <td className="py-3.5 pl-4 text-right">
                      {!prod.contactForPrice && (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              handleQuickStockSave(prod, Math.max(0, (prod.stockQuantity ?? 50) - 5))
                            }
                            className="min-h-[34px] rounded-lg border border-amber-900/20 px-2.5 text-xs font-semibold hover:bg-amber-50"
                          >
                            -5
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              handleQuickStockSave(prod, (prod.stockQuantity ?? 50) + 10)
                            }
                            className="min-h-[34px] rounded-lg bg-[#24361A] px-2.5 text-xs font-semibold text-white hover:bg-[#3A4F2B]"
                          >
                            +10
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB: REVIEWS MODERATION */}
      {activeTab === "reviews" && (
        <div className="mt-6 rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6">
          <h2 className="font-serif text-2xl font-bold text-[#1C1912]">
            Customer Reviews Moderation ({reviews.length})
          </h2>
          {reviews.length === 0 ? (
            <p className="mt-4 text-sm text-[#5D5342]">No customer reviews submitted yet.</p>
          ) : (
            <div className="mt-5 space-y-4">
              {reviews.map((rev) => {
                const prod = products.find((p) => p.id === rev.productId);
                return (
                  <article
                    key={rev.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-900/15 bg-[#FAF6EC] p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-mono text-xs font-bold text-[#8C3B14]">
                        {prod ? `${prod.name} (${prod.hindiName})` : rev.productId} ·{" "}
                        {"★".repeat(rev.rating)}
                      </p>
                      <h3 className="mt-1 font-serif text-base font-bold text-[#1C1912]">
                        {rev.customerName}
                      </h3>
                      <p className="mt-1 text-sm text-[#3F3729]">{rev.comment}</p>
                      <p className="mt-1 font-mono text-[11px] uppercase text-[#5D5342]">
                        Status: {rev.status}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleModerateReview(rev.id, "approved")}
                        className="min-h-[38px] rounded-full bg-[#24361A] px-4 text-xs font-semibold text-[#FAF6EC] hover:bg-[#3A4F2B]"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleModerateReview(rev.id, "rejected")}
                        className="min-h-[38px] rounded-full border border-amber-900/20 bg-white px-4 text-xs font-semibold text-[#1C1912]"
                      >
                        Reject
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleDeleteReview(rev.id)}
                        className="min-h-[38px] rounded-full border border-red-700/25 px-3 text-xs font-semibold text-red-700 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: IMAGES & BANNERS */}
      {activeTab === "images" && (
        <div className="mt-6 space-y-6">
          <div className="rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6">
            <h2 className="font-serif text-2xl font-bold text-[#1C1912]">
              Upload Product Photos &amp; Website Banners
            </h2>
            <p className="mt-1 text-sm text-[#4B4333]">
              Uploaded files are saved in <code>public/uploads/images/</code> so your existing <code>public/images/</code> assets are never overwritten.
            </p>
            <label className="mt-4 inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-[#24361A] px-6 text-sm font-semibold text-[#FAF6EC] hover:bg-[#3A4F2B]">
              <Upload className="h-4 w-4" aria-hidden="true" />
              Upload Image (.jpg, .png, .webp, .svg)
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.svg"
                className="sr-only"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (f) await uploadFile(f, "image");
                  e.target.value = "";
                }}
              />
            </label>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6">
              <h3 className="font-serif text-lg font-bold text-[#1C1912]">
                Select Image ({images.length})
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {images.map((img) => {
                  const selected = selectedImageUrl === img.url;
                  return (
                    <button
                      key={img.url}
                      type="button"
                      onClick={() => setSelectedImageUrl(img.url)}
                      className={`rounded-2xl border p-2 text-left transition-colors ${
                        selected
                          ? "border-[#24361A] bg-[#EEF2E6]"
                          : "border-amber-900/15 bg-[#FAF6EC] hover:border-[#D49B1A]"
                      }`}
                    >
                      <Image
                        src={img.url}
                        alt={img.name}
                        width={140}
                        height={140}
                        className="h-24 w-full rounded-xl object-contain"
                      />
                      <p className="mt-1.5 truncate font-mono text-[11px] font-semibold text-[#1C1912]">
                        {img.name}
                      </p>
                      <p className="text-[10px] text-[#6B5D4A]">{img.source}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4 rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6">
              <h3 className="font-serif text-lg font-bold text-[#1C1912]">
                Assign Selected Image
              </h3>
              <p className="truncate font-mono text-xs text-[#3A4F2B]">{selectedImageUrl}</p>

              <div className="space-y-2.5 border-t border-amber-900/10 pt-4">
                <label className="field-label">Assign to Product</label>
                <select
                  value={assignProductId}
                  onChange={(e) => setAssignProductId(e.target.value)}
                  className="field-input w-full"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.hindiName})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  disabled={busy || !selectedImageUrl}
                  onClick={handleAssignImageToProduct}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#1C1912] px-5 text-xs font-semibold text-[#FAF6EC] hover:bg-[#B85D19]"
                >
                  Update Product Photo
                </button>
              </div>

              <div className="space-y-2.5 border-t border-amber-900/10 pt-4">
                <p className="field-label">Assign as Website Banner</p>
                <button
                  type="button"
                  disabled={busy || !selectedImageUrl}
                  onClick={() => handleAssignBanner("heroBannerImage")}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#3A4F2B] bg-[#EEF2E6] px-5 text-xs font-semibold text-[#24361A] hover:bg-[#3A4F2B] hover:text-white"
                >
                  Set as Home Hero Banner
                </button>
                <button
                  type="button"
                  disabled={busy || !selectedImageUrl}
                  onClick={() => handleAssignBanner("culinaryBannerImage")}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-amber-900/25 bg-[#FAF6EC] px-5 text-xs font-semibold text-[#1C1912] hover:bg-amber-100"
                >
                  Set as Culinary Section Banner
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: PREPARATION VIDEOS */}
      {activeTab === "videos" && (
        <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <form
            onSubmit={handleAddVideo}
            className="space-y-4 rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6"
          >
            <h2 className="font-serif text-2xl font-bold text-[#1C1912]">
              Add Preparation Video
            </h2>
            <p className="text-xs text-[#4B4333]">
              Upload a real preparation video (.mp4, .webm, .mov) or paste an existing file path such as <code>/videos/step-1.mp4</code>.
            </p>

            <div>
              <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#3A4F2B] px-5 text-xs font-semibold text-[#FAF6EC] hover:bg-[#24361A]">
                <Upload className="h-4 w-4" aria-hidden="true" />
                Upload Video File
                <input
                  type="file"
                  accept=".mp4,.webm,.mov"
                  className="sr-only"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      const url = await uploadFile(f, "video");
                      if (url) setVideoUrl(url);
                    }
                    e.target.value = "";
                  }}
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="field-group">
                <label className="field-label">Step Number *</label>
                <input
                  required
                  value={videoStep}
                  onChange={(e) => setVideoStep(e.target.value)}
                  className="field-input"
                />
              </div>
              <div className="field-group">
                <label className="field-label">Duration Label (optional)</label>
                <input
                  placeholder="e.g. 0:45"
                  value={videoDuration}
                  onChange={(e) => setVideoDuration(e.target.value)}
                  className="field-input"
                />
              </div>
            </div>

            <div className="field-group">
              <label className="field-label">Video Title *</label>
              <input
                required
                value={videoTitle}
                onChange={(e) => setVideoTitle(e.target.value)}
                className="field-input"
              />
            </div>

            <div className="field-group">
              <label className="field-label">Video URL *</label>
              <input
                required
                placeholder="/uploads/videos/..."
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                className="field-input"
              />
            </div>

            <div className="field-group">
              <label className="field-label">Thumbnail / Poster URL (optional)</label>
              <input
                placeholder="/images/..."
                value={videoPosterUrl}
                onChange={(e) => setVideoPosterUrl(e.target.value)}
                className="field-input"
              />
            </div>

            <div className="field-group">
              <label className="field-label">Step-by-Step Description *</label>
              <textarea
                required
                rows={3}
                value={videoDesc}
                onChange={(e) => setVideoDesc(e.target.value)}
                className="field-input min-h-[90px]"
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#24361A] px-6 text-sm font-semibold text-[#FAF6EC] hover:bg-[#3A4F2B]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Save Preparation Video
            </button>
          </form>

          <div className="rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6">
            <h3 className="font-serif text-xl font-bold text-[#1C1912]">
              Published Videos ({videos.length})
            </h3>
            {videos.length === 0 ? (
              <p className="mt-4 text-sm text-[#5D5342]">
                No videos added yet. Added videos immediately appear in the &ldquo;See How Our Oils Are Made&rdquo; gallery.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {videos.map((v) => (
                  <div
                    key={v.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-amber-900/10 bg-[#FAF6EC] p-4"
                  >
                    <div>
                      <p className="font-mono text-xs font-bold text-[#3A4F2B]">
                        STEP {v.stepNumber} {v.durationLabel ? `· ${v.durationLabel}` : ""}
                      </p>
                      <h4 className="font-serif text-base font-bold text-[#1C1912]">{v.title}</h4>
                      <p className="mt-1 text-xs text-[#4B4333]">{v.shortDescription}</p>
                      <p className="mt-1 font-mono text-[11px] text-[#8C3B14]">{v.videoUrl}</p>
                    </div>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handleDeleteVideo(v.id)}
                      className="inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-full border border-red-700/25 px-3 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Security: Change Admin Password */}
          <form
            onSubmit={handleChangePassword}
            className="rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6"
          >
            <h2 className="font-serif text-xl font-bold text-[#1C1912]">
              Admin Password &amp; Session Security
            </h2>
            <p className="mt-1 text-xs text-[#4B4333]">
              Rotate your password anytime. Updating your password invalidates all other active sessions.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3 sm:items-end">
              <div className="field-group">
                <label htmlFor="cur-pw" className="field-label">
                  Current Password
                </label>
                <input
                  id="cur-pw"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="field-input"
                />
              </div>
              <div className="field-group">
                <label htmlFor="new-pw" className="field-label">
                  New Password (min. 12 chars)
                </label>
                <input
                  id="new-pw"
                  type="password"
                  required
                  minLength={12}
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="field-input"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#24361A] px-6 text-sm font-semibold text-[#FAF6EC] hover:bg-[#3A4F2B] disabled:opacity-60"
              >
                Update Password
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB 5: ORGANIC VERIFICATION */}
      {activeTab === "verification" && (
        <form
          onSubmit={handleSaveVerification}
          className="mt-6 space-y-6 rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6 sm:p-8"
        >
          <h2 className="font-serif text-2xl font-bold text-[#1C1912]">
            Organic Certification, FSSAI &amp; Lab Reports
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="field-group">
              <label className="field-label">Organic Status</label>
              <select
                value={verification.organicStatus}
                onChange={(e) =>
                  setVerification({
                    ...verification,
                    organicStatus: e.target.value === "certified" ? "certified" : "pending",
                  })
                }
                className="field-input"
              >
                <option value="pending">Pending Upload (Coming Soon)</option>
                <option value="certified">Certified Organic</option>
              </select>
            </div>
            <div className="field-group">
              <label className="field-label">Certifying Body Name</label>
              <input
                value={verification.organicBodyName || ""}
                onChange={(e) =>
                  setVerification({ ...verification, organicBodyName: e.target.value || null })
                }
                placeholder="e.g. India Organic / NPOP"
                className="field-input"
              />
            </div>
            <div className="field-group">
              <label className="field-label">Organic Certificate Number</label>
              <input
                value={verification.organicCertNumber || ""}
                onChange={(e) =>
                  setVerification({ ...verification, organicCertNumber: e.target.value || null })
                }
                className="field-input"
              />
            </div>
            <div className="field-group">
              <label className="field-label">FSSAI Licence Number</label>
              <input
                value={verification.fssaiNumber || ""}
                onChange={(e) =>
                  setVerification({ ...verification, fssaiNumber: e.target.value || null })
                }
                className="field-input"
              />
            </div>
            <div className="field-group">
              <label className="field-label">QR Batch Verification URL</label>
              <input
                type="url"
                value={verification.qrVerificationUrl || ""}
                onChange={(e) =>
                  setVerification({ ...verification, qrVerificationUrl: e.target.value || null })
                }
                placeholder="https://..."
                className="field-input"
              />
            </div>
            <div className="field-group">
              <label className="field-label">Organic Certificate Image</label>
              <div className="flex gap-2">
                <input
                  value={verification.organicCertImageUrl || ""}
                  onChange={(e) =>
                    setVerification({
                      ...verification,
                      organicCertImageUrl: e.target.value || null,
                    })
                  }
                  placeholder="/uploads/images/..."
                  className="field-input flex-1"
                />
                <label className="inline-flex min-h-[48px] cursor-pointer items-center rounded-xl border border-amber-900/20 bg-[#FAF6EC] px-3 text-xs font-semibold">
                  Upload
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp"
                    className="sr-only"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        const url = await uploadFile(f, "image");
                        if (url) {
                          setVerification((prev) => ({ ...prev, organicCertImageUrl: url }));
                        }
                      }
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Lab Reports PDF Manager */}
          <div className="rounded-2xl border border-amber-900/15 bg-[#FAF6EC] p-5">
            <h3 className="font-serif text-lg font-bold text-[#1C1912]">
              Downloadable PDF Lab Reports
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-4">
              <input
                placeholder="Report Title (e.g. Mustard Batch)"
                value={reportTitle}
                onChange={(e) => setReportTitle(e.target.value)}
                className="field-input"
              />
              <input
                placeholder="Batch Label (e.g. Lot #01)"
                value={reportBatch}
                onChange={(e) => setReportBatch(e.target.value)}
                className="field-input"
              />
              <div className="flex gap-2">
                <input
                  placeholder="PDF URL"
                  value={reportUrl}
                  onChange={(e) => setReportUrl(e.target.value)}
                  className="field-input flex-1"
                />
                <label className="inline-flex min-h-[48px] cursor-pointer items-center rounded-xl border border-amber-900/20 bg-white px-3 text-xs font-semibold">
                  PDF
                  <input
                    type="file"
                    accept=".pdf"
                    className="sr-only"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        const url = await uploadFile(f, "report");
                        if (url) setReportUrl(url);
                      }
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!reportTitle.trim() || !reportBatch.trim()) return;
                  setVerification({
                    ...verification,
                    labReports: [
                      ...verification.labReports,
                      {
                        title: reportTitle.trim(),
                        batchLabel: reportBatch.trim(),
                        pdfUrl: reportUrl.trim() || null,
                      },
                    ],
                  });
                  setReportTitle("");
                  setReportBatch("");
                  setReportUrl("");
                }}
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#3A4F2B] px-4 text-xs font-semibold text-white hover:bg-[#24361A]"
              >
                + Add Report Row
              </button>
            </div>

            {verification.labReports.length > 0 && (
              <ul className="mt-4 space-y-2">
                {verification.labReports.map((rep, idx) => (
                  <li
                    key={`${rep.title}-${idx}`}
                    className="flex items-center justify-between rounded-xl bg-white px-4 py-2.5 text-xs"
                  >
                    <span>
                      <strong>{rep.title}</strong> ({rep.batchLabel}) —{" "}
                      <span className="font-mono">{rep.pdfUrl || "No PDF linked"}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setVerification({
                          ...verification,
                          labReports: verification.labReports.filter((_, i) => i !== idx),
                        })
                      }
                      className="font-semibold text-red-700 hover:underline"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            type="submit"
            disabled={busy}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#24361A] px-7 text-sm font-semibold text-[#FAF6EC] hover:bg-[#3A4F2B]"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            Save Verification Settings
          </button>
        </form>
      )}

      {/* TAB 6: WEBSITE CONTENT */}
      {activeTab === "content" && (
        <form
          onSubmit={handleSaveSiteContent}
          className="mt-6 space-y-5 rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6 sm:p-8"
        >
          <h2 className="font-serif text-2xl font-bold text-[#1C1912]">
            Edit Hero, About Us &amp; Contact Details
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="field-group">
              <label className="field-label">Hero Badge</label>
              <input
                value={siteContent.heroBadge}
                onChange={(e) => setSiteContent({ ...siteContent, heroBadge: e.target.value })}
                className="field-input"
              />
            </div>
            <div className="field-group">
              <label className="field-label">Hero Title</label>
              <input
                value={siteContent.heroTitle}
                onChange={(e) => setSiteContent({ ...siteContent, heroTitle: e.target.value })}
                className="field-input"
              />
            </div>
          </div>

          <div className="field-group">
            <label className="field-label">Hero Subtitle</label>
            <textarea
              rows={2}
              value={siteContent.heroSubtitle}
              onChange={(e) => setSiteContent({ ...siteContent, heroSubtitle: e.target.value })}
              className="field-input min-h-[80px]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="field-group">
              <label className="field-label">About Us Heading</label>
              <input
                value={siteContent.aboutTitle}
                onChange={(e) => setSiteContent({ ...siteContent, aboutTitle: e.target.value })}
                className="field-input"
              />
            </div>
            <div className="field-group">
              <label className="field-label">Dispatch Note</label>
              <input
                value={siteContent.dispatchNote}
                onChange={(e) => setSiteContent({ ...siteContent, dispatchNote: e.target.value })}
                className="field-input"
              />
            </div>
          </div>

          <div className="field-group">
            <label className="field-label">About Us Story</label>
            <textarea
              rows={3}
              value={siteContent.aboutBody}
              onChange={(e) => setSiteContent({ ...siteContent, aboutBody: e.target.value })}
              className="field-input min-h-[96px]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="field-group">
              <label className="field-label">Millhouse Address</label>
              <input
                value={siteContent.contactAddress}
                onChange={(e) => setSiteContent({ ...siteContent, contactAddress: e.target.value })}
                className="field-input"
              />
            </div>
            <div className="field-group">
              <label className="field-label">Opening Hours</label>
              <input
                value={siteContent.contactHours}
                onChange={(e) => setSiteContent({ ...siteContent, contactHours: e.target.value })}
                className="field-input"
              />
            </div>
            <div className="field-group">
              <label className="field-label">Contact Phone</label>
              <input
                value={siteContent.contactPhone}
                onChange={(e) => setSiteContent({ ...siteContent, contactPhone: e.target.value })}
                className="field-input"
              />
            </div>
            <div className="field-group">
              <label className="field-label">Contact Email</label>
              <input
                type="email"
                value={siteContent.contactEmail}
                onChange={(e) => setSiteContent({ ...siteContent, contactEmail: e.target.value })}
                className="field-input"
              />
            </div>
            <div className="field-group sm:col-span-2">
              <label className="field-label">
                WhatsApp Business Number (with country code, e.g. 919810000000)
              </label>
              <input
                type="tel"
                placeholder="Leave blank if not configured yet"
                value={siteContent.whatsappNumber}
                onChange={(e) => setSiteContent({ ...siteContent, whatsappNumber: e.target.value })}
                className="field-input"
              />
            </div>
            <div className="field-group">
              <label className="field-label">Standard Delivery Charge (₹)</label>
              <input
                type="number"
                min={0}
                value={siteContent.shippingFeeInr}
                onChange={(e) =>
                  setSiteContent({
                    ...siteContent,
                    shippingFeeInr: Math.max(0, Number(e.target.value) || 0),
                  })
                }
                className="field-input"
              />
            </div>
            <div className="field-group">
              <label className="field-label">Free Shipping Threshold (₹)</label>
              <input
                type="number"
                min={0}
                value={siteContent.freeShippingThresholdInr}
                onChange={(e) =>
                  setSiteContent({
                    ...siteContent,
                    freeShippingThresholdInr: Math.max(0, Number(e.target.value) || 0),
                  })
                }
                className="field-input"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={busy}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#24361A] px-7 text-sm font-semibold text-[#FAF6EC] hover:bg-[#3A4F2B]"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            Publish Website Content
          </button>
        </form>
      )}

      {/* TAB 7: CUSTOMER ENQUIRIES */}
      {activeTab === "enquiries" && (
        <div className="mt-6 rounded-3xl border border-amber-900/15 bg-[#FFFDF7] p-6">
          <h2 className="font-serif text-2xl font-bold text-[#1C1912]">
            Customer Enquiries ({enquiries.length})
          </h2>
          {enquiries.length === 0 ? (
            <p className="mt-4 text-sm text-[#5D5342]">No enquiries recorded yet.</p>
          ) : (
            <div className="mt-5 space-y-4">
              {enquiries.map((enq) => (
                <article
                  key={enq.id}
                  className="rounded-2xl border border-amber-900/15 bg-[#FAF6EC] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs font-bold text-[#8C3B14]">
                        {enq.referenceId} · {enq.inquiryType.toUpperCase()}
                      </p>
                      <h3 className="mt-1 font-serif text-lg font-bold text-[#1C1912]">
                        {enq.name}
                      </h3>
                      <p className="text-xs text-[#4B4333]">
                        {enq.email} {enq.phone ? `· ${enq.phone}` : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        aria-label={`Status for ${enq.referenceId}`}
                        value={enq.status}
                        onChange={(e) =>
                          handleEnquiryStatus(
                            enq.id,
                            e.target.value as CustomerEnquiry["status"]
                          )
                        }
                        className="rounded-full border border-amber-900/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1C1912]"
                      >
                        <option value="new">New</option>
                        <option value="in-progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                      </select>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#3F3729]">{enq.message}</p>
              <p className="mt-2 font-mono text-[11px] text-[#6B5D4A]">
                Submitted: {new Date(enq.createdAt).toLocaleString()}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  )}
        </div>
      </div>

      {/* Confirmation Dialog for Destructive Actions */}
      <dialog
        ref={confirmDialogRef}
        aria-labelledby="confirm-delete-title"
        className="quick-view-dialog max-w-md"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className="bg-[#FAF6EC] p-6 text-[#1C1912]">
          <h1 id="confirm-delete-title" className="font-serif text-xl font-bold">
            Confirm Deletion
          </h1>
          <p className="mt-2 text-sm text-[#4B4333]">
            Are you sure you want to permanently remove{" "}
            <strong>{pendingDelete?.label}</strong>? This action cannot be undone.
          </p>
          <div className="mt-6 flex justify-end gap-2.5">
            <button
              type="button"
              autoFocus
              onClick={() => {
                setPendingDelete(null);
                confirmDialogRef.current?.close();
              }}
              className="min-h-[42px] rounded-full border border-amber-900/20 bg-white px-5 text-xs font-semibold text-[#1C1912]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={executeConfirmedDelete}
              className="min-h-[42px] rounded-full bg-red-700 px-5 text-xs font-semibold text-white hover:bg-red-800"
            >
              Yes, Delete
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
