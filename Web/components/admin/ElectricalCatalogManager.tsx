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
  Zap,
  Image as ImageIcon,
} from "lucide-react";
import {
  ElectricalCategoryItem,
  ElectricalProductItem,
} from "@/lib/adminStore";

interface ElectricalCatalogManagerProps {
  categories: ElectricalCategoryItem[];
  onSaveCategories: (updated: ElectricalCategoryItem[]) => void;
  onResetCategories: () => void;
  products: ElectricalProductItem[];
  onSaveProducts: (updated: ElectricalProductItem[]) => void;
  onResetProducts: () => void;
}

const emptyElectricalProduct = (
  defaultCat: ElectricalCategoryItem | undefined
): ElectricalProductItem => ({
  id: `elec-custom-${Date.now().toString().slice(-6)}`,
  name: "",
  categoryId: defaultCat?.id || "ac",
  categoryLabel: defaultCat?.name || "AIR CONDITIONERS",
  price: 0,
  originalPrice: 0,
  discount: "15% OFF",
  rating: 4.8,
  reviewsCount: 45,
  image: "/images/card-appliances.jpg",
  tag: "NEW ARRIVAL",
  specs: [""],
  isActive: true,
  updatedAt: new Date().toISOString().split("T")[0],
});

export default function ElectricalCatalogManager({
  categories,
  onSaveCategories,
  onResetCategories,
  products,
  onSaveProducts,
  onResetProducts,
}: ElectricalCatalogManagerProps) {
  const [subTab, setSubTab] = useState<"products" | "categories">("products");
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState<string>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ElectricalProductItem>(
    emptyElectricalProduct(categories[0])
  );
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Category form state
  const [catForm, setCatForm] = useState<ElectricalCategoryItem>({
    id: "",
    name: "",
    tagline: "",
    ctaText: "Explore",
    image: "/images/card-appliances.jpg",
    isActive: true,
  });
  const [editingCatId, setEditingCatId] = useState<string | null>(null);

  const filtered = products.filter((p) => {
    const matchesCat = filterCat === "all" || p.categoryId === filterCat;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.specs.some((s) => s.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catForm.name.trim()) return;
    const id =
      editingCatId ||
      catForm.id.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "") ||
      `elcat-${Date.now().toString().slice(-5)}`;
    const nextItem: ElectricalCategoryItem = {
      ...catForm,
      id,
      ctaText: catForm.ctaText.trim() || `Explore ${catForm.name}`,
    };
    if (editingCatId) {
      onSaveCategories(categories.map((c) => (c.id === editingCatId ? nextItem : c)));
    } else {
      onSaveCategories([...categories, nextItem]);
    }
    setEditingCatId(null);
    setCatForm({
      id: "",
      name: "",
      tagline: "",
      ctaText: "Explore",
      image: "/images/card-appliances.jpg",
      isActive: true,
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setForm((prev) => ({ ...prev, image: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedSpecs = form.specs.map((s) => s.trim()).filter(Boolean);
    const matchedCat = categories.find((c) => c.id === form.categoryId);
    const payload: ElectricalProductItem = {
      ...form,
      categoryLabel: matchedCat?.name || form.categoryLabel,
      specs: cleanedSpecs,
      updatedAt: new Date().toISOString().split("T")[0],
    };
    if (editingId) {
      onSaveProducts(products.map((p) => (p.id === editingId ? payload : p)));
    } else {
      onSaveProducts([payload, ...products]);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation Pills */}
      <div className="flex flex-wrap items-center gap-2 bg-white p-2 rounded-2xl border border-gray-200 shadow-xs">
        <button
          onClick={() => setSubTab("products")}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
            subTab === "products"
              ? "bg-[#0c2340] text-white shadow-sm"
              : "text-gray-600 hover:bg-slate-100"
          }`}
        >
          Appliances &amp; Products ({products.length})
        </button>
        <button
          onClick={() => setSubTab("categories")}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
            subTab === "categories"
              ? "bg-[#0c2340] text-white shadow-sm"
              : "text-gray-600 hover:bg-slate-100"
          }`}
        >
          Electrical Categories ({categories.length})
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
                {editingCatId ? "Edit Category" : "Create Electrical Category"}
              </h3>
              {editingCatId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingCatId(null);
                    setCatForm({
                      id: "",
                      name: "",
                      tagline: "",
                      ctaText: "Explore",
                      image: "/images/card-appliances.jpg",
                      isActive: true,
                    });
                  }}
                  className="text-xs font-bold text-gray-500 cursor-pointer"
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
                placeholder="e.g. AIR CONDITIONERS"
                value={catForm.name}
                onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Tagline
              </label>
              <input
                type="text"
                placeholder="e.g. Cool comfort, all season."
                value={catForm.tagline}
                onChange={(e) => setCatForm({ ...catForm, tagline: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                CTA Button Text
              </label>
              <input
                type="text"
                placeholder="e.g. Explore ACs"
                value={catForm.ctaText}
                onChange={(e) => setCatForm({ ...catForm, ctaText: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Image Path / URL
              </label>
              <input
                type="text"
                value={catForm.image}
                onChange={(e) => setCatForm({ ...catForm, image: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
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
                Electrical Categories ({categories.length})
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
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                        {cat.id}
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
                    <p className="text-xs text-gray-500">{cat.tagline}</p>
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

      {subTab === "products" && (
        <>
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search AC, fridge, cooler, or electrical product..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#005ea6]"
                />
              </div>

              <select
                value={filterCat}
                onChange={(e) => setFilterCat(e.target.value)}
                className="px-3.5 py-2.5 text-xs sm:text-sm font-bold bg-slate-50 border border-gray-200 rounded-xl text-gray-700"
              >
                <option value="all">All Categories ({products.length})</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={onResetProducts}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Defaults</span>
              </button>
              <button
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyElectricalProduct(categories[0]));
                  setModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#F47721] to-[#e06616] text-white text-xs sm:text-sm font-black shadow-md cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Electrical Product</span>
              </button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 border border-dashed border-gray-300 text-center">
              <Zap className="w-10 h-10 text-amber-400 mx-auto mb-3" />
              <h3 className="text-base font-black text-[#0c2340] mb-1">
                No Electrical Products Found
              </h3>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className={`bg-white rounded-2xl border shadow-sm overflow-hidden flex flex-col justify-between ${
                    item.isActive ? "border-gray-200" : "border-red-200 opacity-75"
                  }`}
                >
                  <div>
                    <div className="relative h-36 bg-slate-100 overflow-hidden">
                      {item.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          <ImageIcon className="w-8 h-8" />
                        </div>
                      )}
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/95 text-[10px] font-black text-[#0c2340] shadow-xs">
                        {item.categoryLabel}
                      </span>
                      <button
                        onClick={() =>
                          onSaveProducts(
                            products.map((p) =>
                              p.id === item.id ? { ...p, isActive: !p.isActive } : p
                            )
                          )
                        }
                        className={`absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-[10px] font-black cursor-pointer ${
                          item.isActive
                            ? "bg-emerald-500 text-white"
                            : "bg-red-500 text-white"
                        }`}
                      >
                        {item.isActive ? "Active" : "Hidden"}
                      </button>
                    </div>

                    <div className="p-4 sm:p-5">
                      <h4 className="text-sm sm:text-base font-black text-[#0c2340] mb-2">
                        {item.name}
                      </h4>
                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-lg font-black text-emerald-700">
                          ₹{item.price.toLocaleString("en-IN")}
                        </span>
                        <span className="text-xs text-gray-400 line-through">
                          ₹{item.originalPrice.toLocaleString("en-IN")}
                        </span>
                        <span className="text-[10px] font-black text-orange-600">
                          {item.discount}
                        </span>
                      </div>
                      <ul className="text-xs text-gray-600 space-y-1">
                        {item.specs.slice(0, 3).map((s, i) => (
                          <li key={i}>• {s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-4 sm:px-5 pb-4 flex items-center gap-2 pt-2 border-t border-gray-100">
                    <button
                      onClick={() => {
                        setEditingId(item.id);
                        setForm({
                          ...item,
                          specs: item.specs.length ? [...item.specs] : [""],
                        });
                        setModalOpen(true);
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#005ea6] text-xs font-bold cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => {
                        const copy: ElectricalProductItem = {
                          ...item,
                          id: `elec-copy-${Date.now().toString().slice(-6)}`,
                          name: `${item.name} (Copy)`,
                          specs: [...item.specs],
                          updatedAt: new Date().toISOString().split("T")[0],
                        };
                        onSaveProducts([copy, ...products]);
                      }}
                      className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-600 cursor-pointer"
                      title="Duplicate"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    {deleteConfirmId === item.id ? (
                      <button
                        onClick={() => {
                          onSaveProducts(products.filter((p) => p.id !== item.id));
                          setDeleteConfirmId(null);
                        }}
                        className="px-2.5 py-2 rounded-lg bg-red-600 text-white text-[10px] font-black cursor-pointer"
                      >
                        Confirm
                      </button>
                    ) : (
                      <button
                        onClick={() => setDeleteConfirmId(item.id)}
                        className="p-2 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* ADD / EDIT ELECTRICAL PRODUCT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-gray-200">
            <div className="sticky top-0 z-10 bg-white px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-orange-600">
                  Electrical &amp; Appliances Catalog
                </span>
                <h3 className="text-lg font-black text-[#0c2340]">
                  {editingId ? "Edit Appliance / Product" : "Add Appliance / Product"}
                </h3>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Image Upload */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-gray-200 flex flex-col sm:flex-row items-center gap-4">
                <div className="w-24 h-20 rounded-xl bg-white border border-gray-200 overflow-hidden flex-shrink-0 flex items-center justify-center">
                  {form.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={form.image} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon className="w-6 h-6 text-gray-300" />
                  )}
                </div>
                <div className="flex-1 w-full space-y-2">
                  <label className="block text-xs font-bold text-gray-700">
                    Product Image
                  </label>
                  <div className="flex gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#005ea6] text-white text-xs font-bold cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload</span>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                    <input
                      type="text"
                      value={form.image}
                      onChange={(e) => setForm({ ...form, image: e.target.value })}
                      className="flex-1 text-xs bg-white border border-gray-200 rounded-xl px-3 py-2"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Premium Inverter Split AC 1.5 Ton"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={form.categoryId}
                    onChange={(e) => {
                      const cat = categories.find((c) => c.id === e.target.value);
                      setForm({
                        ...form,
                        categoryId: e.target.value,
                        categoryLabel: cat?.name || e.target.value,
                      });
                    }}
                    className="w-full text-xs sm:text-sm font-bold bg-slate-50 border border-gray-200 rounded-xl p-3"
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
                    Badge / Tag
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 5-STAR RATED"
                    value={form.tag || ""}
                    onChange={(e) => setForm({ ...form, tag: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Sale Price (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: Number(e.target.value) || 0 })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Original MRP (₹)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.originalPrice}
                    onChange={(e) =>
                      setForm({ ...form, originalPrice: Number(e.target.value) || 0 })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Discount Label
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 19% OFF"
                    value={form.discount}
                    onChange={(e) => setForm({ ...form, discount: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Rating (1.0 – 5.0)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min={1}
                    max={5}
                    value={form.rating}
                    onChange={(e) =>
                      setForm({ ...form, rating: Number(e.target.value) || 4.8 })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3"
                  />
                </div>
              </div>

              {/* Key Specs */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-gray-200 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-black text-[#0c2340]">
                    Key Specifications
                  </label>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, specs: [...form.specs, ""] })}
                    className="text-xs font-bold text-[#005ea6] cursor-pointer"
                  >
                    + Add Spec
                  </button>
                </div>
                {form.specs.map((sp, i) => (
                  <div key={i} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. 100% Copper Condenser"
                      value={sp}
                      onChange={(e) => {
                        const next = [...form.specs];
                        next[i] = e.target.value;
                        setForm({ ...form, specs: next });
                      }}
                      className="flex-1 text-xs bg-white border border-gray-200 rounded-xl p-2"
                    />
                    {form.specs.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            specs: form.specs.filter((_, idx) => idx !== i),
                          })
                        }
                        className="p-2 text-red-500 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  className="w-4 h-4 accent-[#005ea6]"
                />
                <span>Active (Visible on /electrical)</span>
              </label>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#F47721] to-[#e06616] text-white text-xs sm:text-sm font-black shadow-md cursor-pointer"
                >
                  {editingId ? "Save Changes" : "Publish Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
