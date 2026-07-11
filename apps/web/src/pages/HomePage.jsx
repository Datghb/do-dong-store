import React, { useState, useMemo } from 'react';
import { Search, Phone, Sparkles, ShieldCheck, Truck, Star, Plus, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS, formatPrice } from '@/data/products';
import ChatWidget from '@/components/ChatWidget';

const HERO = 'https://images.hostinger.com/079be096-1026-4a0e-8332-92ad034b7fcd.png';

const TICKER = ['Hạc Đồng', 'Đỉnh Đồng', 'Bộ Ngũ Sự', 'Bình Hoa Đồng', 'Tượng Phong Thủy', 'Đồ Thờ Cúng'];

const ProductCard = ({ p }) => (
    <article className="group relative overflow-hidden rounded-2xl border border-amber-800/25 bg-[#1b150e] transition-all duration-500 hover:border-amber-500/50 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-amber-900/30 [perspective:1000px]">
        <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-b from-[#241c12] to-[#120e08]">
            <img
                src={p.image}
                alt={p.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-hover:[transform:rotateY(-4deg)]"
            />
            {p.badge && (
                <span className="absolute left-3 top-3 rounded-full bg-amber-600/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    {p.badge}
                </span>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120e08] via-transparent to-transparent opacity-70" />
        </div>
        <div className="p-5">
            <p className="text-xs uppercase tracking-widest text-amber-500/70">
                {CATEGORIES.find((c) => c.id === p.category)?.label}
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-semibold text-amber-50 leading-tight">{p.name}</h3>
            <p className="mt-2 text-sm text-amber-100/55 line-clamp-2">{p.desc}</p>
            <div className="mt-4 flex items-center justify-between">
                <span className="font-display text-xl font-bold text-amber-400">{formatPrice(p.price)}</span>
                <a href="tel:0987654321" className="rounded-full bg-amber-700/25 px-4 py-2 text-sm font-medium text-amber-200 hover:bg-amber-600 hover:text-white transition">
                    Đặt mua
                </a>
            </div>
        </div>
    </article>
);

const HomePage = () => {
    const [cat, setCat] = useState('all');
    const [query, setQuery] = useState('');
    const [products, setProducts] = useState(() => {
        try {
            return [...PRODUCTS, ...JSON.parse(localStorage.getItem('custom-products') || '[]')];
        } catch {
            return PRODUCTS;
        }
    });
    const [showForm, setShowForm] = useState(false);
    const [error, setError] = useState('');
    const [form, setForm] = useState({ name: '', category: 'hac-dong', price: '', image: '', desc: '', badge: '' });

    const addProduct = (e) => {
        e.preventDefault();
        const price = Number(form.price);
        if (!form.name.trim() || !form.desc.trim() || !form.image.trim() || !Number.isFinite(price) || price <= 0) {
            setError('Vui lòng nhập đầy đủ tên, mô tả, ảnh và giá hợp lệ.');
            return;
        }
        const product = { ...form, id: `custom-${Date.now()}`, name: form.name.trim(), desc: form.desc.trim(), image: form.image.trim(), badge: form.badge.trim(), price };
        const customProducts = [...products.filter((p) => String(p.id).startsWith('custom-')), product];
        localStorage.setItem('custom-products', JSON.stringify(customProducts));
        setProducts((current) => [...current, product]);
        setForm({ name: '', category: 'hac-dong', price: '', image: '', desc: '', badge: '' });
        setError('');
        setShowForm(false);
        setCat('all');
        setQuery('');
        requestAnimationFrame(() => document.querySelector('#san-pham')?.scrollIntoView({ behavior: 'smooth' }));
    };

    const filtered = useMemo(() => {
        return products.filter((p) => {
            const okCat = cat === 'all' || p.category === cat;
            const q = query.trim().toLowerCase();
            const okQ = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
            return okCat && okQ;
        });
    }, [cat, query, products]);

    return (
        <div className="min-h-screen">
            {/* Header */}
            <header className="sticky top-0 z-40 border-b border-amber-800/25 bg-[#14100b]/85 backdrop-blur-md">
                <div className="mx-auto flex max-w-[90rem] items-center justify-between px-5 py-4">
                    <div className="flex items-center gap-3">
                        <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-amber-500 to-amber-800 font-display text-2xl font-bold text-[#14100b]">P</div>
                        <div className="leading-tight">
                            <p className="font-display text-2xl font-bold text-amber-100">Phúc Long</p>
                            <p className="text-[11px] uppercase tracking-[0.25em] text-amber-500/70">Đồng Mỹ Nghệ</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 rounded-full bg-amber-600 px-4 py-2 text-sm font-semibold text-[#14100b] hover:bg-amber-500 transition">
                            <Plus size={16} /> <span className="hidden sm:inline">Thêm sản phẩm</span>
                        </button>
                        <a href="tel:0987654321" className="flex items-center gap-2 rounded-full border border-amber-600/40 px-4 py-2 text-sm font-medium text-amber-200 hover:bg-amber-600 hover:text-white transition">
                            <Phone size={16} /> <span className="hidden md:inline">0987 654 321</span>
                        </a>
                    </div>
                </div>
            </header>

            {/* Hero */}
            <section className="relative min-h-[82vh] flex items-center overflow-hidden">
                <img src={HERO} alt="Xưởng đồ đồng Phúc Long" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#14100b] via-[#14100b]/85 to-[#14100b]/30" />
                <div className="relative mx-auto w-full max-w-[90rem] px-5 py-24">
                    <div className="max-w-2xl animate-rise">
                        <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 px-4 py-1.5 text-xs uppercase tracking-widest text-amber-300">
                            <Sparkles size={14} /> Chế tác thủ công truyền thống
                        </span>
                        <h1 className="mt-6 font-display text-5xl sm:text-7xl font-bold leading-[1.02] text-amber-50">
                            Tinh hoa <span className="text-amber-400">đồ đồng</span> Việt cho không gian thờ tự
                        </h1>
                        <p className="mt-6 max-w-xl text-lg text-amber-100/70">
                            Hạc đồng, đồ thờ đồng và đồ trang trí đồng nguyên chất — chạm khắc tinh xảo, độ bền vượt thời gian.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <a href="#san-pham" className="rounded-full bg-gradient-to-r from-amber-500 to-amber-700 px-7 py-3.5 font-semibold text-[#14100b] hover:scale-[1.03] active:scale-95 transition">
                                Xem sản phẩm
                            </a>
                            <a href="tel:0987654321" className="rounded-full border border-amber-400/50 px-7 py-3.5 font-semibold text-amber-100 hover:bg-amber-400/10 transition">
                                Tư vấn miễn phí
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Ticker */}
            <div className="border-y border-amber-800/25 bg-[#1b150e] py-4 overflow-hidden">
                <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
                    {[...TICKER, ...TICKER].map((t, i) => (
                        <span key={i} className="flex items-center gap-10 font-display text-2xl text-amber-500/50">
                            {t} <Star size={14} className="text-amber-600" />
                        </span>
                    ))}
                </div>
            </div>

            {/* Trust bar */}
            <section className="mx-auto max-w-[90rem] px-5 py-14 grid gap-6 sm:grid-cols-3">
                {[
                    { icon: ShieldCheck, t: 'Đồng nguyên chất', d: 'Cam kết chất liệu 100%, bảo hành 12 tháng.' },
                    { icon: Truck, t: 'Giao hàng toàn quốc', d: 'Đóng gói chống va đập, ship tận nơi.' },
                    { icon: Sparkles, t: 'Chạm khắc thủ công', d: 'Nghệ nhân làng nghề truyền thống.' },
                ].map((f) => (
                    <div key={f.t} className="flex items-start gap-4 rounded-xl border border-amber-800/20 bg-[#1b150e] p-5">
                        <f.icon className="mt-0.5 shrink-0 text-amber-400" size={26} strokeWidth={1.5} />
                        <div>
                            <p className="font-semibold text-amber-100">{f.t}</p>
                            <p className="text-sm text-amber-100/55">{f.d}</p>
                        </div>
                    </div>
                ))}
            </section>

            {/* Products */}
            <section id="san-pham" className="mx-auto max-w-[90rem] px-5 pb-24">
                <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="text-sm uppercase tracking-[0.3em] text-amber-500/70">Bộ sưu tập</p>
                        <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-amber-50">Sản phẩm đồ đồng</h2>
                    </div>
                    <div className="relative w-full max-w-sm">
                        <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-amber-500/60" size={18} />
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Tìm kiếm sản phẩm..."
                            className="w-full rounded-full border border-amber-800/30 bg-[#1b150e] py-3 pl-11 pr-4 text-amber-50 placeholder:text-amber-200/40 outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/40 transition"
                        />
                    </div>
                </div>

                {/* Filters */}
                <div className="mb-10 flex flex-wrap gap-3">
                    {CATEGORIES.map((c) => (
                        <button
                            key={c.id}
                            onClick={() => setCat(c.id)}
                            className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                                cat === c.id
                                    ? 'bg-gradient-to-r from-amber-500 to-amber-700 text-[#14100b]'
                                    : 'border border-amber-800/30 text-amber-200/80 hover:border-amber-500/50 hover:text-amber-100'
                            }`}
                        >
                            {c.label}
                        </button>
                    ))}
                </div>

                {filtered.length > 0 ? (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {filtered.map((p) => (
                            <ProductCard key={p.id} p={p} />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-amber-800/25 bg-[#1b150e] py-20 text-center">
                        <p className="font-display text-2xl text-amber-100">Không tìm thấy sản phẩm</p>
                        <p className="mt-2 text-amber-100/55">Thử từ khóa khác hoặc chọn lại danh mục.</p>
                        <button
                            onClick={() => { setQuery(''); setCat('all'); }}
                            className="mt-5 rounded-full bg-amber-700/30 px-5 py-2 text-sm text-amber-200 hover:bg-amber-600 hover:text-white transition"
                        >
                            Xóa bộ lọc
                        </button>
                    </div>
                )}
            </section>

            {/* Footer */}
            <footer className="border-t border-amber-800/25 bg-[#100c07]">
                <div className="mx-auto max-w-[90rem] px-5 py-14 grid gap-8 sm:grid-cols-3">
                    <div>
                        <p className="font-display text-2xl font-bold text-amber-100">Đồng Mỹ Nghệ Phúc Long</p>
                        <p className="mt-3 text-sm text-amber-100/55 max-w-xs">Chuyên chế tác và cung cấp đồ đồng thờ cúng, trang trí thủ công cao cấp.</p>
                    </div>
                    <div className="text-sm text-amber-100/70 space-y-2">
                        <p className="font-semibold text-amber-200">Liên hệ</p>
                        <p>Hotline: 0987 654 321</p>
                        <p>Email: lienhe@phuclongdong.vn</p>
                        <p>Xưởng: Làng nghề Ý Yên, Nam Định</p>
                    </div>
                    <div className="text-sm text-amber-100/70 space-y-2">
                        <p className="font-semibold text-amber-200">Danh mục</p>
                        {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                            <p key={c.id}>{c.label}</p>
                        ))}
                    </div>
                </div>
                <div className="border-t border-amber-800/20 py-5 text-center text-xs text-amber-100/40">
                    © {new Date().getFullYear()} Đồng Mỹ Nghệ Phúc Long. Bảo lưu mọi quyền.
                </div>
            </footer>

            <ChatWidget />

            {showForm && (
                <div className="fixed inset-0 z-[60] grid place-items-center bg-black/75 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && setShowForm(false)}>
                    <form onSubmit={addProduct} className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-amber-700/40 bg-[#1b150e] p-6 shadow-2xl sm:p-8">
                        <div className="mb-6 flex items-start justify-between">
                            <div>
                                <p className="text-xs uppercase tracking-[0.25em] text-amber-500">Quản lý sản phẩm</p>
                                <h2 className="mt-1 font-display text-3xl font-bold text-amber-50">Thêm sản phẩm mới</h2>
                            </div>
                            <button type="button" onClick={() => setShowForm(false)} className="rounded-full p-2 text-amber-200/60 hover:bg-amber-800/30 hover:text-amber-100"><X size={22} /></button>
                        </div>
                        <div className="grid gap-5 sm:grid-cols-2">
                            <label className="sm:col-span-2 text-sm text-amber-100/80">Tên sản phẩm *
                                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 w-full rounded-xl border border-amber-800/40 bg-[#100c07] px-4 py-3 text-amber-50 outline-none focus:border-amber-500" placeholder="Ví dụ: Đỉnh đồng hoa sòi" />
                            </label>
                            <label className="text-sm text-amber-100/80">Danh mục *
                                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="mt-2 w-full rounded-xl border border-amber-800/40 bg-[#100c07] px-4 py-3 text-amber-50 outline-none focus:border-amber-500">
                                    {CATEGORIES.filter((c) => c.id !== 'all').map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                                </select>
                            </label>
                            <label className="text-sm text-amber-100/80">Giá bán (VNĐ) *
                                <input type="number" min="1" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="mt-2 w-full rounded-xl border border-amber-800/40 bg-[#100c07] px-4 py-3 text-amber-50 outline-none focus:border-amber-500" placeholder="5000000" />
                            </label>
                            <label className="sm:col-span-2 text-sm text-amber-100/80">Đường dẫn ảnh *
                                <input type="url" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="mt-2 w-full rounded-xl border border-amber-800/40 bg-[#100c07] px-4 py-3 text-amber-50 outline-none focus:border-amber-500" placeholder="https://example.com/san-pham.jpg" />
                            </label>
                            <label className="sm:col-span-2 text-sm text-amber-100/80">Mô tả *
                                <textarea rows="3" value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} className="mt-2 w-full resize-none rounded-xl border border-amber-800/40 bg-[#100c07] px-4 py-3 text-amber-50 outline-none focus:border-amber-500" placeholder="Mô tả chất liệu, kích thước, đặc điểm..." />
                            </label>
                            <label className="sm:col-span-2 text-sm text-amber-100/80">Nhãn nổi bật
                                <input value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })} className="mt-2 w-full rounded-xl border border-amber-800/40 bg-[#100c07] px-4 py-3 text-amber-50 outline-none focus:border-amber-500" placeholder="Mới, Bán chạy, Cao cấp..." />
                            </label>
                        </div>
                        {form.image && <img src={form.image} alt="Xem trước" className="mt-5 h-40 w-full rounded-xl border border-amber-800/30 object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />}
                        {error && <p className="mt-4 rounded-lg bg-red-950/50 px-4 py-3 text-sm text-red-300">{error}</p>}
                        <div className="mt-7 flex justify-end gap-3">
                            <button type="button" onClick={() => setShowForm(false)} className="rounded-full border border-amber-800/40 px-5 py-2.5 text-amber-200 hover:bg-amber-900/30">Hủy</button>
                            <button type="submit" className="rounded-full bg-gradient-to-r from-amber-500 to-amber-700 px-6 py-2.5 font-semibold text-[#14100b] hover:brightness-110">Lưu sản phẩm</button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};

export default HomePage;
