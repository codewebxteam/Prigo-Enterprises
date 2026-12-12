"use client";

import React, { useState } from "react";
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  Copy,
  RotateCcw,
  X,
  Droplets,
} from "lucide-react";
import {
  RoCategoryItem,
  RoProductItem,
  RoBomItem,
  RoBrandPrice,
} from "@/lib/adminStore";

interface RoCatalogManagerProps {
  categories: RoCategoryItem[];
  onSaveCategories: (updated: RoCategoryItem[]) => void;
  onResetCategories: () => void;
  products: RoProductItem[];
  onSaveProducts: (updated: RoProductItem[]) => void;
  onResetProducts: () => void;
}

const DEFAULT_BOM = (): RoBomItem[] => [
  { name: "Primary Core", spec: "" },
  { name: "Pump / Assembly", spec: "" },
  { name: "Pre-Treatment", spec: "" },
  { name: "Structure / Body", spec: "" },
  { name: "Dosing / Filter", spec: "" },
  { name: "Control / Panel", spec: "" },
];

const emptyRoProduct = (defaultCategoryId: string): RoProductItem => ({
  id: `ro-custom-${Date.now().toString().slice(-6)}`,
  categoryId: defaultCategoryId || "domestic",
  title: "",
  modelKey: "",
  capacityOutput: "",
  subtitle: "",
  price: 0,
  brandPrices: [],
  bom: DEFAULT_BOM(),
  isPopular: false,
  isActive: true,
  updatedAt: new Date().toISOString().split("T")[0],
});

export default function RoCatalogManager({
  categories,
  onSaveCategories,
  onResetCategories,
  products,
  onSaveProducts,
  onResetProducts,
}: RoCatalogManagerProps) {
  const [subTab, setSubTab] = useState<"products" | "categories">("products");
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState<string>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<RoProductItem>(
    emptyRoProduct(categories[0]?.id || "domestic")
  );
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Category form state
  const [catForm, setCatForm] = useState<RoCategoryItem>({
    id: "",
    name: "",
    badge: "",
    subtitle: "",
    isActive: true,
  });
  const [editingCatId, setEditingCatId] = useState<string | null>(null);

  const getCategoryName = (catId: string) =>
    categories.find((c) => c.id === catId)?.name || catId;

  const filtered = products.filter((p) => {
    const matchesCat = filterCat === "all" || p.categoryId === filterCat;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.capacityOutput.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.brandPrices.some((b) => b.brandName.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catForm.name.trim()) return;
    const id =
      editingCatId ||
      catForm.id.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "") ||
      `rocat-${Date.now().toString().slice(-5)}`;
    const nextItem: RoCategoryItem = { ...catForm, id };
    if (editingCatId) {
      onSaveCategories(categories.map((c) => (c.id === editingCatId ? nextItem : c)));
    } else {
      onSaveCategories([...categories, nextItem]);
    }
    setEditingCatId(null);
    setCatForm({ id: "", name: "", badge: "", subtitle: "", isActive: true });
  };

  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyRoProduct(categories[0]?.id || "domestic"));
    setModalOpen(true);
  };

  const openEditModal = (item: RoProductItem) => {
    setEditingId(item.id);
    setForm({
      ...item,
      brandPrices: item.brandPrices.map((b) => ({ ...b })),
      bom: item.bom.length ? item.bom.map((b) => ({ ...b })) : DEFAULT_BOM(),
    });
    setModalOpen(true);
  };

  const handleDuplicate = (item: RoProductItem) => {
    const copy: RoProductItem = {
      ...item,
      id: `ro-copy-${Date.now().toString().slice(-6)}`,
      modelKey: `${item.modelKey}_copy_${Date.now().toString().slice(-3)}`,
      title: `${item.title} (Copy)`,
      brandPrices: item.brandPrices.map((b) => ({ ...b })),
      bom: item.bom.map((b) => ({ ...b })),
      updatedAt: new Date().toISOString().split("T")[0],
    };
    onSaveProducts([copy, ...products]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedBrands: RoBrandPrice[] = form.brandPrices.filter((b) =>
      b.brandName.trim()
    );
    const cleanedBom: RoBomItem[] = form.bom.filter(
      (b) => b.name.trim() || b.spec.trim()
    );
    const modelKey =
      form.modelKey.trim() ||
      form.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_")
        .slice(0, 24);

    const payload: RoProductItem = {
      ...form,
      modelKey,
      brandPrices: cleanedBrands,
      bom: cleanedBom,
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
          RO Machinery &amp; Purifiers ({products.length})
        </button>
        <button
          onClick={() => setSubTab("categories")}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
            subTab === "categories"
              ? "bg-[#0c2340] text-white shadow-sm"
              : "text-gray-600 hover:bg-slate-100"
          }`}
        >
          RO Categories ({categories.length})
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
                {editingCatId ? "Edit RO Category" : "Create RO Category"}
              </h3>
              {editingCatId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingCatId(null);
                    setCatForm({ id: "", name: "", badge: "", subtitle: "", isActive: true });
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
                placeholder="e.g. FRP RO Plant"
                value={catForm.name}
                onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Capacity Badge (e.g. 25–2000 LPH)
              </label>
              <input
                type="text"
                placeholder="e.g. 25–2000 LPH"
                value={catForm.badge}
                onChange={(e) => setCatForm({ ...catForm, badge: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Subtitle
              </label>
              <input
                type="text"
                placeholder="e.g. Commercial & Institutional"
                value={catForm.subtitle}
                onChange={(e) => setCatForm({ ...catForm, subtitle: e.target.value })}
                className="w-full text-xs bg-slate-50 border border-gray-200 rounded-xl p-2.5"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#0786B9] to-[#005ea6] text-white text-xs font-black cursor-pointer"
            >
              {editingCatId ? "Update Category" : "Add Category"}
            </button>
          </form>

          <div className="lg:col-span-2 bg-white rounded-2xl p-5 border border-gray-200 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-[#0c2340]">
                RO System Categories ({categories.length})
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
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800">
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

      {subTab === "products" && (
        <>
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search RO plant, model, capacity, or brand..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#005ea6]"
                />
              </div>

              <select
                value={filterCat}
                onChange={(e) => setFilterCat(e.target.value)}
                className="px-3.5 py-2.5 text-xs sm:text-sm font-bold bg-slate-50 border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:border-[#005ea6]"
              >
                <option value="all">All RO Categories ({products.length})</option>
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
                onClick={openCreateModal}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0786B9] to-[#005ea6] text-white text-xs sm:text-sm font-black shadow-md cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add RO Product / Plant</span>
              </button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 border border-dashed border-gray-300 text-center">
              <Droplets className="w-10 h-10 text-cyan-500 mx-auto mb-3" />
              <h3 className="text-base font-black text-[#0c2340] mb-1">
                No RO Products Found
              </h3>
              <p className="text-xs text-gray-500 mb-4">
                Try another search or add a new RO purifier / plant.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className={`bg-white rounded-2xl border shadow-sm p-5 flex flex-col justify-between gap-4 ${
                    item.isActive ? "border-gray-200" : "border-red-200 opacity-75"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cyan-50 text-[10px] font-black text-cyan-800">
                        <Droplets className="w-3 h-3" />
                        <span>{getCategoryName(item.categoryId)}</span>
                      </span>
                      <button
                        onClick={() =>
                          onSaveProducts(
                            products.map((p) =>
                              p.id === item.id ? { ...p, isActive: !p.isActive } : p
                            )
                          )
                        }
                        className={`px-2.5 py-1 rounded-full text-[10px] font-black cursor-pointer ${
                          item.isActive
                            ? "bg-emerald-500 text-white"
                            : "bg-red-500 text-white"
                        }`}
                      >
                        {item.isActive ? "Active" : "Hidden"}
                      </button>
                    </div>

                    <h4 className="text-sm sm:text-base font-black text-[#0c2340] mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#0786B9] font-bold mb-1">
                      {item.capacityOutput}
                    </p>
                    <p className="text-xs text-gray-500 mb-3">{item.subtitle}</p>

                    <div className="bg-slate-50 rounded-xl p-3 border border-gray-100 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500 font-semibold">Catalog Price:</span>
                        <span className="text-sm font-black text-emerald-700">
                          ₹{item.price.toLocaleString("en-IN")}
                        </span>
                      </div>
                      {item.brandPrices.length > 0 && (
                        <div className="text-[11px] text-gray-500 pt-1 border-t border-gray-200/70">
                          Brands: {item.brandPrices.map((b) => b.brandName).join(", ")}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
                    <button
                      onClick={() => openEditModal(item)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#005ea6] text-xs font-bold cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleDuplicate(item)}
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

      {/* ADD / EDIT RO PRODUCT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-gray-200">
            <div className="sticky top-0 z-10 bg-white px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#0786B9]">
                  RO &amp; Water Catalog
                </span>
                <h3 className="text-lg font-black text-[#0c2340]">
                  {editingId ? "Edit RO Product / Plant" : "Add RO Product / Plant"}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Equipment / Plant Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 500 LPH FRP RO Plant"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    RO Category *
                  </label>
                  <select
                    value={form.categoryId}
                    onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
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
                    Catalog Price (₹) *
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
                    Capacity / Output *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 500 Litres / Hour"
                    value={form.capacityOutput}
                    onChange={(e) =>
                      setForm({ ...form, capacityOutput: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Short Subtitle / Tagline
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Most Popular Commercial Plant"
                    value={form.subtitle}
                    onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl p-3"
                  />
                </div>
              </div>

              {/* Optional Company / Brand Variants */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-gray-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-black text-[#0c2340]">
                      Company / Brand Options (Optional)
                    </h4>
                    <p className="text-[11px] text-gray-500">
                      Used for Chillers (Speed, Lancer...), Bottling &amp; Pouch Machines (Crown, Chaitra)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        brandPrices: [
                          ...form.brandPrices,
                          { brandId: `brand_${Date.now().toString().slice(-4)}`, brandName: "", price: form.price },
                        ],
                      })
                    }
                    className="text-xs font-bold text-[#005ea6] cursor-pointer"
                  >
                    + Add Brand
                  </button>
                </div>
                {form.brandPrices.map((bp, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Brand / Company Name"
                      value={bp.brandName}
                      onChange={(e) => {
                        const next = [...form.brandPrices];
                        next[idx] = {
                          ...next[idx],
                          brandName: e.target.value,
                          brandId: e.target.value.trim() || `b${idx}`,
                        };
                        setForm({ ...form, brandPrices: next });
                      }}
                      className="flex-1 text-xs bg-white border border-gray-200 rounded-xl p-2"
                    />
                    <input
                      type="number"
                      placeholder="Price ₹"
                      value={bp.price}
                      onChange={(e) => {
                        const next = [...form.brandPrices];
                        next[idx] = { ...next[idx], price: Number(e.target.value) || 0 };
                        setForm({ ...form, brandPrices: next });
                      }}
                      className="w-32 text-xs bg-white border border-gray-200 rounded-xl p-2 font-bold"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          brandPrices: form.brandPrices.filter((_, i) => i !== idx),
                        })
                      }
                      className="p-2 text-red-500 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* 6-Item Bill of Materials */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-gray-200 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black text-[#0c2340]">
                    Bill of Materials / Technical Specs
                  </h4>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        bom: [...form.bom, { name: "", spec: "" }],
                      })
                    }
                    className="text-xs font-bold text-[#005ea6] cursor-pointer"
                  >
                    + Add BOM Row
                  </button>
                </div>
                {form.bom.map((b, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                    <input
                      type="text"
                      placeholder="Component Name"
                      value={b.name}
                      onChange={(e) => {
                        const next = [...form.bom];
                        next[idx] = { ...next[idx], name: e.target.value };
                        setForm({ ...form, bom: next });
                      }}
                      className="sm:col-span-4 text-xs bg-white border border-gray-200 rounded-xl p-2 font-bold"
                    />
                    <input
                      type="text"
                      placeholder="Technical Specification"
                      value={b.spec}
                      onChange={(e) => {
                        const next = [...form.bom];
                        next[idx] = { ...next[idx], spec: e.target.value };
                        setForm({ ...form, bom: next });
                      }}
                      className="sm:col-span-7 text-xs bg-white border border-gray-200 rounded-xl p-2"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          bom: form.bom.filter((_, i) => i !== idx),
                        })
                      }
                      className="sm:col-span-1 p-2 text-red-500 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-gray-100">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                    className="w-4 h-4 accent-[#005ea6]"
                  />
                  <span>Active (Visible on Storefront)</span>
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(form.isPopular)}
                    onChange={(e) => setForm({ ...form, isPopular: e.target.checked })}
                    className="w-4 h-4 accent-[#F47721]"
                  />
                  <span>Mark as Popular</span>
                </label>
              </div>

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
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#0786B9] to-[#005ea6] text-white text-xs sm:text-sm font-black shadow-md cursor-pointer"
                >
                  {editingId ? "Save Changes" : "Publish RO Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
