import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  Package,
  Truck,
  TrendingUp,
  DollarSign,
  FileText,
  Bell,
  Search,
  Plus,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowUpRight,
  Download,
  ShieldCheck,
  Zap,
  BarChart3,
  Layers,
  Check,
  X,
  ChevronRight,
  Users,
  Box,
  Sparkles,
  FileSpreadsheet,
  SlidersHorizontal
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

// --- INITIAL DATA ---
const initialSalesForecast = [
  { bulan: 'Jul', aktual: 320, prediksi: 310 },
  { bulan: 'Agu', aktual: 380, prediksi: 365 },
  { bulan: 'Sep', aktual: 350, prediksi: 360 },
  { bulan: 'Okt', aktual: 440, prediksi: 430 },
  { bulan: 'Nov', aktual: 415, prediksi: 425 },
  { bulan: 'Des', aktual: 485, prediksi: 485 },
  { bulan: 'Jan (AI)', aktual: null, prediksi: 545 },
  { bulan: 'Feb (AI)', aktual: null, prediksi: 592 }
];

const categoryDistribution = [
  { name: 'Elektronik', value: 38, color: '#0F2942' },
  { name: 'Kebutuhan Pokok', value: 28, color: '#10B981' },
  { name: 'Alat Rumah Tangga', value: 20, color: '#3B82F6' },
  { name: 'Farmasi & Kesehatan', value: 14, color: '#F59E0B' }
];

const initialTransactions = [
  {
    id: 'TX-2026-0891',
    produk: 'Kopi Arabika Gayo 50kg',
    kategori: 'Kebutuhan Pokok',
    supplier: 'PT Sumatra Agroniaga',
    status: 'Selesai',
    biaya: 18500000,
    tanggal: '16 Des 2026'
  },
  {
    id: 'TX-2026-0892',
    produk: 'Minyak Goreng Curah 200L',
    kategori: 'Kebutuhan Pokok',
    supplier: 'CV Berkah Pangan',
    status: 'Dalam Pengiriman',
    biaya: 32400000,
    tanggal: '17 Des 2026'
  },
  {
    id: 'TX-2026-0893',
    produk: 'Beras Sentra Ramos 1 Ton',
    kategori: 'Kebutuhan Pokok',
    supplier: 'PT Padi Nusantara',
    status: 'Perlu Restock',
    biaya: 14200000,
    tanggal: '17 Des 2026'
  },
  {
    id: 'TX-2026-0894',
    produk: 'Laptop Operasional ThinkPad',
    kategori: 'Elektronik',
    supplier: 'PT Indo Mandiri Tech',
    status: 'Selesai',
    biaya: 45000000,
    tanggal: '15 Des 2026'
  },
  {
    id: 'TX-2026-0895',
    produk: 'Dispenser & Alat Dapur Kantor',
    kategori: 'Alat Rumah Tangga',
    supplier: 'PT Sejuk Bersama',
    status: 'Dalam Pengiriman',
    biaya: 9150000,
    tanggal: '17 Des 2026'
  },
  {
    id: 'TX-2026-0896',
    produk: 'Kotak P3K & Vitamin Karyawan',
    kategori: 'Farmasi & Kesehatan',
    supplier: 'PT Sehat Farma',
    status: 'Perlu Restock',
    biaya: 6400000,
    tanggal: '14 Des 2026'
  }
];

const initialInvoices = [
  { id: 'INV-2026-1104', supplier: 'PT Sumatra Agroniaga', nominal: 18500000, jatuhTempo: '20 Des 2026', approved: false },
  { id: 'INV-2026-1105', supplier: 'CV Berkah Pangan', nominal: 32400000, jatuhTempo: '22 Des 2026', approved: false },
  { id: 'INV-2026-1106', supplier: 'PT Indo Mandiri Tech', nominal: 45000000, jatuhTempo: '25 Des 2026', approved: false }
];

const initialPurchaseOrders = [
  {
    po: 'PO-2026-0841',
    barang: 'Laptop Kerja ThinkPad L14',
    supplier: 'PT Indo Mandiri Tech',
    jumlah: '25 Unit',
    estimasi: '18 Des 2026',
    step: 4, // 1..5
    statusLabel: 'Dalam Pengiriman'
  },
  {
    po: 'PO-2026-0840',
    barang: 'Kursi Ergonomis Kantor',
    supplier: 'CV Jaya Abadi',
    jumlah: '50 Unit',
    estimasi: '20 Des 2026',
    step: 2,
    statusLabel: 'Menunggu Persetujuan'
  },
  {
    po: 'PO-2026-0839',
    barang: 'Proyektor Ruang Rapat 4K',
    supplier: 'PT Media Digital',
    jumlah: '12 Unit',
    estimasi: 'Tiba di Gudang',
    step: 5,
    statusLabel: 'Tiba di Gudang'
  },
  {
    po: 'PO-2026-0838',
    barang: 'Kertas A4 & ATK Bulanan',
    supplier: 'PT Sinar Utama',
    jumlah: '200 Rim',
    estimasi: '19 Des 2026',
    step: 3,
    statusLabel: 'Diproses Supplier'
  },
  {
    po: 'PO-2026-0837',
    barang: 'AC Split 1.5 PK Inverter',
    supplier: 'CV Sejuk Bersama',
    jumlah: '8 Unit',
    estimasi: 'Tiba di Gudang',
    step: 5,
    statusLabel: 'Tiba di Gudang'
  }
];

const PO_STEPS = [
  { num: 1, title: 'Pengajuan PO', desc: 'Dokumen PO dibuat staf' },
  { num: 2, title: 'Persetujuan Manajer', desc: 'Validasi anggaran & kebutuhan' },
  { num: 3, title: 'Diproses Supplier', desc: 'Pengemasan di gudang vendor' },
  { num: 4, title: 'Dalam Pengiriman', desc: 'Armada logistik menuju gudang' },
  { num: 5, title: 'Diterima & QC', desc: 'Lolos inspeksi kualitas gudang' }
];

const formatRupiah = (num) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(num);
};

export default function App() {
  // Active Role View: 'landing' | 'admin' | 'staff'
  const [activeView, setActiveView] = useState('landing');
  const [adminMenu, setAdminMenu] = useState('Dashboard');
  const [toast, setToast] = useState(null);

  // Admin State
  const [transactions, setTransactions] = useState(initialTransactions);
  const [invoices, setInvoices] = useState(initialInvoices);
  const [revenueJt, setRevenueJt] = useState(485);
  const [activeOrdersCount, setActiveOrdersCount] = useState(142);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [newOrder, setNewOrder] = useState({
    produk: '',
    kategori: 'Kebutuhan Pokok',
    supplier: '',
    status: 'Dalam Pengiriman',
    biaya: ''
  });

  // Staff State
  const [purchaseOrders, setPurchaseOrders] = useState(initialPurchaseOrders);
  const [selectedPO, setSelectedPO] = useState(initialPurchaseOrders[0]);
  const [showPOModal, setShowPOModal] = useState(false);
  const [newPO, setNewPO] = useState({
    barang: '',
    supplier: '',
    jumlah: '',
    estimasi: '22 Des 2026'
  });

  const triggerToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3200);
  };

  // Filtered Admin Transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const matchSearch =
        item.produk.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.supplier.toLowerCase().includes(searchQuery.toLowerCase());
      const matchStatus = statusFilter === 'Semua' || item.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [transactions, searchQuery, statusFilter]);

  // Admin: Add New Order
  const handleAddOrder = (e) => {
    e.preventDefault();
    if (!newOrder.produk || !newOrder.supplier || !newOrder.biaya) return;
    const numericCost = Number(newOrder.biaya);
    const created = {
      id: `TX-2026-0${Math.floor(900 + Math.random() * 99)}`,
      produk: newOrder.produk,
      kategori: newOrder.kategori,
      supplier: newOrder.supplier,
      status: newOrder.status,
      biaya: numericCost,
      tanggal: '17 Des 2026'
    };
    setTransactions([created, ...transactions]);
    setRevenueJt((prev) => +(prev + numericCost / 1000000).toFixed(1));
    setActiveOrdersCount((prev) => prev + 1);
    setNewOrder({ produk: '', kategori: 'Kebutuhan Pokok', supplier: '', status: 'Dalam Pengiriman', biaya: '' });
    setShowOrderModal(false);
    triggerToast(`Pesanan baru "${created.produk}" berhasil ditambahkan!`);
  };

  // Admin: Approve Invoice
  const handleApproveInvoice = (invId) => {
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === invId ? { ...inv, approved: true } : inv))
    );
    triggerToast(`Tagihan ${invId} telah disetujui dan dijadwalkan untuk pembayaran.`);
  };

  // Staff: Add PO
  const handleAddPO = (e) => {
    e.preventDefault();
    if (!newPO.barang || !newPO.supplier || !newPO.jumlah) return;
    const createdPO = {
      po: `PO-2026-0${Math.floor(842 + Math.random() * 50)}`,
      barang: newPO.barang,
      supplier: newPO.supplier,
      jumlah: newPO.jumlah,
      estimasi: newPO.estimasi,
      step: 1,
      statusLabel: 'Pengajuan PO'
    };
    setPurchaseOrders([createdPO, ...purchaseOrders]);
    setSelectedPO(createdPO);
    setNewPO({ barang: '', supplier: '', jumlah: '', estimasi: '22 Des 2026' });
    setShowPOModal(false);
    triggerToast(`Pengajuan ${createdPO.po} berhasil dikirim ke sistem!`);
  };

  // Staff: Advance PO Step
  const handleAdvanceStep = (poCode) => {
    setPurchaseOrders((prev) =>
      prev.map((item) => {
        if (item.po !== poCode) return item;
        const nextStep = item.step < 5 ? item.step + 1 : 5;
        const nextLabel = PO_STEPS.find((s) => s.num === nextStep)?.title || item.statusLabel;
        const updated = {
          ...item,
          step: nextStep,
          statusLabel: nextStep === 5 ? 'Tiba di Gudang' : nextLabel,
          estimasi: nextStep === 5 ? 'Tiba di Gudang' : item.estimasi
        };
        setSelectedPO(updated);
        triggerToast(`Status ${poCode} diperbarui ke tahap: ${nextLabel}`);
        return updated;
      })
    );
  };

 // Staff: Generate Valid Real PDF File
  const handleDownloadPDF = (docName) => {
    const title = `DOKUMEN RESMI SMARTFLOW ERP & SUPPLY CHAIN`;
    const fileInfo = `Nama Dokumen : ${docName}`;
    const dateInfo = `Tanggal Cetak: 17 Desember 2026`;
    const statusInfo = `Status       : TERVERIFIKASI DIGITAL (LOLOS AUDIT)`;
    const footerInfo = `Dicetak otomatis melalui Sistem SmartFlow ERP.`;

    const stream = [
      'BT',
      '/F1 16 Tf 50 760 Td',
      `(${title}) Tj`,
      '/F1 11 Tf 0 -30 Td',
      `(${fileInfo}) Tj`,
      '0 -20 Td',
      `(${dateInfo}) Tj`,
      '0 -20 Td',
      `(${statusInfo}) Tj`,
      '0 -40 Td',
      `(${footerInfo}) Tj`,
      'ET'
    ].join('\n');

    const objects = [
      '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
      '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
      '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj',
      `4 0 obj << /Length ${stream.length} >> stream\n${stream}\nendstream endobj`,
      '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj'
    ];

    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    objects.forEach((obj) => {
      offsets.push(pdf.length);
      pdf += obj + '\n';
    });

    const xrefPos = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    for (let i = 1; i <= objects.length; i++) {
      pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
    }
    pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

    const blob = new Blob([pdf], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = docName;
    a.click();
    URL.revokeObjectURL(url);
    triggerToast(`Dokumen PDF asli ${docName} berhasil diunduh!`);
  };

  // Staff Dynamic KPI counts
  const staffStats = useMemo(() => {
    const total = 33 + purchaseOrders.length;
    const pending = purchaseOrders.filter((p) => p.step <= 2).length + 3;
    const shipping = purchaseOrders.filter((p) => p.step === 3 || p.step === 4).length + 12;
    const arrived = purchaseOrders.filter((p) => p.step === 5).length + 17;
    return { total, pending, shipping, arrived };
  }, [purchaseOrders]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* TOP ROLE SWITCHER BAR (DEMO NAVIGATION) */}
      <div className="sticky top-0 z-50 bg-[#091929] text-white border-b border-slate-700/80 px-4 py-2 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
              <Sparkles className="w-3.5 h-3.5" /> Mode Demo Interaktif
            </span>
            <span className="hidden md:inline text-slate-300">
              Pilih tampilan portal untuk simulasi presentasi:
            </span>
          </div>

          <div className="flex items-center bg-[#0F2942] p-1 rounded-lg border border-slate-700">
            <button
              onClick={() => setActiveView('landing')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                activeView === 'landing'
                  ? 'bg-[#10B981] text-white shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              1. Beranda (Landing)
            </button>
            <button
              onClick={() => setActiveView('admin')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                activeView === 'admin'
                  ? 'bg-[#10B981] text-white shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              2. Manajer (Admin)
            </button>
            <button
              onClick={() => setActiveView('staff')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                activeView === 'staff'
                  ? 'bg-[#10B981] text-white shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              3. Tim Pengadaan (Staff)
            </button>
          </div>
        </div>
      </div>

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-[#0F2942] text-white px-4 py-3 rounded-xl shadow-xl border border-emerald-500/40 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      {/* =====================================================================
          VIEW 1: LANDING PAGE ("BERANDA")
      ===================================================================== */}
      {activeView === 'landing' && (
        <div className="bg-white">
          {/* Navbar */}
          <header className="border-b border-slate-100 bg-white/95 backdrop-blur sticky top-11 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#0F2942] flex items-center justify-center text-white font-bold shadow-sm">
                  <Layers className="w-5 h-5 text-[#10B981]" />
                </div>
                <div>
                  <span className="text-lg font-extrabold text-[#0F2942] tracking-tight">SmartFlow</span>
                  <span className="block text-[10px] font-semibold text-slate-500 -mt-1">ERP & SUPPLY CHAIN</span>
                </div>
              </div>

              <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                <a href="#beranda" className="text-[#0F2942] font-semibold">Beranda</a>
                <a href="#fitur" className="hover:text-[#10B981] transition">Fitur</a>
                <a href="#alur" className="hover:text-[#10B981] transition">Solusi UMKM</a>
                <a href="#metrik" className="hover:text-[#10B981] transition">Harga</a>
              </nav>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setActiveView('staff')}
                  className="px-4 py-2 text-sm font-semibold text-[#0F2942] hover:bg-slate-100 rounded-lg transition"
                >
                  Masuk
                </button>
                <button
                  onClick={() => setActiveView('admin')}
                  className="px-4 py-2 text-sm font-semibold bg-[#10B981] hover:bg-emerald-600 text-white rounded-lg shadow-sm transition flex items-center gap-1.5"
                >
                  Lihat Demo <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </header>

          {/* Hero Section */}
          <section id="beranda" className="pt-12 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                  <Zap className="w-3.5 h-3.5 text-[#10B981]" /> Platform Manajemen Rantai Pasok & AI Terpadu
                </div>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F2942] leading-tight">
                  Kelola Stok &amp; Rantai Pasok Bisnis Secara <span className="text-[#10B981]">Cerdas</span>
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  Optimalkan operasional gudang, otomatisasi pengadaan barang ke supplier, dan prediksi lonjakan permintaan pasar menggunakan kecerdasan buatan (AI) dalam satu dashboard terintegrasi untuk UMKM hingga perusahaan menengah.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={() => setActiveView('admin')}
                    className="px-6 py-3.5 rounded-xl bg-[#0F2942] hover:bg-slate-800 text-white font-semibold text-sm shadow-lg shadow-slate-900/10 transition flex items-center gap-2"
                  >
                    Buka Dashboard Manajer <ChevronRight className="w-4 h-4 text-[#10B981]" />
                  </button>
                  <button
                    onClick={() => setActiveView('staff')}
                    className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-[#0F2942] border border-slate-300 font-semibold text-sm transition"
                  >
                    Portal Tim Pengadaan
                  </button>
                </div>
              </div>

              {/* Hero Dashboard Preview Card */}
              <div className="lg:col-span-6">
                <div className="bg-[#0F2942] p-3 rounded-2xl shadow-2xl border border-slate-700">
                  <div className="bg-slate-50 rounded-xl p-5 space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase">Live Preview Analitik</p>
                        <h3 className="text-base font-bold text-[#0F2942]">Ringkasan Performa Operasional</h3>
                      </div>
                      <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">
                        +22% Proyeksi AI
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-white p-3 rounded-lg border border-slate-200">
                        <p className="text-[11px] text-slate-500">Pendapatan</p>
                        <p className="text-base font-extrabold text-[#0F2942]">Rp 485 Jt</p>
                        <span className="text-[10px] text-emerald-600 font-semibold">↑ 18% bulan ini</span>
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-slate-200">
                        <p className="text-[11px] text-slate-500">Efisiensi Pasok</p>
                        <p className="text-base font-extrabold text-[#0F2942]">94.2%</p>
                        <span className="text-[10px] text-emerald-600 font-semibold">Optimal</span>
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-slate-200">
                        <p className="text-[11px] text-slate-500">Stok Kritis</p>
                        <p className="text-base font-extrabold text-amber-600">12 Item</p>
                        <span className="text-[10px] text-slate-500">Auto-alert aktif</span>
                      </div>
                    </div>

                    <div className="bg-white p-3.5 rounded-lg border border-slate-200">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-[#0F2942]">Prediksi Permintaan 6 Bulan Terakhir</span>
                        <span className="text-[11px] text-[#10B981] font-semibold">AI Forecasting</span>
                      </div>
                      <div className="h-36 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={initialSalesForecast}>
                            <defs>
                              <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10B981" stopOpacity={0.35} />
                                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                              </linearGradient>
                            </defs>
                            <XAxis dataKey="bulan" tick={{ fontSize: 10 }} />
                            <Tooltip />
                            <Area
                              type="monotone"
                              dataKey="prediksi"
                              stroke="#10B981"
                              strokeWidth={2.5}
                              fill="url(#heroGrad)"
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 6 Feature Cards */}
          <section id="fitur" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2942]">
                Enam Pilar Manajemen Modern dalam Satu Aplikasi
              </h2>
              <p className="text-slate-600 mt-2 text-sm sm:text-base">
                Dirancang untuk mendukung fungsi perencanaan, pengorganisasian, pengarahan, dan pengendalian operasional bisnis.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: Sparkles,
                  title: 'Prediksi Permintaan AI',
                  desc: 'Menganalisis pola penjualan historis untuk memproyeksikan kebutuhan stok bulan depan secara akurat.'
                },
                {
                  icon: Package,
                  title: 'Manajemen Inventori Real-time',
                  desc: 'Pantau keluar-masuk barang multi-gudang secara langsung dengan peringatan batas aman stok (safety stock).'
                },
                {
                  icon: Truck,
                  title: 'Integrasi Supplier Otomatis',
                  desc: 'Kelola pembuatan Purchase Order (PO), jadwal pengiriman vendor, dan inspeksi kualitas (QC) terpadu.'
                },
                {
                  icon: DollarSign,
                  title: 'Analisis Arus Kas',
                  desc: 'Kendalikan modal kerja yang tertanam di persediaan serta pantau margin keuntungan bersih setiap transaksi.'
                },
                {
                  icon: FileSpreadsheet,
                  title: 'Laporan Keuangan Instan',
                  desc: 'Rekapitulasi biaya pengadaan, faktur tervalidasi, dan laporan kinerja operasional siap unduh dalam format PDF.'
                },
                {
                  icon: ShieldCheck,
                  title: 'Keamanan Data Cloud',
                  desc: 'Pemisahan hak akses berbasis peran (Manajer vs Staf Pengadaan) dengan jejak audit digital yang transparan.'
                }
              ].map((feat, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#10B981] hover:shadow-lg transition group"
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-100 group-hover:bg-[#0F2942] flex items-center justify-center mb-4 transition">
                    <feat.icon className="w-6 h-6 text-[#0F2942] group-hover:text-[#10B981] transition" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0F2942] mb-2">{feat.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 5-Step Horizontal Workflow */}
          <section id="alur" className="py-14 px-4 sm:px-6 lg:px-8 bg-slate-50 border-y border-slate-200">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-2xl font-extrabold text-[#0F2942]">Alur Kerja Rantai Pasok Terintegrasi</h2>
                <p className="text-sm text-slate-600 mt-1">Lima tahapan sistematis dari pencatatan data hingga evaluasi manajerial</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                {[
                  { step: '01', title: 'Hubungkan Data', desc: 'Sinkronisasi katalog produk & vendor' },
                  { step: '02', title: 'Analisis AI', desc: 'Kalkulasi proyeksi kebutuhan stok' },
                  { step: '03', title: 'Manajemen Stok', desc: 'Penerbitan PO & kontrol safety stock' },
                  { step: '04', title: 'Distribusi Cepat', desc: 'Pelacakan pengiriman hingga QC' },
                  { step: '05', title: 'Laporan & Evaluasi', desc: 'Audit biaya & margin profitabilitas' }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200 relative">
                    <span className="inline-block px-2.5 py-1 rounded-md bg-[#0F2942] text-[#10B981] text-xs font-extrabold mb-3">
                      Tahap {item.step}
                    </span>
                    <h4 className="font-bold text-[#0F2942] text-base">{item.title}</h4>
                    <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Metrics Bar */}
          <section id="metrik" className="bg-[#0F2942] text-white py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
              <div>
                <p className="text-4xl font-extrabold text-[#10B981]">1.200+</p>
                <p className="text-sm text-slate-300 mt-1 font-medium">Bisnis &amp; UMKM Terintegrasi</p>
              </div>
              <div>
                <p className="text-4xl font-extrabold text-[#10B981]">98%</p>
                <p className="text-sm text-slate-300 mt-1 font-medium">Tingkat Akurasi Ketersediaan Stok</p>
              </div>
              <div>
                <p className="text-4xl font-extrabold text-[#10B981]">35%</p>
                <p className="text-sm text-slate-300 mt-1 font-medium">Efisiensi Biaya Operasional &amp; Logistik</p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* =====================================================================
          VIEW 2: DASHBOARD MANAJER OPERASIONAL (ADMIN)
      ===================================================================== */}
      {activeView === 'admin' && (
        <div className="flex min-h-[calc(100vh-44px)]">
          {/* Left Sidebar */}
          <aside className="hidden lg:flex flex-col w-64 bg-[#0F2942] text-white shrink-0">
            <div className="p-5 border-b border-slate-700/70 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#10B981] flex items-center justify-center font-bold text-[#0F2942]">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <p className="font-extrabold text-base leading-none">SmartFlow</p>
                <span className="text-[10px] text-emerald-400 font-semibold">ADMIN MANAJER</span>
              </div>
            </div>

            <nav className="flex-1 p-4 space-y-1.5">
              {[
                { name: 'Dashboard', icon: LayoutDashboard },
                { name: 'Manajemen Stok', icon: Package },
                { name: 'Pesanan & Supplier', icon: Truck },
                { name: 'Prediksi AI', icon: Sparkles },
                { name: 'Analisis Keuangan', icon: DollarSign },
                { name: 'Laporan', icon: FileText }
              ].map((menu) => (
                <button
                  key={menu.name}
                  onClick={() => {
                    setAdminMenu(menu.name);
                    triggerToast(`Menampilkan modul ${menu.name}`);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    adminMenu === menu.name
                      ? 'bg-[#10B981] text-white font-semibold shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <menu.icon className="w-4 h-4" />
                  {menu.name}
                </button>
              ))}
            </nav>

            <div className="p-4 m-4 rounded-xl bg-slate-800/90 border border-slate-700">
              <p className="text-xs font-bold text-[#10B981] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> SmartAI Advisor
              </p>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                Permintaan kategori <strong>Kebutuhan Pokok</strong> diprediksi naik +22% bulan depan.
              </p>
            </div>
          </aside>

          {/* Main Admin Area */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#0F2942]">
                  Selamat Datang, Manajer Operasional!
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Kamis, 17 Desember 2026 • Ringkasan Rantai Pasok, Inventori &amp; Proyeksi AI
                </p>
              </div>
              <button
                onClick={() => setShowOrderModal(true)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white font-semibold text-sm shadow-sm transition"
              >
                <Plus className="w-4 h-4" /> Buat Pesanan Baru
              </button>
            </div>

            {/* 5 KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">Total Pendapatan</span>
                  <span className="p-2 rounded-lg bg-emerald-50 text-[#10B981]">
                    <DollarSign className="w-4 h-4" />
                  </span>
                </div>
                <p className="text-2xl font-extrabold text-[#0F2942] mt-2">Rp {revenueJt} Jt</p>
                <span className="text-xs font-semibold text-emerald-600">+18.4% vs bulan lalu</span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">Pesanan Aktif</span>
                  <span className="p-2 rounded-lg bg-blue-50 text-blue-600">
                    <Truck className="w-4 h-4" />
                  </span>
                </div>
                <p className="text-2xl font-extrabold text-[#0F2942] mt-2">{activeOrdersCount}</p>
                <span className="text-xs font-semibold text-blue-600">14 dalam pengiriman</span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">Stok Menipis</span>
                  <span className="p-2 rounded-lg bg-amber-50 text-amber-600">
                    <AlertTriangle className="w-4 h-4" />
                  </span>
                </div>
                <p className="text-2xl font-extrabold text-amber-600 mt-2">12 Item</p>
                <span className="text-xs font-semibold text-amber-600">Di bawah safety stock</span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">Efisiensi Rantai Pasok</span>
                  <span className="p-2 rounded-lg bg-emerald-50 text-[#10B981]">
                    <TrendingUp className="w-4 h-4" />
                  </span>
                </div>
                <p className="text-2xl font-extrabold text-[#0F2942] mt-2">94%</p>
                <span className="text-xs font-semibold text-emerald-600">+2.4% melampaui target</span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">Margin Keuntungan</span>
                  <span className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                    <BarChart3 className="w-4 h-4" />
                  </span>
                </div>
                <p className="text-2xl font-extrabold text-[#0F2942] mt-2">28%</p>
                <span className="text-xs font-semibold text-indigo-600">Sehat &amp; terkendali</span>
              </div>
            </div>

            {/* Charts + Right Panel Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              {/* Left 8 Cols: Charts + Data Table */}
              <div className="xl:col-span-8 space-y-6">
                {/* Charts Row */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Multi-line / Area Chart */}
                  <div className="md:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-[#0F2942] text-sm sm:text-base">
                          Tren Penjualan &amp; Prediksi Permintaan AI
                        </h3>
                        <p className="text-xs text-slate-500">Aktual vs Proyeksi AI (dalam Juta Rupiah)</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                        +22% Proyeksi
                      </span>
                    </div>
                    <div className="h-60 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={initialSalesForecast}>
                          <defs>
                            <linearGradient id="colorAktual" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#0F2942" stopOpacity={0.2} />
                              <stop offset="95%" stopColor="#0F2942" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorPrediksi" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10B981" stopOpacity={0.25} />
                              <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                          <XAxis dataKey="bulan" tick={{ fontSize: 11 }} />
                          <YAxis tick={{ fontSize: 11 }} />
                          <Tooltip />
                          <Legend wrapperStyle={{ fontSize: '12px' }} />
                          <Area
                            type="monotone"
                            name="Penjualan Aktual"
                            dataKey="aktual"
                            stroke="#0F2942"
                            strokeWidth={2.5}
                            fill="url(#colorAktual)"
                          />
                          <Area
                            type="monotone"
                            name="Prediksi AI"
                            dataKey="prediksi"
                            stroke="#10B981"
                            strokeDasharray="5 5"
                            strokeWidth={2.5}
                            fill="url(#colorPrediksi)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Donut Chart */}
                  <div className="md:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-[#0F2942] text-sm sm:text-base">
                      Distribusi Kategori Produk
                    </h3>
                    <p className="text-xs text-slate-500 mb-2">Total 14.280 Unit di Gudang</p>
                    <div className="h-60 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={categoryDistribution}
                            cx="50%"
                            cy="45%"
                            innerRadius={48}
                            outerRadius={72}
                            paddingAngle={4}
                            dataKey="value"
                          >
                            {categoryDistribution.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(val) => `${val}%`} />
                          <Legend wrapperStyle={{ fontSize: '11px' }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                {/* Interactive Data Table */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-bold text-[#0F2942] text-base">
                        Daftar Transaksi &amp; Pengadaan Terbaru
                      </h3>
                      <p className="text-xs text-slate-500">
                        Menampilkan {filteredTransactions.length} dari {transactions.length} transaksi operasional
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <div className="relative">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Cari kode / produk..."
                          className="pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-[#10B981]"
                        />
                      </div>

                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white text-slate-700 focus:outline-none focus:border-[#10B981]"
                      >
                        <option value="Semua">Semua Status</option>
                        <option value="Selesai">Selesai</option>
                        <option value="Dalam Pengiriman">Dalam Pengiriman</option>
                        <option value="Perlu Restock">Perlu Restock</option>
                      </select>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500 bg-slate-50">
                          <th className="py-3 px-3">Kode</th>
                          <th className="py-3 px-3">Nama Produk</th>
                          <th className="py-3 px-3">Supplier</th>
                          <th className="py-3 px-3">Status</th>
                          <th className="py-3 px-3 text-right">Total Biaya</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                        {filteredTransactions.map((tx) => (
                          <tr key={tx.id} className="hover:bg-slate-50/80 transition">
                            <td className="py-3 px-3 font-bold text-[#0F2942] whitespace-nowrap">{tx.id}</td>
                            <td className="py-3 px-3">
                              <p className="font-semibold text-slate-800">{tx.produk}</p>
                              <span className="text-[11px] text-slate-400">{tx.kategori}</span>
                            </td>
                            <td className="py-3 px-3 text-slate-600">{tx.supplier}</td>
                            <td className="py-3 px-3 whitespace-nowrap">
                              <span
                                className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                                  tx.status === 'Selesai'
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : tx.status === 'Dalam Pengiriman'
                                    ? 'bg-blue-100 text-blue-700'
                                    : 'bg-amber-100 text-amber-700'
                                }`}
                              >
                                {tx.status}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-right font-bold text-[#0F2942] whitespace-nowrap">
                              {formatRupiah(tx.biaya)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Right 4 Cols: AI Alerts & Pending Invoices */}
              <div className="xl:col-span-4 space-y-6">
                {/* Notifikasi AI & Peringatan Stok */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3.5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-[#0F2942] text-base flex items-center gap-2">
                      <Bell className="w-4 h-4 text-[#10B981]" /> Notifikasi AI &amp; Peringatan Stok
                    </h3>
                    <span className="px-2 py-0.5 text-[11px] font-bold bg-red-100 text-red-600 rounded-full">
                      3 Baru
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                    <p className="text-xs font-bold text-emerald-800">
                      Lonjakan Permintaan Kopi Arabika (+35%)
                    </p>
                    <p className="text-xs text-emerald-700 mt-1">
                      Model AI merekomendasikan penambahan stok 150 kg sebelum pekan depan.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200">
                    <p className="text-xs font-bold text-amber-800">
                      Peringatan Safety Stock: Beras Sentra Ramos
                    </p>
                    <p className="text-xs text-amber-700 mt-1">
                      Sisa stok gudang utama tinggal 120 kg (di bawah batas minimum 250 kg).
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200">
                    <p className="text-xs font-bold text-blue-800">
                      Optimasi Rute Pengiriman Supplier
                    </p>
                    <p className="text-xs text-blue-700 mt-1">
                      Penggabungan jadwal kirim dari PT Sumatra Agroniaga menghemat biaya Rp 1,4 Jt.
                    </p>
                  </div>
                </div>

                {/* Tagihan Menunggu Persetujuan */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3.5">
                  <h3 className="font-bold text-[#0F2942] text-base">
                    Tagihan Menunggu Persetujuan
                  </h3>
                  <p className="text-xs text-slate-500 -mt-2">
                    Validasi pembayaran faktur supplier secara langsung
                  </p>

                  <div className="space-y-3">
                    {invoices.map((inv) => (
                      <div
                        key={inv.id}
                        className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3"
                      >
                        <div>
                          <p className="text-xs font-extrabold text-[#0F2942]">{inv.id}</p>
                          <p className="text-xs text-slate-600">{inv.supplier}</p>
                          <p className="text-sm font-bold text-[#10B981] mt-0.5">
                            {formatRupiah(inv.nominal)}
                          </p>
                        </div>

                        {inv.approved ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-700 text-xs font-bold">
                            <Check className="w-3.5 h-3.5" /> Disetujui
                          </span>
                        ) : (
                          <button
                            onClick={() => handleApproveInvoice(inv.id)}
                            className="px-3.5 py-2 rounded-lg bg-[#0F2942] hover:bg-slate-800 text-white text-xs font-semibold transition shrink-0"
                          >
                            Setujui
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      )}

      {/* =====================================================================
          VIEW 3: PORTAL TIM PENGADAAN (STAFF)
      ===================================================================== */}
      {activeView === 'staff' && (
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Header Banner */}
          <div className="bg-[#0F2942] text-white p-6 rounded-2xl shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
                Portal Operasional &amp; Gudang
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold mt-1">
                Selamat Datang, Tim Pengadaan!
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Ajukan Purchase Order (PO), pantau status pengiriman supplier, dan unduh dokumen faktur resmi.
              </p>
            </div>
            <button
              onClick={() => setShowPOModal(true)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white font-semibold text-sm shadow transition shrink-0"
            >
              <Plus className="w-4 h-4" /> Tambah Pengajuan
            </button>
          </div>

          {/* 4 Staff KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <p className="text-xs font-semibold text-slate-500">Total Permintaan</p>
              <p className="text-2xl font-extrabold text-[#0F2942] mt-1">{staffStats.total}</p>
              <span className="text-xs text-emerald-600 font-semibold">+12% bulan ini</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <p className="text-xs font-semibold text-slate-500">Menunggu Persetujuan</p>
              <p className="text-2xl font-extrabold text-amber-600 mt-1">{staffStats.pending}</p>
              <span className="text-xs text-slate-500">Review Manajer</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <p className="text-xs font-semibold text-slate-500">Dalam Pengiriman</p>
              <p className="text-2xl font-extrabold text-blue-600 mt-1">{staffStats.shipping}</p>
              <span className="text-xs text-slate-500">Transit logistik</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <p className="text-xs font-semibold text-slate-500">Tiba di Gudang</p>
              <p className="text-2xl font-extrabold text-[#10B981] mt-1">{staffStats.arrived}</p>
              <span className="text-xs text-emerald-600 font-semibold">Lolos Quality Control</span>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Left 8 Cols: PO Table + 5-Step Progress Tracker */}
            <div className="xl:col-span-8 space-y-6">
              {/* Interactive PO Table */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="font-bold text-[#0F2942] text-base">
                      Daftar Pengajuan &amp; Status Pengadaan
                    </h2>
                    <p className="text-xs text-slate-500">
                      Klik baris PO di bawah untuk melihat dan memperbarui tahapan progres pengadaan
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
                        <th className="py-3 px-3">Kode PO</th>
                        <th className="py-3 px-3">Nama Barang</th>
                        <th className="py-3 px-3">Jumlah</th>
                        <th className="py-3 px-3">Estimasi Tiba</th>
                        <th className="py-3 px-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {purchaseOrders.map((item) => {
                        const isSelected = selectedPO?.po === item.po;
                        return (
                          <tr
                            key={item.po}
                            onClick={() => setSelectedPO(item)}
                            className={`cursor-pointer transition ${
                              isSelected ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                            }`}
                          >
                            <td className="py-3 px-3 font-bold text-[#0F2942] whitespace-nowrap">
                              {item.po}
                            </td>
                            <td className="py-3 px-3">
                              <p className="font-semibold text-slate-800">{item.barang}</p>
                              <span className="text-[11px] text-slate-400">{item.supplier}</span>
                            </td>
                            <td className="py-3 px-3 text-slate-600 whitespace-nowrap">{item.jumlah}</td>
                            <td className="py-3 px-3 text-slate-600 whitespace-nowrap">{item.estimasi}</td>
                            <td className="py-3 px-3 whitespace-nowrap">
                              <span
                                className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                                  item.step === 5
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : item.step === 4
                                    ? 'bg-blue-100 text-blue-700'
                                    : item.step === 3
                                    ? 'bg-purple-100 text-purple-700'
                                    : 'bg-amber-100 text-amber-700'
                                }`}
                              >
                                {item.statusLabel}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 5-Step Visual Progress Tracker */}
              {selectedPO && (
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <div>
                      <span className="text-xs font-bold text-[#10B981] uppercase">
                        Pelacakan Real-Time
                      </span>
                      <h3 className="text-base sm:text-lg font-extrabold text-[#0F2942]">
                        Progres Pengadaan: {selectedPO.po} — {selectedPO.barang}
                      </h3>
                    </div>

                    {selectedPO.step < 5 ? (
                      <button
                        onClick={() => handleAdvanceStep(selectedPO.po)}
                        className="px-4 py-2 rounded-xl bg-[#0F2942] hover:bg-slate-800 text-white text-xs font-semibold transition flex items-center gap-1.5 self-start"
                      >
                        Lanjutkan ke Tahap {selectedPO.step + 1} <ChevronRight className="w-4 h-4 text-[#10B981]" />
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-700 text-xs font-bold self-start">
                        <CheckCircle2 className="w-4 h-4" /> Pengadaan Selesai &amp; Lolos QC
                      </span>
                    )}
                  </div>

                  {/* Horizontal 5 Steps */}
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 pt-2">
                    {PO_STEPS.map((st) => {
                      const completed = selectedPO.step >= st.num;
                      const current = selectedPO.step === st.num;
                      return (
                        <div
                          key={st.num}
                          className={`p-3.5 rounded-xl border transition ${
                            completed
                              ? 'bg-emerald-50/60 border-[#10B981]'
                              : 'bg-slate-50 border-slate-200 opacity-65'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span
                              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                                completed
                                  ? 'bg-[#10B981] text-white'
                                  : 'bg-slate-200 text-slate-600'
                              }`}
                            >
                              {completed ? <Check className="w-4 h-4" /> : st.num}
                            </span>
                            {current && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#0F2942] text-white">
                                Saat Ini
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-bold text-[#0F2942]">{st.title}</p>
                          <p className="text-[11px] text-slate-500 mt-0.5">{st.desc}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Right 4 Cols: Notifications & Invoice PDF Downloads */}
            <div className="xl:col-span-4 space-y-6">
              {/* Notifikasi Terbaru */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <h3 className="font-bold text-[#0F2942] text-base flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[#10B981]" /> Notifikasi Terbaru
                </h3>

                <div className="space-y-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex justify-between font-bold text-[#0F2942]">
                      <span>PO-2026-0841 Dikirim</span>
                      <span className="text-[#10B981]">10 mnt lalu</span>
                    </div>
                    <p className="text-slate-600 mt-1">
                      PT Indo Mandiri Tech telah menyerahkan 25 unit laptop ke kurir logistik.
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex justify-between font-bold text-[#0F2942]">
                      <span>Menunggu Otorisasi</span>
                      <span className="text-amber-600">1 jam lalu</span>
                    </div>
                    <p className="text-slate-600 mt-1">
                      PO-2026-0840 (Kursi Ergonomis) sedang ditinjau Manajer Operasional.
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex justify-between font-bold text-[#0F2942]">
                      <span>Inspeksi QC Selesai</span>
                      <span className="text-slate-400">3 jam lalu</span>
                    </div>
                    <p className="text-slate-600 mt-1">
                      12 unit Proyektor 4K (PO-2026-0839) lolos uji kelayakan gudang.
                    </p>
                  </div>
                </div>
              </div>

              {/* Dokumen Faktur & Invoice PDF */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <h3 className="font-bold text-[#0F2942] text-base">
                  Dokumen Faktur &amp; Invoice PDF
                </h3>
                <p className="text-xs text-slate-500 -mt-2">
                  Unduh bukti transaksi, surat jalan, dan berita acara QC
                </p>

                <div className="space-y-2.5">
                  {[
                    { file: 'INV-2026-0841_ThinkPad.pdf', meta: '18 Des 2026 • Rp 215 Jt' },
                    { file: 'PO-2026-0840_KursiErgo.pdf', meta: '17 Des 2026 • Rp 62,5 Jt' },
                    { file: 'BAST-QC-0839_Proyektor.pdf', meta: '16 Des 2026 • Lolos QC' }
                  ].map((doc, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#0F2942] truncate">{doc.file}</p>
                        <p className="text-[11px] text-slate-500">{doc.meta}</p>
                      </div>
                      <button
                        onClick={() => handleDownloadPDF(doc.file)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#10B981] hover:bg-emerald-600 text-white text-xs font-semibold transition shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" /> Unduh
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: BUAT PESANAN BARU (ADMIN)
      ===================================================================== */}
      {showOrderModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-lg font-extrabold text-[#0F2942]">Buat Pesanan Pengadaan Baru</h3>
              <button onClick={() => setShowOrderModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddOrder} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nama Produk / Material</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Gula Pasir Kristal 500kg"
                  value={newOrder.produk}
                  onChange={(e) => setNewOrder({ ...newOrder, produk: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-[#10B981]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Kategori</label>
                  <select
                    value={newOrder.kategori}
                    onChange={(e) => setNewOrder({ ...newOrder, kategori: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl bg-white"
                  >
                    <option value="Kebutuhan Pokok">Kebutuhan Pokok</option>
                    <option value="Elektronik">Elektronik</option>
                    <option value="Alat Rumah Tangga">Alat Rumah Tangga</option>
                    <option value="Farmasi & Kesehatan">Farmasi &amp; Kesehatan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Status Awal</label>
                  <select
                    value={newOrder.status}
                    onChange={(e) => setNewOrder({ ...newOrder, status: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl bg-white"
                  >
                    <option value="Dalam Pengiriman">Dalam Pengiriman</option>
                    <option value="Selesai">Selesai</option>
                    <option value="Perlu Restock">Perlu Restock</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nama Supplier</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: PT Gula Nusantara"
                  value={newOrder.supplier}
                  onChange={(e) => setNewOrder({ ...newOrder, supplier: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-[#10B981]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Total Biaya (Rp)</label>
                <input
                  type="number"
                  required
                  min="100000"
                  placeholder="Contoh: 15000000"
                  value={newOrder.biaya}
                  onChange={(e) => setNewOrder({ ...newOrder, biaya: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-[#10B981]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowOrderModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-slate-600 font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white font-semibold"
                >
                  Simpan Pesanan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: TAMBAH PENGAJUAN PO (STAFF)
      ===================================================================== */}
      {showPOModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-lg font-extrabold text-[#0F2942]">Form Pengajuan Purchase Order (PO)</h3>
              <button onClick={() => setShowPOModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddPO} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nama Barang yang Diajukan</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Printer LaserJet Kantor"
                  value={newPO.barang}
                  onChange={(e) => setNewPO({ ...newPO, barang: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-[#10B981]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Supplier Tujuan</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: PT Mitra Digital"
                  value={newPO.supplier}
                  onChange={(e) => setNewPO({ ...newPO, supplier: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-[#10B981]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Jumlah &amp; Satuan</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: 10 Unit"
                    value={newPO.jumlah}
                    onChange={(e) => setNewPO({ ...newPO, jumlah: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-[#10B981]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Estimasi Tiba</label>
                  <input
                    type="text"
                    required
                    value={newPO.estimasi}
                    onChange={(e) => setNewPO({ ...newPO, estimasi: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-[#10B981]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPOModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-slate-600 font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#0F2942] hover:bg-slate-800 text-white font-semibold"
                >
                  Kirim Pengajuan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
