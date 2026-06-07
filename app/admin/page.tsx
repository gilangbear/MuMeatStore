"use client";

import { useState, useEffect } from "react";

export default function AdminPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<number[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  // LOAD DATA DARI LOCALSTORAGE
  useEffect(() => {
    const storedProducts = JSON.parse(
      localStorage.getItem("products") || "[]"
    );

    setProducts(storedProducts);
  }, []);

  // TAMBAH PRODUK
  const addProduct = () => {
    const toggleSelect = (id: number) => {
      if (selectedProducts.includes(id)) {
        setSelectedProducts(
          selectedProducts.filter((item) => item !== id)
        );
      } else {
        setSelectedProducts([
          ...selectedProducts,
          id,
        ]);
      }
    };
    if (!name || !price || !image) return;

    const updatedProducts = [
      ...products,
      {
        id: Date.now(),
        name,
        price: Number(price),
        image,
      },
    ];

    setProducts(updatedProducts);

    localStorage.setItem(
      "products",
      JSON.stringify(updatedProducts)
    );

    setName("");
    setPrice("");
    setImage("");
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-4xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <div className="bg-slate-900 p-6 rounded-2xl mb-10">

        <h2 className="text-2xl font-bold mb-4">
          Tambah Produk
        </h2>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama Produk"
          className="w-full p-2 mb-3 text-black rounded"
        />

        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Harga"
          className="w-full p-2 mb-3 text-black rounded"
        />

        <input
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="URL Gambar"
          className="w-full p-2 mb-3 text-black rounded"
        />

        <button
          onClick={addProduct}
          className="bg-green-600 px-4 py-2 rounded"
        >
          Tambah Produk
        </button>
        <button
  onClick={() => {
    localStorage.removeItem("products");
    alert("Data produk dihapus");
  }}
  className="bg-red-600 px-4 py-2 rounded ml-2"
>
  Hapus Produk
</button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-slate-800 rounded-2xl overflow-hidden"
          >
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-48 object-cover"
            />

            <div className="p-4">
              <h2 className="text-xl font-bold">
                {p.name}
              </h2>

              <p className="text-violet-400">
                Rp {p.price}
              </p>
            </div>
          </div>
        ))}
      </div>

    </main>
  );
}