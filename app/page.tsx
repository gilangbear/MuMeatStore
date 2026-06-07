import Link from "next/link";
import HeroSlider from "./HeroSlider";

export default function Home() {
  return (
    <main
      className="
        min-h-screen
        text-white
        bg-gradient-to-br
        from-[#0F3D2E]
        via-[#1C2B22]
        to-[#5C3D2E]
      "
    >
      {/* BACKGROUND GLOW */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-green-400/15 blur-[180px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-amber-500/15 blur-[180px] rounded-full" />
        <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-white/10 blur-[150px] rounded-full -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-6 bg-black/30 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
        <h1 className="text-3xl font-bold">MuMeat Store</h1>

        <div className="flex items-center gap-6">
          <input
            type="text"
            placeholder="Cari produk MuMeat..."
            className="px-4 py-2 rounded-lg bg-slate-800 text-white w-72"
          />

          <Link href="/">Beranda</Link>
          <Link href="/products">Produk</Link>
          <Link href="/cart">Keranjang</Link>
          <Link href="/login">Login</Link>
        </div>
      </nav>

      {/* HERO SLIDER (SHOPEE STYLE) */}
      <HeroSlider />

      {/* PRODUK UNGGULAN */}
      <section className="px-10 py-20">
        <h2 className="text-4xl font-bold text-center mb-12">
          Produk Unggulan
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-slate-900 rounded-3xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1606755962773-d324e0a13086"
              className="w-full h-56 object-cover"
              alt="Burger"
            />
            <div className="p-5">
              <h3 className="text-2xl font-bold">Burger</h3>
              <p className="text-red-400 mt-2">Rp 20.000</p>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden hover:scale-105 transition">
            <img
              src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d"
              className="w-full h-56 object-cover"
              alt="Bakso Bakar"
            />
            <div className="p-5">
              <h3 className="text-2xl font-bold">Bakso Bakar</h3>
              <p className="text-red-400 mt-2">Rp 10.000 / tusuk</p>
            </div>
          </div>

          <div className="bg-slate-900 rounded-3xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f"
              className="w-full h-56 object-cover"
              alt="Patty"
            />
            <div className="p-5">
              <h3 className="text-2xl font-bold">Daging Patty (5 pcs)</h3>
              <p className="text-red-400 mt-2">Rp 30.000</p>
            </div>
          </div>

        </div>
      </section>

      {/* KEUNGGULAN */}
      <section className="px-10 py-20 bg-black/20 backdrop-blur-md">
        <h2 className="text-4xl font-bold text-center mb-12">
          Kenapa Pilih MuMeat?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 text-center">

          <div>
            <div className="text-5xl mb-4">🥩</div>
            <h3 className="text-2xl font-bold">Daging Berkualitas</h3>
            <p className="text-gray-400 mt-3">
              Produk dipilih dari bahan terbaik.
            </p>
          </div>

          <div>
            <div className="text-5xl mb-4">🚚</div>
            <h3 className="text-2xl font-bold">Pengiriman Cepat</h3>
            <p className="text-gray-400 mt-3">
              Pesanan diproses dengan cepat.
            </p>
          </div>

          <div>
            <div className="text-5xl mb-4">💰</div>
            <h3 className="text-2xl font-bold">Harga Terjangkau</h3>
            <p className="text-gray-400 mt-3">
              Cocok untuk konsumsi maupun usaha.
            </p>
          </div>

        </div>
      </section>

      {/* TESTIMONI */}
      <section className="px-10 py-20">
        <h2 className="text-4xl font-bold text-center mb-12">
          Testimoni Pelanggan
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-slate-900 p-6 rounded-2xl">
            <p className="text-yellow-400">⭐⭐⭐⭐⭐</p>
            <p className="mt-4 text-gray-300">
              Patty-nya enak dan cocok untuk jualan burger.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl">
            <p className="text-yellow-400">⭐⭐⭐⭐⭐</p>
            <p className="mt-4 text-gray-300">
              Bakso bakarnya jadi favorit keluarga.
            </p>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 text-center text-gray-300 bg-black/20 backdrop-blur-md">
        <h3 className="text-2xl font-bold text-white mb-2">
          MuMeat Store
        </h3>
        <p>Frozen Food & Premium Meat Supplier</p>
      </footer>

    </main>
  );
}