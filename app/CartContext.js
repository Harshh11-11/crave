"use client";
import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart] = useState([]);

    function addToCart(item) {
        setCart((prev) => {
            // If item with same name and restaurant exists, increase quantity
            const idx = prev.findIndex(
                (i) => i.name === item.name && i.restaurantId === item.restaurantId
            );
            if (idx > -1) {
                const updated = [...prev];
                updated[idx].quantity += item.quantity || 1;
                return updated;
            }
            return [...prev, { ...item, quantity: item.quantity || 1 }];
        });
    }

    function removeFromCart(item) {
        setCart((prev) => prev.filter(
            (i) => !(i.name === item.name && i.restaurantId === item.restaurantId)
        ));
    }

    function clearCart() {
        setCart([]);
    }

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
} 