
import { useState, useEffect, useMemo, useCallback } from 'react';
import { ShopContext } from './ContextStore';
import catalogProducts from '../data/catalog';

export const ShopProvider = ({ children }) => {
    const [products] = useState(catalogProducts);
    const productsStatus = 'ready';
    const productsError = '';
    const [cart, setCart] = useState(() => {
        try {
            const saved = JSON.parse(localStorage.getItem('cart'));
            return Array.isArray(saved) ? saved : [];
        } catch {
            return [];
        }
    });
    const [isCartOpen, setIsCartOpen] = useState(false);

    // Update cart totals and localStorage
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));

    }, [cart]);

    useEffect(() => {
        document.body.classList.toggle('cart-open', isCartOpen);
        return () => document.body.classList.remove('cart-open');
    }, [isCartOpen]);

    const cartCount = useMemo(
        () => cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0),
        [cart]
    );
    const cartTotal = useMemo(
        () => cart.reduce((sum, item) => sum + ((Number(item.price) || 0) * (Number(item.quantity) || 0)), 0),
        [cart]
    );

    // Cart Actions
    const addToCart = (product, size, scent, quantity = 1) => {
        const cartItemId = `${product.id}_${size}_${scent}`;
        setCart(prev => {
            const existing = prev.find(item => item.cartItemId === cartItemId);
            if (existing) {
                return prev.map(item =>
                    item.cartItemId === cartItemId
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            const variant = product.variants.find(v => v.name === size);
            return [...prev, {
                cartItemId,
                productId: product.id,
                productName: product.name,
                size,
                scent,
                quantity,
                price: variant ? variant.price : 0,
                image: variant ? variant.images[0] : ''
            }];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (cartItemId) => {
        setCart(prev => prev.filter(item => item.cartItemId !== cartItemId));
    };

    const updateQuantity = (cartItemId, change) => {
        setCart(prev => prev.map(item => {
            if (item.cartItemId === cartItemId) {
                const newQty = Math.max(1, item.quantity + change);
                return { ...item, quantity: newQty };
            }
            return item;
        }));
    };

    const clearCart = useCallback(() => setCart([]), []);

    const toggleCart = () => setIsCartOpen(current => !current);

    return (
        <ShopContext.Provider value={{
            products,
            productsStatus,
            productsError,
            cart,
            isCartOpen,
            setIsCartOpen,
            toggleCart,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            cartCount,
            cartTotal
        }}>
            {children}
        </ShopContext.Provider>
    );
};
