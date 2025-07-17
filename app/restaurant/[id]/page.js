"use client";
import Link from "next/link";
import { useCart } from "../../CartContext";
import { useState, useEffect } from "react";

async function getRestaurant(id) {
    const res = await fetch(
        'https://script.google.com/macros/s/AKfycbw2zki4a25rABlkctVV4s5davYM3YHIc73R1Gw0G4NFhfTEtbkB1yjUzwd6LgjdX28a/exec',
        { cache: 'no-store' }
    );
    const data = await res.json();
    console.log('Looking for ID:', id, 'in', data.map(r => r.ID));
    return data.find((r) => String(r.ID).trim() === String(id).trim());
}

export default function RestaurantPage({ params }) {
    const { cart, addToCart, removeFromCart } = useCart();
    const [restaurant, setRestaurant] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getRestaurant(params.id).then((r) => {
            setRestaurant(r);
            setLoading(false);
        });
    }, [params.id]);

    if (loading) return <div className="text-center text-white mt-12">Loading...</div>;
    if (!restaurant) return <div className="text-center text-white mt-12">Restaurant not found</div>;
    const menu = JSON.parse(restaurant.Menu);

    // Helper to get quantity in cart for a menu item
    const getQty = (item) => {
        const found = cart.find(
            (c) => c.name === item.name && c.restaurantId === restaurant.ID
        );
        return found ? found.quantity : 0;
    };

    return (
        <main className="max-w-2xl mx-auto px-4 py-8">
            <Link href="/" className="text-red-500 hover:underline">← Back to Restaurants</Link>
            <div className="bg-zinc-900 rounded-2xl shadow-xl border border-red-500 mt-6 p-6 flex flex-col items-center">
                <img
                    src={`/food${(restaurant.ID % 8 || 8)}.jpg`}
                    alt={restaurant.Name}
                    className="w-full max-w-md h-56 object-cover rounded-xl mb-6 border border-zinc-800"
                />
                <h1 className="text-3xl font-pacifico text-white mb-2" style={{ fontFamily: 'var(--font-pacifico), cursive' }}>{restaurant.Name}</h1>
                <p className="text-zinc-400 mb-1">Category: {restaurant.Category}</p>
                <p className="text-yellow-500 font-medium mb-4">★ {restaurant.Rating}</p>
                <h2 className="text-xl font-bold text-white mb-4 mt-2">Menu</h2>
                <div className="w-full space-y-4">
                    {menu.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between bg-zinc-800 rounded-lg px-4 py-3 shadow border border-zinc-700">
                            <div>
                                <div className="text-lg text-white font-semibold">{item.name}</div>
                                <div className="text-zinc-400 text-sm">₹{item.price}</div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-xl font-bold disabled:opacity-50"
                                    onClick={() => removeFromCart({
                                        name: item.name,
                                        price: item.price,
                                        restaurantId: restaurant.ID,
                                        restaurantName: restaurant.Name
                                    })}
                                    disabled={getQty(item) === 0}
                                    aria-label={`Remove one ${item.name}`}
                                >
                                    -
                                </button>
                                <span className="w-6 text-center text-white font-bold text-lg select-none">
                                    {getQty(item)}
                                </span>
                                <button
                                    type="button"
                                    className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-xl font-bold"
                                    onClick={() => addToCart({
                                        name: item.name,
                                        price: item.price,
                                        restaurantId: restaurant.ID,
                                        restaurantName: restaurant.Name
                                    })}
                                    aria-label={`Add one ${item.name}`}
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
} 