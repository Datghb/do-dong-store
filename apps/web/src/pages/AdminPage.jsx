import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, X, ArrowLeft, Search, PackageOpen, LogOut, LockKeyhole } from 'lucide-react';
import { CATEGORIES, formatPrice } from '@/data/products';
import { productStore } from '@/lib/productStore';
import { adminAuth } from '@/lib/adminAuth';
import { categoryStore } from '@/lib/categoryStore';

const FALLBACK_IMG = 'https://images.hostinger.com/3c355310-6c06-4865-a965-228fafd3d8d3.png';
const EMPTY_FORM = { name: '', price: '', category: 'hac-dong', image: '', desc: '', badge: '' };
const ProductForm = ({ open, initial, onClose, onSaved, categories, onCategoryAdded }) => {
    const [form, setForm] = useState(EMPTY_FORM);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [newCategory, setNewCategory] = useState('');
    const editing = Boolean(initial);

    useEffect(() => {
        if (open) {
            setForm(initial
                ? { name: initial.name || '', price: initial.price ?? '', category: initial.category || 'hac-dong', image: initial.image || '', desc: initial.desc || '', badge: initial.badge || '' }
                : EMPTY_FORM);
            setError('');
        }
    }, [open, initial]);

    if (!open) return null;

    const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

    const selectImage = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            setError('Vui lòng chọn đúng định dạng hình ảnh.');
            return;
        }
        if (file.size > 1.5 * 1024 * 1024) {
            setError('Ảnh quá lớn. Vui lòng chọn ảnh nhỏ hơn 1.5 MB.');
            e.target.value = '';
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            setForm((current) => ({ ...current, image: reader.result }));
            setError('');
        };
        reader.onerror = () => setError('Không thể đọc ảnh. Vui lòng chọn ảnh khác.');
        reader.readAsDataURL(file);
    };

    const addCategory = async () => {
        try {
            const category = await categoryStore.create(newCategory);
            onCategoryAdded(category);
            setForm((current) => ({ ...current, category: category.id }));
            setNewCategory('');
            setError('');
        } catch {
            setError('Vui lòng nhập tên loại sản phẩm.');
        }
    };

    const submit = async (e) => {
        e.preventDefault();
        setError('');
        if (!form.name.trim() || form.price === '') {
            setError('Vui lòng nhập tên và giá sản phẩm.');
            return;
        }
        setSaving(true);
        const payload = {
            name: form.name.trim(),
            price: Number(form.price),
            category: form.category,
            image: form.image.trim(),
            desc: form.desc.trim(),
            badge: form.badge.trim(),
        };
        try {
            const rec = editing
                ? await productStore.update(initial.id, payload)
                : await productStore.create(payload);
            onSaved(rec, editing);
            onClose();
        } catch (err) {
            setError('Không thể lưu sản phẩm. Vui lòng thử lại.');
            console.error(err);
        } finally {
            setSaving(false);
        }
    };

    const field = 'w-full rounded-xl border border-amber-800/30 bg-[#14100b] px-4 py-2.5 text-amber-50 placeholder:text-amber-200/40 outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/40 transition';

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-full max-w-lg animate-rise rounded-2xl border border-amber-700/40 bg-[#1b150e] p-7 shadow-2xl max-h-[90vh] overflow-y-auto">
                <button onClick={onClose} className="absolute right-5 top-5 text-amber-200/60 hover:text-amber-100 transition" aria-label="Đóng">
                    <X size={22} />
                </button>
                <h3 className="font-display text-3xl font-bold text-amber-50">{editing ? 'Sửa sản phẩm' : 'Thêm sản phẩm mới'}</h3>
                <p className="mt-1 text-sm text-amber-100/55">Nhập thông tin sản phẩm đồ đồng.</p>
                <form onSubmit={submit} className="mt-6 space-y-4">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-amber-200">Tên sản phẩm *</label>
                        <input value={form.name} onChange={set('name')} placeholder="Ví dụ: Đôi hạc đồng chầu" className={field} />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-amber-200">Giá (₫) *</label>
                            <input type="number" min="0" value={form.price} onChange={set('price')} placeholder="8500000" className={field} />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-amber-200">Loại sản phẩm *</label>
                            <select value={form.category} onChange={set('category')} className={field}>
                                {categories.map((c) => (
                                    <option key={c.id} value={c.id} className="bg-[#14100b]">{c.label}</option>
                                ))}
                            </select>
                            <div className="flex gap-2">
                                <input value={newCategory} onChange={(e) => setNewCategory(e.target.value)} placeholder="Tên loại mới..." className={field} />
                                <button type="button" onClick={addCategory} className="shrink-0 rounded-xl bg-amber-700/30 px-3 text-sm text-amber-200 hover:bg-amber-600 hover:text-white">Thêm loại</button>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-amber-200">Hình ảnh sản phẩm</label>
                        <input type="file" accept="image/*" onChange={selectImage} className={`${field} file:mr-4 file:rounded-full file:border-0 file:bg-amber-700/30 file:px-4 file:py-1.5 file:text-sm file:text-amber-200 hover:file:bg-amber-600 hover:file:text-white`} />
                        <p className="text-xs text-amber-100/40">Chấp nhận JPG, PNG, WEBP… tối đa 1.5 MB.</p>
                        {form.image && (
                            <div className="relative mt-1 overflow-hidden rounded-xl border border-amber-800/30">
                                <img src={form.image} alt="Xem trước sản phẩm" className="h-48 w-full object-cover" />
                                <button type="button" onClick={() => setForm((current) => ({ ...current, image: '' }))} className="absolute right-2 top-2 rounded-full bg-black/70 p-2 text-white hover:bg-red-600" aria-label="Xóa ảnh"><X size={16} /></button>
                            </div>
                        )}
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-amber-200">Nhãn (tùy chọn)</label>
                        <input value={form.badge} onChange={set('badge')} placeholder="Bán chạy / Mới / Cao cấp" className={field} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-amber-200">Mô tả</label>
                        <textarea value={form.desc} onChange={set('desc')} rows={3} placeholder="Mô tả ngắn về sản phẩm..." className={field} />
                    </div>
                    {error && <p className="text-sm text-red-400">{error}</p>}
                    <div className="flex gap-3 pt-1">
                        <button type="submit" disabled={saving} className="flex-1 rounded-full bg-gradient-to-r from-amber-500 to-amber-700 px-6 py-3 font-semibold text-[#14100b] hover:scale-[1.02] active:scale-95 transition disabled:opacity-60">
                            {saving ? 'Đang lưu...' : editing ? 'Cập nhật' : 'Lưu sản phẩm'}
                        </button>
                        <button type="button" onClick={onClose} className="rounded-full border border-amber-700/40 px-6 py-3 font-semibold text-amber-100 hover:bg-amber-700/20 transition">
                            Hủy
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const DeleteConfirm = ({ target, onCancel, onConfirm, deleting }) => {
    if (!target) return null;
    return (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onCancel} />
            <div className="relative w-full max-w-md animate-rise rounded-2xl border border-red-700/40 bg-[#1b150e] p-7 shadow-2xl">
                <h3 className="font-display text-2xl font-bold text-amber-50">Xóa sản phẩm?</h3>
                <p className="mt-2 text-sm text-amber-100/60">
                    Bạn có chắc muốn xóa <span className="font-semibold text-amber-200">{target.name}</span>? Hành động này không thể hoàn tác.
                </p>
                <div className="mt-6 flex gap-3">
                    <button onClick={onConfirm} disabled={deleting} className="flex-1 rounded-full bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-500 active:scale-95 transition disabled:opacity-60">
                        {deleting ? 'Đang xóa...' : 'Xóa'}
                    </button>
                    <button onClick={onCancel} className="rounded-full border border-amber-700/40 px-6 py-3 font-semibold text-amber-100 hover:bg-amber-700/20 transition">
                        Hủy
                    </button>
                </div>
            </div>
        </div>
    );
};

const AdminPage = () => {
    const [loggedIn, setLoggedIn] = useState(adminAuth.isLoggedIn());
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [loginError, setLoginError] = useState('');
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState('');
    const [cat, setCat] = useState('all');
    const [formOpen, setFormOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [categories, setCategories] = useState(CATEGORIES.filter((item) => item.id !== 'all'));

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return products.filter((p) => {
            const okCat = cat === 'all' || p.category === cat;
            const okQ = !q || p.name.toLowerCase().includes(q);
            return okCat && okQ;
        });
    }, [products, cat, query]);

    useEffect(() => {
        if (!loggedIn) { setLoading(false); return; }
        productStore.list()
            .then(setProducts)
            .catch((err) => console.error('load products failed', err))
            .finally(() => setLoading(false));
    }, [loggedIn]);

    useEffect(() => { categoryStore.list().then(setCategories); }, []);

    const catLabel = (id) => categories.find((c) => c.id === id)?.label || id;

    const login = (e) => {
        e.preventDefault();
        if (adminAuth.login(credentials.username, credentials.password)) {
            setLoggedIn(true);
            setLoginError('');
            setLoading(true);
        } else {
            setLoginError('Tên đăng nhập hoặc mật khẩu không đúng.');
        }
    };

    if (!loggedIn) return (
        <div className="min-h-screen grid place-items-center px-4 bg-[#14100b]">
            <form onSubmit={login} className="w-full max-w-md rounded-2xl border border-amber-800/30 bg-[#1b150e] p-8 shadow-2xl">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-amber-700/25 text-amber-400"><LockKeyhole size={26} /></div>
                <h1 className="mt-5 text-center font-display text-4xl font-bold text-amber-50">Đăng nhập quản trị</h1>
                <p className="mt-2 text-center text-sm text-amber-100/55">Quản lý sản phẩm Đồng Mỹ Nghệ Phúc Long</p>
                <label className="mt-7 block text-sm text-amber-200">Tên đăng nhập
                    <input autoFocus value={credentials.username} onChange={(e) => setCredentials({ ...credentials, username: e.target.value })} className="mt-2 w-full rounded-xl border border-amber-800/30 bg-[#100c07] px-4 py-3 text-amber-50 outline-none focus:border-amber-500" />
                </label>
                <label className="mt-4 block text-sm text-amber-200">Mật khẩu
                    <input type="password" value={credentials.password} onChange={(e) => setCredentials({ ...credentials, password: e.target.value })} className="mt-2 w-full rounded-xl border border-amber-800/30 bg-[#100c07] px-4 py-3 text-amber-50 outline-none focus:border-amber-500" />
                </label>
                {loginError && <p className="mt-4 rounded-lg bg-red-950/40 px-4 py-3 text-sm text-red-300">{loginError}</p>}
                <button className="mt-6 w-full rounded-full bg-gradient-to-r from-amber-500 to-amber-700 py-3 font-semibold text-[#14100b]">Đăng nhập</button>
                <Link to="/" className="mt-4 block text-center text-sm text-amber-300/70 hover:text-amber-200">Quay về trang chủ</Link>
            </form>
        </div>
    );

    const openAdd = () => { setEditing(null); setFormOpen(true); };
    const openEdit = (p) => { setEditing(p); setFormOpen(true); };

    const onSaved = (rec, wasEditing) => {
        setProducts((prev) => wasEditing
            ? prev.map((p) => (p.id === rec.id ? rec : p))
            : [rec, ...prev]);
    };

    const confirmDelete = async () => {
        if (!deleteTarget) return;
        setDeleting(true);
        try {
            await productStore.delete(deleteTarget.id);
            setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
            setDeleteTarget(null);
        } catch (err) {
            console.error('delete failed', err);
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div className="min-h-screen">
            <header className="sticky top-0 z-40 border-b border-amber-800/25 bg-[#14100b]/85 backdrop-blur-md">
                <div className="mx-auto flex max-w-[80rem] items-center justify-between px-5 py-4">
                    <div className="flex items-center gap-3">
                        <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-amber-500 to-amber-800 font-display text-2xl font-bold text-[#14100b]">P</div>
                        <div className="leading-tight">
                            <p className="font-display text-2xl font-bold text-amber-100">Quản trị</p>
                            <p className="text-[11px] uppercase tracking-[0.25em] text-amber-500/70">Đồng Mỹ Nghệ Phúc Long</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Link to="/" className="flex items-center gap-2 rounded-full border border-amber-600/40 px-4 py-2 text-sm font-medium text-amber-200 hover:bg-amber-600 hover:text-white transition"><ArrowLeft size={16} /> <span className="hidden sm:inline">Trang chủ</span></Link>
                        <button onClick={() => { adminAuth.logout(); setLoggedIn(false); }} className="flex items-center gap-2 rounded-full border border-red-700/40 px-4 py-2 text-sm text-red-300 hover:bg-red-700 hover:text-white"><LogOut size={16} /> <span className="hidden sm:inline">Đăng xuất</span></button>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-[80rem] px-5 py-10">
                <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="text-sm uppercase tracking-[0.3em] text-amber-500/70">Bảng điều khiển</p>
                        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-amber-50">Quản lý sản phẩm</h1>
                        <p className="mt-2 text-amber-100/55">Tổng cộng {products.length} sản phẩm.</p>
                    </div>
                    <button onClick={openAdd} className="flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-700 px-5 py-3 text-sm font-semibold text-[#14100b] hover:scale-[1.03] active:scale-95 transition">
                        <Plus size={18} /> Thêm sản phẩm
                    </button>
                </div>

                <div className="mb-6 flex flex-col gap-3 sm:flex-row">
                    <div className="relative flex-1">
                        <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-amber-500/60" size={18} />
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Tìm theo tên sản phẩm..."
                            className="w-full rounded-full border border-amber-800/30 bg-[#1b150e] py-3 pl-11 pr-4 text-amber-50 placeholder:text-amber-200/40 outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/40 transition"
                        />
                    </div>
                    <select value={cat} onChange={(e) => setCat(e.target.value)} className="rounded-full border border-amber-800/30 bg-[#1b150e] px-5 py-3 text-amber-50 outline-none focus:border-amber-500/60 transition">
                        {[{ id: 'all', label: 'Tất cả sản phẩm' }, ...categories].map((c) => (
                            <option key={c.id} value={c.id} className="bg-[#14100b]">{c.label}</option>
                        ))}
                    </select>
                </div>

                <div className="overflow-hidden rounded-2xl border border-amber-800/25 bg-[#1b150e]">
                    {loading ? (
                        <div className="divide-y divide-amber-800/15">
                            {Array.from({ length: 6 }).map((_, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 animate-pulse">
                                    <div className="h-14 w-14 rounded-lg bg-[#241c12]" />
                                    <div className="flex-1 space-y-2">
                                        <div className="h-4 w-1/3 rounded bg-[#241c12]" />
                                        <div className="h-3 w-1/4 rounded bg-[#241c12]" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : filtered.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[640px] text-left">
                                <thead>
                                    <tr className="border-b border-amber-800/25 text-xs uppercase tracking-wider text-amber-500/70">
                                        <th className="px-4 py-3 font-medium">Sản phẩm</th>
                                        <th className="px-4 py-3 font-medium">Loại</th>
                                        <th className="px-4 py-3 font-medium">Giá</th>
                                        <th className="px-4 py-3 font-medium">Nhãn</th>
                                        <th className="px-4 py-3 font-medium text-right">Hành động</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-amber-800/15">
                                    {filtered.map((p) => (
                                        <tr key={p.id} className="hover:bg-amber-900/10 transition">
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-3">
                                                    <img
                                                        src={p.image || FALLBACK_IMG}
                                                        alt={p.name}
                                                        onError={(e) => { e.currentTarget.src = FALLBACK_IMG; }}
                                                        className="h-14 w-14 shrink-0 rounded-lg object-cover"
                                                    />
                                                    <div>
                                                        <p className="font-medium text-amber-50">{p.name}</p>
                                                        <p className="max-w-xs truncate text-xs text-amber-100/45">{p.desc}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-sm text-amber-100/70">{catLabel(p.category)}</td>
                                            <td className="px-4 py-3 font-semibold text-amber-400">{formatPrice(p.price)}</td>
                                            <td className="px-4 py-3">
                                                {p.badge ? (
                                                    <span className="rounded-full bg-amber-700/25 px-2.5 py-1 text-xs text-amber-200">{p.badge}</span>
                                                ) : (
                                                    <span className="text-amber-100/30">—</span>
                                                )}
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button onClick={() => openEdit(p)} className="flex items-center gap-1.5 rounded-full border border-amber-600/40 px-3 py-1.5 text-sm text-amber-200 hover:bg-amber-600 hover:text-white transition" aria-label="Sửa">
                                                        <Pencil size={15} /> <span className="hidden sm:inline">Sửa</span>
                                                    </button>
                                                    <button onClick={() => setDeleteTarget(p)} className="flex items-center gap-1.5 rounded-full border border-red-600/40 px-3 py-1.5 text-sm text-red-300 hover:bg-red-600 hover:text-white transition" aria-label="Xóa">
                                                        <Trash2 size={15} /> <span className="hidden sm:inline">Xóa</span>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="py-20 text-center">
                            <PackageOpen className="mx-auto text-amber-600/50" size={44} strokeWidth={1.5} />
                            <p className="mt-4 font-display text-2xl text-amber-100">Chưa có sản phẩm</p>
                            <p className="mt-2 text-amber-100/55">Thêm sản phẩm mới hoặc thử bộ lọc khác.</p>
                            <button onClick={openAdd} className="mt-5 inline-flex items-center gap-2 rounded-full bg-amber-700/30 px-5 py-2 text-sm text-amber-200 hover:bg-amber-600 hover:text-white transition">
                                <Plus size={16} /> Thêm sản phẩm
                            </button>
                        </div>
                    )}
                </div>
            </main>

            <ProductForm
                open={formOpen}
                initial={editing}
                onClose={() => setFormOpen(false)}
                onSaved={onSaved}
                categories={categories}
                onCategoryAdded={(category) => setCategories((current) => current.some((item) => item.id === category.id) ? current : [...current, category])}
            />
            <DeleteConfirm
                target={deleteTarget}
                deleting={deleting}
                onCancel={() => setDeleteTarget(null)}
                onConfirm={confirmDelete}
            />
        </div>
    );
};

export default AdminPage;
