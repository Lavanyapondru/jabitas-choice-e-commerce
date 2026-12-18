import { useCart } from "../context/CartContext";
import { getProductImageUrl } from "../services/productService";
import "./Cart.css";

const Cart = () => {
    const {
        cartItems,
        cartCount,
        cartTotal,
        updateQuantity,
        removeFromCart,
        clearCart
    } = useCart();

    if (cartItems.length === 0) {
        return (
            <div className="jc-cart-empty">
                <h2>Your Shopping Cart</h2>
                <p>Your cart is currently empty.</p>
            </div>
        );
    }
    

    return (
        
        <div className="jc-cart-page">

            <div className="jc-cart-header">
                <h2>Shopping Cart</h2>
                <p>{cartCount} items in your cart</p>
            </div>

            <div className="jc-cart-layout">

                {/* Cart Items */}
                <div className="jc-cart-items">

                    {cartItems.map((item) => (
                        <div
                            className="jc-cart-item"
                            key={`${item.productId}-${item.variantId}`}
                        >

                            <div className="jc-cart-image">
                                <img
                                    src={getProductImageUrl(item.image)}
                                    alt={item.productName}
                                />
                            </div>

                            <div className="jc-cart-details">

                                <h3>{item.productName}</h3>

                                <p>
                                    Color: {item.variantName}
                                </p>

                                <p>
                                    SKU: {item.sku}
                                </p>

                                <p>
                                    ₹{item.salePrice.toLocaleString("en-IN")}
                                </p>

                                <div className="jc-cart-quantity">

                                    <button
                                        type="button"
                                        disabled={item.quantity <= 1}
                                        onClick={() =>
                                            updateQuantity(
                                                item.productId,
                                                item.variantId,
                                                item.quantity - 1
                                            )
                                        }
                                    >
                                        -
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        type="button"
                                        disabled={item.quantity >= item.stock}
                                        onClick={() =>
                                            updateQuantity(
                                                item.productId,
                                                item.variantId,
                                                Math.min(
                                                    item.stock,
                                                    item.quantity + 1
                                                )
                                            )
                                        }
                                    >
                                        +
                                    </button>

                                </div>

                                <button
                                    type="button"
                                    className="jc-cart-remove"
                                    onClick={() =>
                                        removeFromCart(
                                            item.productId,
                                            item.variantId
                                        )
                                    }
                                >
                                    Remove
                                </button>

                            </div>

                            <div className="jc-cart-item-total">
                                ₹{(item.salePrice * item.quantity).toLocaleString("en-IN")}
                            </div>

                        </div>
                    ))}

                </div>

                {/* Order Summary */}
                <div className="jc-cart-summary">

                    <h3>Order Summary</h3>

                    <div className="jc-cart-summary-row">
                        <span>Items</span>
                        <span>{cartCount}</span>
                    </div>

                    <div className="jc-cart-summary-row">
                        <span>Subtotal</span>
                        <span>
                            ₹{cartTotal.toLocaleString("en-IN")}
                        </span>
                    </div>

                    <div className="jc-cart-summary-total">
                        <span>Total</span>
                        <span>
                            ₹{cartTotal.toLocaleString("en-IN")}
                        </span>
                    </div>

                    <button
                        type="button"
                        className="jc-cart-checkout-btn"
                        onClick={() => alert("Checkout module coming next!")}
                    >
                        Proceed to Checkout
                    </button>

                    <button
                        type="button"
                        className="jc-cart-clear-btn"
                        onClick={clearCart}
                    >
                        Clear Cart
                    </button>

                </div>

            </div>

        </div>
    );
};

export default Cart;