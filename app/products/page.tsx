"use client";

import { useState, useEffect } from "react";
export default function ProductsPage() {

  // PRODUCTS (DATA AWAL)
  const [products, setProducts] = useState<any[]>([]);
  useEffect(() => {
    const defaultProducts = [
      {
        id: 1,
        name: "Burger",
        price: 20000,
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086",
      },
      {
        id: 2,
        name: "Bakso Bakar",
        price: 10000,
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
      },
      {
        id: 3,
        name: "Daging Patty Mentah (5 pcs)",
        price: 30000,
        image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f",
      },
    ];
  
    const storedProducts = JSON.parse(
      localStorage.getItem("products") || "[]"
    );
  
    setProducts([
      ...defaultProducts,
      ...storedProducts,
    ]);
  }, []);
  // ADD TO CART (LOCALSTORAGE)
const addToCart = (product: any) => {
  const existingCart = JSON.parse(
    localStorage.getItem("cart") || "[]"
  );

  const updatedCart = [...existingCart, product];

  localStorage.setItem(
    "cart",
    JSON.stringify(updatedCart)
  );

  alert(`${product.name} ditambahkan ke keranjang`);
};

  return (
    <main className="min-h-screen bg-slate-950 text-white">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-6 border-b border-slate-800">
        <h1 className="text-3xl font-bold">MuMeat Store</h1>

        <div className="space-x-6">
  <a href="/">Beranda</a>
  <a href="/products">Produk</a>
  <a href="/cart">Cart</a>
  <a href="/admin">Admin</a>
</div>
      </nav>

      <div className="p-10">

        <h1 className="text-5xl font-bold mb-10">
          Produk Kami
        </h1>

        {/* PRODUCT GRID */}
        <div className="grid md:grid-cols-3 gap-8">

          {products.map((product) => (
            <div
              key={product.id}
              className="bg-slate-900 rounded-3xl overflow-hidden shadow-lg"
            >

              <img
                src={product.image}
                alt={product.name}
                className="w-full h-64 object-cover"
              />

              <div className="p-5">

                <h2 className="text-2xl font-bold">
                  {product.name}
                </h2>

                <p className="text-violet-400 mt-2">
                Rp {Number(product.price || 0).toLocaleString("id-ID")}
                </p>

                <button
                  onClick={() => addToCart(product)}
                  className="mt-4 w-full bg-violet-600 py-3 rounded-xl hover:bg-violet-700"
                >
                  Tambah ke Keranjang
                </button>

              </div>
            </div>
          ))}

        </div>

      </div>
    </main>
  );
}