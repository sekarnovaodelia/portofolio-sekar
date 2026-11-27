import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { ScrollReveal } from '../../ui/ScrollReveal';

// TODO: isi codeUrl / demoUrl kalau ada, dan taruh screenshot di /public/tanisugih/
const project = {
    title: 'Tani Sugih',
    category: 'Web App',
    codeUrl: null,
    demoUrl: "https://tanisugih.com/index.php",
    cover: '/tanisugih/1.png',
    images: ['/tanisugih/1.png', '/tanisugih/2.png', '/tanisugih/3.png', '/tanisugih/4.png'],
};

const techStack = [
    { group: 'Frontend', items: ['HTML', 'CSS', 'JavaScript'] },
    { group: 'Backend', items: ['PHP (Vanilla)', 'MySQLi'] },
    { group: 'Database', items: ['MySQL'] },
];

export const TaniSugihDetail = () => {
    const { t } = useLanguage();
    const [activeIndex, setActiveIndex] = useState(null);

    const overview = t({
        en: 'Tani Sugih is a digital agriculture e-commerce platform that connects fertilizer producers, official kiosks, and farmers in one place.',
        id: 'Tani Sugih adalah platform e-commerce pertanian digital yang menghubungkan produsen pupuk, kios resmi, dan petani dalam satu tempat.',
    });

    const problem = t({
        en: 'Farmers often cannot tell whether a product is in stock at a nearby kiosk before travelling there. Tani Sugih lets them order online, then either get it delivered or pick it up at a kiosk with a redeem code, while also giving them a community forum and a place to record their farmland.',
        id: 'Petani sering tidak tahu apakah stok produk tersedia di kios terdekat sebelum datang ke sana. Tani Sugih memungkinkan mereka memesan secara daring, lalu menerima pengiriman atau mengambil barang di kios dengan kode penukaran. Ada juga forum komunitas dan pencatatan data lahan.',
    });

    const role = t({
        en: 'I worked as a front-end developer during my internship at a software house, and also helped with the PHP back-end: form processing, database queries, sessions, and endpoints.',
        id: 'Saya berperan sebagai front-end developer saat PKL di sebuah software house, dan ikut membantu sisi back-end PHP: pemrosesan formulir, query database, session, dan endpoint.',
    });

    const features = [
        {
            icon: 'login',
            title: t({ en: 'Register & login', id: 'Register & login' }),
            desc: t({ en: 'Split-panel layout, live validation, and tiered region picker from province to village.', id: 'Tata letak dua panel, validasi langsung, dan pilihan wilayah bertingkat dari provinsi sampai desa.' }),
        },
        {
            icon: 'shopping_cart',
            title: t({ en: 'Cart & checkout', id: 'Keranjang & checkout' }),
            desc: t({ en: 'Live subtotal, stock check at the nearest kiosk, and two routes: delivery or kiosk pickup.', id: 'Subtotal langsung, cek stok kios terdekat, dan dua jalur: pengiriman atau ambil di kios.' }),
        },
        {
            icon: 'qr_code_2',
            title: t({ en: 'Redeem code (O2O)', id: 'Kode penukaran (O2O)' }),
            desc: t({ en: 'A unique code with a QR is generated after checkout, to be shown at the kiosk.', id: 'Kode unik beserta QR dibuat setelah checkout, ditunjukkan ke petugas kios.' }),
        },
        {
            icon: 'forum',
            title: t({ en: 'Farmer forum', id: 'Forum petani' }),
            desc: t({ en: 'Discussions with categories, search, image upload, replies, likes, and reports.', id: 'Diskusi dengan kategori, pencarian, unggah gambar, balasan, suka, dan pelaporan.' }),
        },
        {
            icon: 'receipt_long',
            title: t({ en: 'Order history', id: 'Riwayat pesanan' }),
            desc: t({ en: 'Order summary and status labels with color and icon, plus payment proof upload.', id: 'Ringkasan pesanan dan label status berwarna beserta ikon, plus unggah bukti pembayaran.' }),
        },
        {
            icon: 'notifications',
            title: t({ en: 'Notifications', id: 'Notifikasi' }),
            desc: t({ en: 'Updates on order status changes and replies in followed discussions.', id: 'Info perubahan status pesanan dan balasan pada diskusi yang diikuti.' }),
        },
        {
            icon: 'landscape',
            title: t({ en: 'Farmland management', id: 'Manajemen lahan' }),
            desc: t({ en: 'Record land size, soil type, water source, location, and planting season history.', id: 'Catat luas, jenis tanah, sumber air, lokasi, dan riwayat musim tanam.' }),
        },
    ];

    const next = (e) => {
        e.stopPropagation();
        setActiveIndex((i) => (i + 1) % project.images.length);
    };
    const prev = (e) => {
        e.stopPropagation();
        setActiveIndex((i) => (i - 1 + project.images.length) % project.images.length);
    };

    return (
        <main className="pt-10 pb-20 bg-background-light dark:bg-background-dark min-h-screen">
            <div className="max-w-5xl mx-auto px-4 sm:px-6">

                <Link
                    to="/#portfolio"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-text-muted hover:text-primary transition-colors mb-8"
                >
                    <span className="material-symbols-outlined text-lg">arrow_back</span>
                    {t({ en: 'Back to projects', id: 'Kembali ke proyek' })}
                </Link>

                {/* Hero */}
                <ScrollReveal>
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">{project.category}</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-text-main dark:text-white mt-2 mb-4">{project.title}</h1>
                    <p className="text-text-muted text-lg max-w-2xl mb-6">{overview}</p>

                    <div className="flex flex-wrap gap-3">
                        {project.demoUrl && (
                            <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-1 px-5 py-2 rounded-full bg-primary text-white text-sm font-semibold shadow-sm shadow-primary/30 hover:opacity-90 transition-opacity"
                            >
                                <span className="material-symbols-outlined text-lg">open_in_new</span> Live Demo
                            </a>
                        )}
                        {project.codeUrl && (
                            <a
                                href={project.codeUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-1 px-5 py-2 rounded-full border border-gray-200 dark:border-gray-700 text-text-main dark:text-white text-sm font-semibold hover:border-primary hover:text-primary transition-colors"
                            >
                                <span className="material-symbols-outlined text-lg">code</span> Code
                            </a>
                        )}
                    </div>
                </ScrollReveal>

                {/* Cover */}
                <ScrollReveal>
                    <div className="mt-10 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm aspect-video bg-gray-100 dark:bg-gray-900">
                        <img src={project.cover} alt={project.title} className="w-full h-full object-cover" />
                    </div>
                </ScrollReveal>

                {/* About */}
                <ScrollReveal>
                    <section className="mt-16">
                        <h2 className="text-2xl font-bold text-text-main dark:text-white mb-3">
                            {t({ en: 'Why Tani Sugih', id: 'Kenapa Tani Sugih' })}
                        </h2>
                        <p className="text-text-muted max-w-3xl leading-relaxed">{problem}</p>
                    </section>
                </ScrollReveal>

                {/* Role */}
                <ScrollReveal>
                    <section className="mt-12">
                        <h2 className="text-2xl font-bold text-text-main dark:text-white mb-3">
                            {t({ en: 'My role', id: 'Peran saya' })}
                        </h2>
                        <p className="text-text-muted max-w-3xl leading-relaxed">{role}</p>
                    </section>
                </ScrollReveal>

                {/* Features */}
                <ScrollReveal>
                    <section className="mt-16">
                        <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6">
                            {t({ en: 'Key features', id: 'Fitur utama' })}
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {features.map((f) => (
                                <div
                                    key={f.icon}
                                    className="flex gap-4 p-5 rounded-2xl bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-800"
                                >
                                    <span className="material-symbols-outlined text-primary text-3xl">{f.icon}</span>
                                    <div>
                                        <h3 className="font-bold text-text-main dark:text-white mb-1">{f.title}</h3>
                                        <p className="text-sm text-text-muted">{f.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </ScrollReveal>

                {/* Tech stack */}
                <ScrollReveal>
                    <section className="mt-16">
                        <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6">Tech Stack</h2>
                        <div className="rounded-2xl bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-800 divide-y divide-gray-100 dark:divide-gray-800">
                            {techStack.map((row) => (
                                <div key={row.group} className="flex flex-col sm:flex-row sm:items-center gap-3 p-5">
                                    <span className="sm:w-32 shrink-0 text-sm font-semibold text-text-muted">{row.group}</span>
                                    <div className="flex flex-wrap gap-2">
                                        {row.items.map((item) => (
                                            <span
                                                key={item}
                                                className="px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary"
                                            >
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </ScrollReveal>

                {/* Gallery */}
                <ScrollReveal>
                    <section className="mt-16">
                        <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6">
                            {t({ en: 'Screenshots', id: 'Tampilan aplikasi' })}
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {project.images.map((img, idx) => (
                                <button
                                    key={img}
                                    onClick={() => setActiveIndex(idx)}
                                    className="group rounded-xl overflow-hidden aspect-video border border-gray-100 dark:border-gray-800 cursor-pointer"
                                >
                                    <img
                                        src={img}
                                        loading="lazy"
                                        alt={`${project.title} ${idx + 1}`}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </button>
                            ))}
                        </div>
                    </section>
                </ScrollReveal>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {activeIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setActiveIndex(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 md:p-8"
                    >
                        <div onClick={(e) => e.stopPropagation()} className="relative max-w-5xl w-full">
                            <img
                                src={project.images[activeIndex]}
                                alt={`${project.title} ${activeIndex + 1}`}
                                className="w-full max-h-[80vh] object-contain rounded-xl"
                            />
                            <button
                                onClick={() => setActiveIndex(null)}
                                className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center bg-black/50 hover:bg-black/80 text-white rounded-full"
                            >
                                <span className="material-symbols-outlined">close</span>
                            </button>
                            <button
                                onClick={prev}
                                className="absolute left-3 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-white/60 hover:bg-white/90 text-text-main rounded-full"
                            >
                                <span className="material-symbols-outlined">arrow_back_ios_new</span>
                            </button>
                            <button
                                onClick={next}
                                className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-white/60 hover:bg-white/90 text-text-main rounded-full"
                            >
                                <span className="material-symbols-outlined">arrow_forward_ios</span>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
};