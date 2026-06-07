"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const slides = [
  {
    title: "FLASH SALE 🔥",
    desc: "Diskon Burger Premium 30%",
    color: "from-red-600 to-red-500",
    img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d",
  },
  {
    title: "PROMO BAKSO 🍢",
    desc: "Bakso Bakar cuma Rp10.000",
    color: "from-orange-500 to-amber-500",
    img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
  },
  {
    title: "PATTY DEAL 🍔",
    desc: "Frozen patty hemat 30%",
    color: "from-green-600 to-emerald-500",
    img: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  const dragEnd = (_: any, info: any) => {
    if (info.offset.x < -80) {
      setIndex((prev) => (prev + 1) % slides.length);
    } else if (info.offset.x > 80) {
      setIndex((prev) => (prev - 1 + slides.length) % slides.length);
    }
  };

  return (
    <section className="px-10 py-12">

      <div className="overflow-hidden rounded-3xl">

        <motion.div
          className="flex"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={dragEnd}
          animate={{ x: `-${index * 100}%` }}
          transition={{ type: "spring", stiffness: 80, damping: 20 }}
        >

          {slides.map((s, i) => (
            <div
              key={i}
              className={`min-w-full p-10 flex items-center justify-between bg-gradient-to-r ${s.color}`}
            >
              <div>
                <h1 className="text-5xl font-bold mb-3">{s.title}</h1>
                <p className="text-lg">{s.desc}</p>
              </div>

              <img
                src={s.img}
                className="h-64 object-contain pointer-events-none"
              />
            </div>
          ))}

        </motion.div>
      </div>

      {/* DOT */}
      <div className="flex justify-center gap-2 mt-5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full ${
              i === index ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>

    </section>
  );
}