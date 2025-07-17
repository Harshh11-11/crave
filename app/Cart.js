"use client";
import { useCart } from "./CartContext";
import Link from "next/link";
import { useState } from "react";

export default function Cart() {
    const { cart, removeFromCart, clearCart } = useCart();
    const [ordered, setOrdered] = useState(false);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleOrder = () => {
        setOrdered(true);
        clearCart();
    };

    if (ordered) {
        return (
            <main style={{ maxWidth: 600, margin: '0 auto', padding: 24 }}>
                <h1 className="text-2xl font-bold text-white mb-4">Order Placed!</h1>
                <p className="text-lg text-zinc-300 mb-8">Thank you for ordering with CRAVE. Your delicious food is on its way! 🚀</p>
                <Link href="/" className="bg-red-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-600 transition">Back to Home</Link>
            </main>
        );
    }

    return (
        <main style={{ maxWidth: 600, margin: '0 auto', padding: 24 }}>
            <h1 className="text-2xl font-bold text-white mb-4">Your Cart</h1>
            <Link href="/" className="text-red-500 hover:underline">← Back to Restaurants</Link>
            {cart.length === 0 ? (
                <p className="text-zinc-300 mt-8">Your cart is empty.</p>
            ) : (
                <>
                    <ul className="mb-4">
                        {cart.map((item, idx) => (
                            <li key={idx} className="mb-2 text-white">
                                <b>{item.name}</b> from {item.restaurantName} — ₹{item.price} × {item.quantity}
                                <button
                                    style={{ marginLeft: 12, padding: '2px 8px', cursor: 'pointer' }}
                                    className="bg-red-500 text-white rounded px-2 py-1 ml-2"
                                    onClick={() => removeFromCart(item)}
                                >
                                    Remove
                                </button>
                            </li>
                        ))}
                    </ul>
                    <h3 className="text-lg font-semibold text-white mb-4">Total: ₹{total}</h3>
                    <div className="flex gap-4">
                        <button onClick={clearCart} className="bg-zinc-700 text-white px-4 py-2 rounded-lg font-semibold hover:bg-zinc-600 transition">
                            Clear Cart
                        </button>
                        <button onClick={handleOrder} className="bg-red-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-600 transition">
                            Place Order
                        </button>
                    </div>
                </>
            )}
        </main>
    );
} 