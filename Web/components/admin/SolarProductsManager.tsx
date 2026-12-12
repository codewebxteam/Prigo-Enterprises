"use client";

import React, { useState } from "react";
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  Copy,
  RotateCcw,
  Upload,
  X,
  CheckCircle2,
  Sun,
  Zap,
  BatteryCharging,
  Cpu,
  Wheat,
  Package,
  Image as ImageIcon,
} from "lucide-react";
import {
  SolarProductItem,
  SolarSystemType,
  SolarBrandPrice,
  SolarCategoryItem,
  SolarShowcaseProduct,
} from "@/lib/adminStore";

interface SolarProductsManagerProps {
  products: SolarProductItem[];
  onSave: (updated: SolarProductItem[]) => void;
  onReset: () => void;
  categories: SolarCategoryItem[];
  onSaveCategories: (updated: SolarCategoryItem[]) => void;
  onResetCategories: () => void;
  showcaseProducts: SolarShowcaseProduct[];
  onSaveShowcase: (updated: SolarShowcaseProduct[]) => void;
  onResetShowcase: () => void;
}

const emptyProduct = (): SolarProductItem => ({
  id: `sol-custom-${Date.now().toString().slice(-6)}`,
  title: "",
  systemType: "ongrid",
  capacity: "",
  capacityKey: "",
  subsidy: 0,
  unitsPerDay: "",
  monthlySavings: "",
  panelWatts: "550W Mono PERC DCR Grade",
  panelCount: "",
  inverterSpec: "",
  batterySpec: "None (Direct Net-Metered Grid Connected)",
  structureSpec: "Hot-Dip Galvanized Iron (GI) Structure",
  description: "",
  features: [""],
  brandPrices: [
    { brandId: "amric", brandName: "Amric Solar", price: 0 },
    { brandId: "utl", brandName: "UTL / Fujiyama", price: 0 },
    { brandId: "luminous", brandName: "Luminous Solar", price: 0 },
  ],
  imageUrl: "/images/prod-solar-panel.jpg",
  isPopular: false,
  isActive: true,
  updatedAt: new Date().toISOString().split("T")[0],
});

export default function SolarProductsManager({
  products,
  onSave,
  onReset,
  categories,
  onSaveCategories,
  onResetCategories,
  showcaseProducts,
  onSaveShowcase,
  onResetShowcase,
}: SolarProductsManagerProps) {
  const [subTab, setSubTab] = useState<"packages" | "categories" | "hardware">("packages");
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<SolarSystemType | "all">("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<SolarProductItem>(emptyProduct());
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Category editor state
  const [catForm, setCatForm] = useState<SolarCategoryItem>({
    id: "",
    name: "",
    badge: "",
    subtitle: "",
    isActive: true,
  });
  const [editingCatId, setEditingCatId] = useState<string | null>(null);

  // Hardware showcase editor state
  const [hwModalOpen, setHwModalOpen] = useState(false);
  const [editingHwId, setEditingHwId] = useState<string | null>(null);
  const [hwForm, setHwForm] = useState<SolarShowcaseProduct>({
    id: "",
    name: "",
    category: "panels",
    categoryLabel: "Solar Panels",
    price: 0,
    originalPrice: 0,
    discount: "15% OFF",
    rating: 4.8,
    reviewsCount: 50,
    image: "/images/prod-solar-panel.jpg",
    tag: "",
    specs: [""],
    isActive: true,
  });

  const getCategoryName = (typeId: string) =>
    categories.find((c) => c.id === typeId)?.name || typeId;

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catForm.name.trim()) return;
    const id =
      editingCatId ||
      catForm.id.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "") ||
      `cat-${Date.now().toString().slice(-5)}`;
    const nextItem: SolarCategoryItem = { ...catForm, id };
    if (editingCatId) {
      onSaveCategories(categories.map((c) => (c.id === editingCatId ? nextItem : c)));
    } else {
      onSaveCategories([...categories, nextItem]);
    }
    setEditingCatId(null);
    setCatForm({ id: "", name: "", badge: "", subtitle: "", isActive: true });
  };

  const handleSaveHw = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedSpecs = hwForm.specs.map((s) => s.trim()).filter(Boolean);
    const payload: SolarShowcaseProduct = {
      ...hwForm,
      id: editingHwId || `sol-show-${Date.now().toString().slice(-6)}`,
      specs: cleanedSpecs,
    };
    if (editingHwId) {
      onSaveShowcase(showcaseProducts.map((p) => (p.id === editingHwId ? payload : p)));
    } else {
      onSaveShowcase([payload, ...showcaseProducts]);
    }
    setHwModalOpen(false);
  };

  const filtered = products.filter((p) => {
    const matchesType = filterType === "all" || p.systemType === filterType;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.capacity.toLowerCase().includes(q) ||
      p.brandPrices.some((b) => b.brandName.toLowerCase().includes(q));
    return matchesType && matchesSearch;
  });

  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyProduct());
    setModalOpen(true);
  };

  const openEditModal = (item: SolarProductItem) => {
    setEditingId(item.id);
    setForm({
      ...item,
      features: item.features.length ? [...item.features] : [""],
      brandPrices: item.brandPrices.map((b) => ({ ...b })),
    });
    setModalOpen(true);
  };

  const handleDuplicate = (item: SolarProductItem) => {
    const copy: SolarProductItem = {
      ...item,
      id: `sol-copy-${Date.now().toString().slice(-6)}`,
      title: `${item.title} (Copy)`,
      features: [...item.features],
      brandPrices: item.brandPrices.map((b) => ({ ...b })),
      updatedAt: new Date().toISOString().split("T")[0],
    };
    onSave([copy, ...products]);
  };

  const handleDelete = (id: string) => {
    onSave(products.filter((p) => p.id !== id));
    setDeleteConfirmId(null);
  };

  const handleToggleActive = (id: string) => {
    onSave(
      products.map((p) =>
        p.id === id
          ? {
              ...p,
              isActive: !p.isActive,
              updatedAt: new Date().toISOString().split("T")[0],
            }
          : p
      )
    );
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setForm((prev) => ({ ...prev, imageUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleBrandChange = (
    idx: number,
    field: keyof SolarBrandPrice,
    value: string | number | boolean
  ) => {
    setForm((prev) => {
      const next = [...prev.brandPrices];
      const current = { ...next[idx] };
      if (field === "brandName") {
        const str = String(value);
        current.brandName = str;
        current.brandId = str
          .toLowerCase()
          .replace(/[^a-z0-9]/g, "")
          .slice(0, 14) || `brand${idx}`;
      } else if (field === "price") {
        current.price = Number(value) || 0;
      } else if (field === "isQuote") {
        current.isQuote = Boolean(value);
      } else if (field === "brandId") {
        current.brandId = String(value);
      }
      next[idx] = current;
      return { ...prev, brandPrices: next };
    });
  };

  const addBrandRow = () => {
    setForm((prev) => ({
      ...prev,
      brandPrices: [
        ...prev.brandPrices,
        {
          brandId: `brand${prev.brandPrices.length + 1}`,
          brandName: "",
          price: 0,
        },
      ],
    }));
  };

  const removeBrandRow = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      brandPrices: prev.brandPrices.filter((_, i) => i !== idx),
    }));
  };

  const handleFeatureChange = (idx: number, value: string) => {
    setForm((prev) => {
      const next = [...prev.features];
      next[idx] = value;
      return { ...prev, features: next };
    });
  };

  const addFeatureRow = () => {
    setForm((prev) => ({ ...prev, features: [...prev.features, ""] }));
  };

  const removeFeatureRow = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedFeatures = form.features.map((f) => f.trim()).filter(Boolean);
    const cleanedBrands = form.brandPrices.filter((b) => b.brandName.trim());
    const capKey =
      form.capacityKey.trim() ||
      form.capacity.toLowerCase().replace(/\s+/g, "");

    const payload: SolarProductItem = {
      ...form,
      capacityKey: capKey,
      features: cleanedFeatures,
      brandPrices: cleanedBrands,
      updatedAt: new Date().toISOString().split("T")[0],
    };

    if (editingId) {
      onSave(products.map((p) => (p.id === editingId ? payload : p)));
    } else {
      onSave([payload, ...products]);
    }
    setModalOpen(false);
  };

  const getTypeIcon = (type: SolarSystemType) => {
    switch (type) {
      case "ongrid":
        return <Zap className="w-3.5 h-3.5 text-amber-500" />;
      case "offgrid":
        return <BatteryCharging className="w-3.5 h-3.5 text-emerald-600" />;
      case "hybrid":
        return <Cpu className="w-3.5 h-3.5 text-blue-600" />;
      case "chakki":
        return <Wheat className="w-3.5 h-3.5 text-orange-600" />;
      default:
        return <Package className="w-3.5 h-3.5 text-purple-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation Pills */}
      <div className="flex flex-wrap items-center gap-2 bg-white p-2 rounded-2xl border border-gray-200 shadow-xs">
        <button
          onClick={() => setSubTab("packages")}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
            subTab === "packages"
              ? "bg-[#0c2340] text-white shadow-sm"
              : "text-gray-600 hover:bg-slate-100"
          }`}
        >
          Quotation Packages ({products.length})
        </button>
        <button
          onClick={() => setSubTab("categories")}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
            subTab === "categories"
              ? "bg-[#0c2340] text-white shadow-sm"
              : "text-gray-600 hover:bg-slate-100"
          }`}
        >
          System Categories ({categories.length})
        </button>
        <button
          onClick={() => setSubTab("hardware")}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
            subTab === "hardware"
              ? "bg-[#0c2340] text-white shadow-sm"
              : "text-gray-600 hover:bg-slate-100"
          }`}
        >
          Hardware Listings ({showcaseProducts.length})
        </button>
      </div>

      {subTab === "categories" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <form
            onSubmit={handleSaveCategory}
            className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs space-y-3 h-fit"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-[#0c2340]">
                {editingCatId ? "Edit Solar Category" : "Create Solar Category"}
              </h3>
              {editingCatId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingCatId(null);
                    setCatForm({ id: "", name: "", badge: "", subtitle: "", isActive: true });
                  }}
                  className="text-xs font-bold text-gray-500 hover:text-gray-800 cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Category Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. On-Grid Rooftop"
                value={catForm.name}
                onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5 focus:outline-none focus:border-[#005ea6]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Top Badge (e.g. Subsidy: ₹1,08,000)
              </label>
              <input
                type="text"
                placeholder="e.g. Subsidy: ₹1,08,000"
                value={catForm.badge}
                onChange={(e) => setCatForm({ ...catForm, badge: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5 focus:outline-none focus:border-[#005ea6]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Subtitle (e.g. Zero Bill Target)
              </label>
              <input
                type="text"
                placeholder="e.g. Zero Bill Target"
                value={catForm.subtitle}
                onChange={(e) => setCatForm({ ...catForm, subtitle: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5 focus:outline-none focus:border-[#005ea6]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#F47721] to-[#e06616] text-white text-xs font-black cursor-pointer"
            >
              {editingCatId ? "Update Category" : "Add Category"}
            </button>
          </form>

          <div className="lg:col-span-2 bg-white rounded-2xl p-5 border border-gray-200 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-[#0c2340]">
                Active Solar System Types ({categories.length})
              </h3>
              <button
                onClick={onResetCategories}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Defaults</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${
                    cat.isActive ? "border-gray-200 bg-slate-50/60" : "border-red-200 bg-red-50/30 opacity-75"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-orange-100 text-orange-700">
                        {cat.badge || "Category"}
                      </span>
                      <button
                        onClick={() =>
                          onSaveCategories(
                            categories.map((c) =>
                              c.id === cat.id ? { ...c, isActive: !c.isActive } : c
                            )
                          )
                        }
                        className={`text-[10px] font-black px-2 py-0.5 rounded-full cursor-pointer ${
                          cat.isActive ? "bg-emerald-500 text-white" : "bg-red-500 text-white"
                        }`}
                      >
                        {cat.isActive ? "Active" : "Hidden"}
                      </button>
                    </div>
                    <h4 className="text-sm font-black text-[#0c2340]">{cat.name}</h4>
                    <p className="text-xs text-gray-500">{cat.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-2 pt-2 border-t border-gray-200/70">
                    <button
                      onClick={() => {
                        setEditingCatId(cat.id);
                        setCatForm(cat);
                      }}
                      className="flex-1 py-1.5 rounded-lg bg-white border border-gray-200 text-xs font-bold text-[#005ea6] hover:bg-blue-50 cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() =>
                        onSaveCategories(categories.filter((c) => c.id !== cat.id))
                      }
                      className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 text-xs font-bold hover:bg-red-100 cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {subTab === "hardware" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-black text-[#0c2340]">
                Solar Hardware &amp; Component Listings
              </h3>
              <p className="text-xs text-gray-500">
                Appears in the Solar Products Showcase section on /solar
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={onResetShowcase}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Defaults</span>
              </button>
              <button
                onClick={() => {
                  setEditingHwId(null);
                  setHwForm({
                    id: "",
                    name: "",
                    category: "panels",
                    categoryLabel: "Solar Panels",
                    price: 0,
                    originalPrice: 0,
                    discount: "15% OFF",
                    rating: 4.8,
                    reviewsCount: 50,
                    image: "/images/prod-solar-panel.jpg",
                    tag: "",
                    specs: [""],
                    isActive: true,
                  });
                  setHwModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#F47721] to-[#e06616] text-white text-xs font-black cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Hardware Product</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {showcaseProducts.map((hw) => (
              <div
                key={hw.id}
                className={`bg-white rounded-2xl border p-4 flex flex-col justify-between gap-3 ${
                  hw.isActive ? "border-gray-200" : "border-red-200 opacity-70"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-blue-50 text-[#005ea6]">
                      {hw.categoryLabel}
                    </span>
                    <button
                      onClick={() =>
                        onSaveShowcase(
                          showcaseProducts.map((p) =>
                            p.id === hw.id ? { ...p, isActive: !p.isActive } : p
                          )
                        )
                      }
                      className={`text-[10px] font-black px-2 py-0.5 rounded-full cursor-pointer ${
                        hw.isActive ? "bg-emerald-500 text-white" : "bg-red-500 text-white"
                      }`}
                    >
                      {hw.isActive ? "Active" : "Hidden"}
                    </button>
                  </div>
                  <h4 className="text-sm font-black text-[#0c2340] mb-1">{hw.name}</h4>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-base font-black text-emerald-700">
                      ₹{hw.price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-xs text-gray-400 line-through">
                      ₹{hw.originalPrice.toLocaleString("en-IN")}
                    </span>
                    <span className="text-[10px] font-bold text-orange-600">{hw.discount}</span>
                  </div>
                  <ul className="text-[11px] text-gray-600 space-y-0.5">
                    {hw.specs.slice(0, 3).map((s, i) => (
                      <li key={i}>• {s}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
                  <button
                    onClick={() => {
                      setEditingHwId(hw.id);
                      setHwForm({ ...hw, specs: hw.specs.length ? [...hw.specs] : [""] });
                      setHwModalOpen(true);
                    }}
                    className="flex-1 py-1.5 rounded-xl bg-blue-50 text-[#005ea6] text-xs font-bold cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() =>
                      onSaveShowcase(showcaseProducts.filter((p) => p.id !== hw.id))
                    }
                    className="px-3 py-1.5 rounded-xl bg-red-50 text-red-600 text-xs font-bold cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {subTab === "packages" && (
        <>
      {/* Top Action Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search solar product, capacity, or brand..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#005ea6]"
            />
          </div>

          <select
            value={filterType}
            onChange={(e) =>
              setFilterType(e.target.value as SolarSystemType | "all")
            }
            className="px-3.5 py-2.5 text-xs sm:text-sm font-bold bg-slate-50 border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:border-[#005ea6]"
          >
            <option value="all">All Solar Categories ({products.length})</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs font-bold transition-colors cursor-pointer"
            title="Restore default Solar catalog"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#F47721] to-[#e06616] hover:from-[#e06616] hover:to-[#cb570d] text-white text-xs sm:text-sm font-black shadow-md transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Upload / Add Solar Product</span>
          </button>
        </div>
      </div>

      {/* Products Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 border border-dashed border-gray-300 text-center">
          <Sun className="w-10 h-10 text-amber-400 mx-auto mb-3" />
          <h3 className="text-base font-black text-[#0c2340] mb-1">
            No Solar Products Found
          </h3>
          <p className="text-xs text-gray-500 mb-4">
            Try adjusting your search or upload a new solar system or hardware item.
          </p>
          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#005ea6] text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Solar Product</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((item) => {
            const minPrice =
              item.brandPrices.length > 0
                ? Math.min(...item.brandPrices.map((b) => b.price))
                : 0;
            const netStarts = Math.max(0, minPrice - (item.subsidy || 0));

            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden ${
                  item.isActive ? "border-gray-200" : "border-red-200 opacity-75"
                }`}
              >
                <div>
                  {/* Card Top Image & Badges */}
                  <div className="relative h-36 bg-slate-100 overflow-hidden">
                    {item.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <ImageIcon className="w-8 h-8" />
                      </div>
                    )}
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs text-[10px] font-black text-[#0c2340] shadow-xs">
                        {getTypeIcon(item.systemType)}
                        <span>{getCategoryName(item.systemType)}</span>
                      </span>
                      {item.isPopular && (
                        <span className="px-2 py-1 rounded-full bg-amber-400 text-gray-950 text-[10px] font-black uppercase">
                          Popular
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => handleToggleActive(item.id)}
                      className={`absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-[10px] font-black cursor-pointer shadow-xs ${
                        item.isActive
                          ? "bg-emerald-500 text-white"
                          : "bg-red-500 text-white"
                      }`}
                    >
                      {item.isActive ? "Active" : "Hidden"}
                    </button>
                  </div>

                  {/* Body */}
                  <div className="p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-black text-[#005ea6] uppercase tracking-wider">
                        {item.capacity}
                      </span>
                      <span className="text-[10px] text-gray-400 font-medium">
                        Updated {item.updatedAt}
                      </span>
                    </div>

                    <h4 className="text-sm sm:text-base font-black text-[#0c2340] leading-snug mb-2">
                      {item.title}
                    </h4>

                    <p className="text-xs text-gray-500 line-clamp-2 mb-3">
                      {item.description}
                    </p>

                    {/* Pricing Summary */}
                    <div className="bg-slate-50 rounded-xl p-3 border border-gray-100 mb-3">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-gray-500 font-semibold">
                          Base Starts At:
                        </span>
                        <span className="font-black text-[#0c2340]">
                          ₹{minPrice.toLocaleString("en-IN")}
                        </span>
                      </div>
                      {item.subsidy > 0 && (
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-emerald-700 font-semibold">
                            Govt Subsidy:
                          </span>
                          <span className="font-black text-emerald-700">
                            - ₹{item.subsidy.toLocaleString("en-IN")}
                          </span>
                        </div>
                      )}
                      <div className="flex items-center justify-between text-xs pt-1 border-t border-gray-200/80">
                        <span className="text-gray-700 font-bold">Net Price:</span>
                        <span className="font-black text-[#005ea6]">
                          ₹{netStarts.toLocaleString("en-IN")}*
                        </span>
                      </div>
                    </div>

                    {/* Brand Pills */}
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {item.brandPrices.map((b, i) => (
                        <span
                          key={i}
                          className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-50 text-[#005ea6] border border-blue-100"
                        >
                          {b.brandName}: ₹{(b.price / 1000).toFixed(0)}k
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-4 py-3 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => openEditModal(item)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#005ea6] hover:bg-[#004880] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Details</span>
                  </button>

                  <button
                    onClick={() => handleDuplicate(item)}
                    className="p-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-100 text-gray-600 transition-colors cursor-pointer"
                    title="Duplicate Product"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>

                  {deleteConfirmId === item.id ? (
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="px-2.5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[11px] font-black cursor-pointer"
                    >
                      Confirm?
                    </button>
                  ) : (
                    <button
                      onClick={() => setDeleteConfirmId(item.id)}
                      className="p-2 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 transition-colors cursor-pointer"
                      title="Delete Product"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
        </>
      )}

      {/* ADD / EDIT SOLAR PRODUCT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-gray-200">
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-orange-600">
                  Solar Catalog Management
                </span>
                <h3 className="text-lg sm:text-xl font-black text-[#0c2340]">
                  {editingId ? "Update Solar Product" : "Upload New Solar Product"}
                </h3>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Image Upload & Preview */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-gray-200 flex flex-col sm:flex-row items-center gap-4">
                <div className="w-28 h-24 rounded-xl bg-white border border-gray-200 overflow-hidden flex-shrink-0 flex items-center justify-center">
                  {form.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={form.imageUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ImageIcon className="w-7 h-7 text-gray-300" />
                  )}
                </div>
                <div className="flex-1 w-full space-y-2">
                  <label className="block text-xs font-bold text-gray-700">
                    Product Image (Upload File or Paste URL)
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <label className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#005ea6] hover:bg-[#004880] text-white text-xs font-bold cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                    <input
                      type="text"
                      placeholder="/images/prod-solar-panel.jpg or https://..."
                      value={form.imageUrl || ""}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, imageUrl: e.target.value }))
                      }
                      className="flex-1 text-xs bg-white border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:border-[#005ea6]"
                    />
                  </div>
                </div>
              </div>

              {/* Core Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Product / System Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 3 kW On-Grid Rooftop Solar Project"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#005ea6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    System Category *
                  </label>
                  <select
                    value={form.systemType}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        systemType: e.target.value as SolarSystemType,
                      })
                    }
                    className="w-full text-xs sm:text-sm font-bold bg-slate-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#005ea6]"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Capacity / Rating *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 3 kW, 5 kW, 10 kW, 550W"
                    value={form.capacity}
                    onChange={(e) =>
                      setForm({ ...form, capacity: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#005ea6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Govt Subsidy Amount (₹)
                  </label>
                  <input
                    type="number"
                    min={0}
                    placeholder="e.g. 108000 (0 if none)"
                    value={form.subsidy}
                    onChange={(e) =>
                      setForm({ ...form, subsidy: Number(e.target.value) || 0 })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#005ea6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Daily Output / Generation
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 12 to 15 Units / Day"
                    value={form.unitsPerDay}
                    onChange={(e) =>
                      setForm({ ...form, unitsPerDay: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#005ea6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Estimated Monthly Savings
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Rs. 3,000 / Month"
                    value={form.monthlySavings}
                    onChange={(e) =>
                      setForm({ ...form, monthlySavings: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#005ea6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Panel Count &amp; Peak Watts
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 6 Panels (3,300W Peak)"
                    value={form.panelCount}
                    onChange={(e) =>
                      setForm({ ...form, panelCount: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#005ea6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Panel Technology Spec
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 550W Mono PERC DCR Grade"
                    value={form.panelWatts}
                    onChange={(e) =>
                      setForm({ ...form, panelWatts: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#005ea6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Inverter / VFD Drive Spec
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 3 kW Grid-Tie Inverter"
                    value={form.inverterSpec}
                    onChange={(e) =>
                      setForm({ ...form, inverterSpec: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#005ea6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Battery Bank Spec
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 4x 150Ah Solar Batteries"
                    value={form.batterySpec}
                    onChange={(e) =>
                      setForm({ ...form, batterySpec: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#005ea6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Mounting Structure Spec
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Hot-Dip GI Structure"
                    value={form.structureSpec}
                    onChange={(e) =>
                      setForm({ ...form, structureSpec: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#005ea6]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Short description of ideal usage..."
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#005ea6] resize-none"
                  />
                </div>
              </div>

              {/* Brand-wise Pricing */}
              <div className="border-t border-gray-100 pt-4">
                <div className="flex items-center justify-between mb-2.5">
                  <label className="text-xs font-black text-[#0c2340] uppercase tracking-wider">
                    Brand-wise System Pricing (Add / Update / Remove)
                  </label>
                  <button
                    type="button"
                    onClick={addBrandRow}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#005ea6] hover:underline cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Brand</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {form.brandPrices.map((bp, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-gray-200"
                    >
                      <input
                        type="text"
                        placeholder="Brand Name (e.g. Amric Solar)"
                        value={bp.brandName}
                        onChange={(e) =>
                          handleBrandChange(idx, "brandName", e.target.value)
                        }
                        className="flex-1 text-xs bg-white border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-[#005ea6]"
                      />
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-gray-500">₹</span>
                        <input
                          type="number"
                          min={0}
                          placeholder="Price"
                          value={bp.price}
                          onChange={(e) =>
                            handleBrandChange(idx, "price", e.target.value)
                          }
                          className="w-32 text-xs font-bold bg-white border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-[#005ea6]"
                        />
                        <button
                          type="button"
                          onClick={() => removeBrandRow(idx)}
                          className="p-2 rounded-lg text-red-500 hover:bg-red-50 cursor-pointer"
                          title="Remove brand"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features List */}
              <div className="border-t border-gray-100 pt-4">
                <div className="flex items-center justify-between mb-2.5">
                  <label className="text-xs font-black text-[#0c2340] uppercase tracking-wider">
                    Included Features / Components
                  </label>
                  <button
                    type="button"
                    onClick={addFeatureRow}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#005ea6] hover:underline cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Feature</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {form.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <input
                        type="text"
                        placeholder="e.g. Complete DISCOM Net-Metering Liaison"
                        value={feat}
                        onChange={(e) =>
                          handleFeatureChange(idx, e.target.value)
                        }
                        className="flex-1 text-xs bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-[#005ea6]"
                      />
                      <button
                        type="button"
                        onClick={() => removeFeatureRow(idx)}
                        className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-gray-100">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) =>
                      setForm({ ...form, isActive: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#005ea6]"
                  />
                  <span>Active (Visible on Storefront)</span>
                </label>

                <label className="inline-flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(form.isPopular)}
                    onChange={(e) =>
                      setForm({ ...form, isPopular: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#F47721]"
                  />
                  <span>Mark as Most Popular</span>
                </label>
              </div>

              {/* Submit */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#005ea6] to-[#0c2340] text-white text-xs sm:text-sm font-black shadow-md hover:opacity-95 cursor-pointer"
                >
                  {editingId ? "Save Changes" : "Publish Solar Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* ADD / EDIT HARDWARE SHOWCASE MODAL */}
      {hwModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200">
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-black text-[#0c2340]">
                {editingHwId ? "Edit Hardware Product" : "Add Hardware Product"}
              </h3>
              <button
                onClick={() => setHwModalOpen(false)}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveHw} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Product Name *</label>
                <input
                  type="text"
                  required
                  value={hwForm.name}
                  onChange={(e) => setHwForm({ ...hwForm, name: e.target.value })}
                  className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Category Key</label>
                  <select
                    value={hwForm.category}
                    onChange={(e) => {
                      const val = e.target.value;
                      const labels: Record<string, string> = {
                        panels: "Solar Panels",
                        inverters: "Solar Inverters",
                        batteries: "Solar Batteries",
                        accessories: "VFD & Accessories",
                      };
                      setHwForm({ ...hwForm, category: val, categoryLabel: labels[val] || val });
                    }}
                    className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5 font-bold"
                  >
                    <option value="panels">Solar Panels</option>
                    <option value="inverters">Solar Inverters</option>
                    <option value="batteries">Solar Batteries</option>
                    <option value="accessories">VFD &amp; Accessories</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Badge / Tag</label>
                  <input
                    type="text"
                    placeholder="e.g. DCR SUBSIDY"
                    value={hwForm.tag || ""}
                    onChange={(e) => setHwForm({ ...hwForm, tag: e.target.value })}
                    className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Sale Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={hwForm.price}
                    onChange={(e) => setHwForm({ ...hwForm, price: Number(e.target.value) || 0 })}
                    className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Original MRP (₹)</label>
                  <input
                    type="number"
                    value={hwForm.originalPrice}
                    onChange={(e) => setHwForm({ ...hwForm, originalPrice: Number(e.target.value) || 0 })}
                    className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Discount Text</label>
                  <input
                    type="text"
                    value={hwForm.discount}
                    onChange={(e) => setHwForm({ ...hwForm, discount: e.target.value })}
                    className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Image URL</label>
                  <input
                    type="text"
                    value={hwForm.image}
                    onChange={(e) => setHwForm({ ...hwForm, image: e.target.value })}
                    className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-gray-700">Specs</label>
                  <button
                    type="button"
                    onClick={() => setHwForm({ ...hwForm, specs: [...hwForm.specs, ""] })}
                    className="text-xs font-bold text-[#005ea6] cursor-pointer"
                  >
                    + Add Spec
                  </button>
                </div>
                <div className="space-y-1.5">
                  {hwForm.specs.map((sp, i) => (
                    <div key={i} className="flex gap-2">
                      <input
                        type="text"
                        value={sp}
                        onChange={(e) => {
                          const next = [...hwForm.specs];
                          next[i] = e.target.value;
                          setHwForm({ ...hwForm, specs: next });
                        }}
                        className="flex-1 text-xs bg-slate-50 border border-gray-200 rounded-xl p-2"
                      />
                      {hwForm.specs.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setHwForm({ ...hwForm, specs: hwForm.specs.filter((_, idx) => idx !== i) })
                          }
                          className="p-2 text-red-500 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setHwModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#005ea6] text-white text-xs font-black cursor-pointer"
                >
                  {editingHwId ? "Save Hardware" : "Add Hardware"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
