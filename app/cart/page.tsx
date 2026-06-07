"use client";

import { useEffect, useState } from "react";

export default function CartPage() {
  const [cart, setCart] = useState<any[]>([]);

  // AMBIL CART
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(stored);
  }, []);

  // SIMPAN CART
  const saveCart = (newCart: any[]) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  // TAMBAH QTY
  const increaseQty = (id: number) => {
    const updated = cart.map((item) =>
      item.id === id
        ? { ...item, qty: (item.qty || 1) + 1 }
        : item
    );

    saveCart(updated);
  };

  // KURANG QTY
  const decreaseQty = (id: number) => {
    const updated = cart
      .map((item) =>
        item.id === id
          ? { ...item, qty: (item.qty || 1) - 1 }
          : item
      )
      .filter((item) => item.qty > 0);

    saveCart(updated);
  };

  // HAPUS ITEM
  const removeItem = (id: number) => {
    const updated = cart.filter((item) => item.id !== id);
    saveCart(updated);
  };

  // TOTAL
  const total = cart.reduce((sum, item) => {
    return sum + item.price * (item.qty || 1);
  }, 0);

  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-4xl font-bold mb-8">
        🧺 Keranjang Belanja
      </h1>

      {cart.length === 0 ? (
        <p>Keranjang masih kosong</p>
      ) : (
        <>
          <div className="space-y-4">

            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-slate-900 p-4 rounded-xl flex justify-between items-center"
              >

                <div>
                  <h2 className="text-xl font-bold">
                    {item.name}
                  </h2>

                  <p className="text-violet-400">
                    Rp {item.price.toLocaleString()}
                  </p>

                  <p className="text-gray-400">
                    Qty: {item.qty || 1}
                  </p>
                </div>

                <div className="flex gap-2">

                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="px-3 py-1 bg-red-600 rounded"
                  >
                    -
                  </button>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className="px-3 py-1 bg-green-600 rounded"
                  >
                    +
                  </button>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="px-3 py-1 bg-gray-700 rounded"
                  >
                    Hapus
                  </button>

                </div>

              </div>
            ))}

          </div>

          <div className="mt-8 text-2xl font-bold">
            Total: Total: Rp {total.toLocaleString()}
          </div>
        </>
      )}

    </main>
  );
}