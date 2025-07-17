"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useCart } from "./CartContext";

const imageCount = 8;

async function getRestaurants() {
  const res = await fetch(
    'https://script.google.com/macros/s/AKfycbw2zki4a25rABlkctVV4s5davYM3YHIc73R1Gw0G4NFhfTEtbkB1yjUzwd6LgjdX28a/exec',
    { cache: 'no-store' }
  );
  return res.json();
}

export default function HomePage() {
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);
  const { cart } = useCart();

  useEffect(() => {
    getRestaurants().then(setRestaurants);
  }, []);

  useEffect(() => {
    const q = search.trim().toLowerCase();
    if (!q) {
      setFiltered(restaurants);
      return;
    }
    setFiltered(
      restaurants.filter((r) => {
        if (r.Name.toLowerCase().includes(q)) return true;
        const menu = JSON.parse(r.Menu);
        return menu.some((item) => item.name.toLowerCase().includes(q));
      })
    );
  }, [search, restaurants]);

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col items-center mb-8">
        <div className="relative w-fit">
          <h1
            className="text-5xl font-extrabold tracking-widest text-white mb-2 select-none font-pacifico relative z-10"
            style={{ fontFamily: 'var(--font-pacifico), cursive' }}
          >
            CRAVE
            <span className="block h-1 w-16 bg-red-500 rounded-full mt-2 mx-auto"></span>
          </h1>
          {/* Animated moving light effect */}
          <span className="absolute inset-0 z-0 pointer-events-none animate-light-move rounded-2xl" style={{
            background: 'linear-gradient(120deg, rgba(239,68,68,0.15) 20%, rgba(255,255,255,0.08) 50%, rgba(239,68,68,0.15) 80%)',
            filter: 'blur(8px)',
          }}></span>
        </div>
        <div className="flex justify-end items-center w-full max-w-4xl mt-2">
          <Link href="/cart" className="relative group">
            <span className="text-2xl">🛒</span>
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2 py-0.5 group-hover:scale-110 transition-transform">
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
          </Link>
        </div>
      </div>
      <div className="mb-8 flex justify-center">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search for restaurants or dishes..."
          className="w-full max-w-xl px-4 py-2 rounded-lg border border-zinc-700 bg-zinc-900 text-white focus:outline-none focus:border-red-500 placeholder-zinc-400"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filtered.map((r, idx) => (
          <Link key={r.ID} href={`/restaurant/${r.ID}`} className="block">
            <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-lg hover:shadow-2xl transition-shadow border border-zinc-200 dark:border-red-500 overflow-hidden flex flex-col h-full">
              <img
                src={`/food${(idx % imageCount) + 1}.jpg`}
                alt={r.Name}
                className="w-full h-40 object-cover"
              />
              <div className="p-4 flex-1 flex flex-col">
                <h2 className="text-xl font-semibold mb-1 truncate text-white">{r.Name}</h2>
                <p className="text-zinc-400 text-sm mb-2">Category: {r.Category}</p>
                <p className="text-yellow-500 font-medium mb-2">★ {r.Rating}</p>
                <h4 className="font-semibold mb-1 text-white">Menu:</h4>
                <ul className="text-sm text-zinc-300 mb-2 space-y-1">
                  {JSON.parse(r.Menu).map((item, i) => (
                    <li key={i}>
                      {item.name} - ₹{item.price}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto text-red-500 font-medium hover:underline">View Details →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="text-center text-zinc-400 mt-12 text-lg">No results found.</div>
      )}
      <style jsx global>{`
        @keyframes light-move {
          0% { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
        .animate-light-move {
          animation: light-move 3s linear infinite;
          background-size: 200% 200%;
        }
      `}</style>
    </main>
  );
}
