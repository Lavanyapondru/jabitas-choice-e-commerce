import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

const CartContext = createContext();

const CART_STORAGE_KEY = "jabitas_choice_cart";

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        try {
            const savedCart = localStorage.getItem(CART_STORAGE_KEY);
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.error("Unable to load cart:", error);
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem(
            CART_STORAGE_KEY,
            JSON.stringify(cartItems)
        );
    }, [cartItems]);

    // Add product variant to cart
    const addToCart = (item) => {
        setCartItems((currentItems) => {
            const existingItem = currentItems.find(
                (cartItem) =>
                    cartItem.productId === item.productId &&
                    cartItem.variantId === item.variantId
            );

            if (existingItem) {
                const updatedQuantity =
                    existingItem.quantity + item.quantity;

                if (updatedQuantity > item.stock) {
                    alert(`Only ${item.stock} items are available.`);
                    return currentItems;
                }

                return currentItems.map((cartItem) =>
                    cartItem.productId === item.productId &&
                    cartItem.variantId === item.variantId
                        ? {
                              ...cartItem,
                              quantity: updatedQuantity,
                              totalPrice:
                                  updatedQuantity * cartItem.salePrice
                          }
                        : cartItem
                );
            }

            if (item.quantity > item.stock) {
                alert(`Only ${item.stock} items are available.`);
                return currentItems;
            }

            return [...currentItems, item];
        });
    };

    // Update cart quantity
    const updateQuantity = (productId, variantId, quantity) => {
        setCartItems((currentItems) =>
            currentItems.map((item) =>
                item.productId === productId &&
                item.variantId === variantId
                    ? {
                          ...item,
                          quantity,
                          totalPrice: quantity * item.salePrice
                      }
                    : item
            )
        );
    };

    // Remove cart item
    const removeFromCart = (productId, variantId) => {
        setCartItems((currentItems) =>
            currentItems.filter(
                (item) =>
                    item.productId !== productId ||
                    item.variantId !== variantId
            )
        );
    };

    // Clear entire cart
    const clearCart = () => {
        setCartItems([]);
    };

    // Cart totals
    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const cartTotal = cartItems.reduce(
        (total, item) => total + item.salePrice * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cartItems,
                cartCount,
                cartTotal,
                addToCart,
                updateQuantity,
                removeFromCart,
                clearCart
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error(
            "useCart must be used inside CartProvider"
        );
    }

    return context;
};