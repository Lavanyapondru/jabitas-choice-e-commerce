import { Phone, Mail, UserRound, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
function TopBar() {
       const { cartCount } = useCart(); 
  return (
    <div className="topbar">
      <div className="container-fluid topbar-inner">

        <div className="topbar-contact">
          <a href="tel:+919876543210">
            <Phone size={15} />
            <span>+91 98765 43210</span>
          </a>

          <a href="mailto:support@jabitaschoice.com">
            <Mail size={16} />
            <span>support@jabitaschoice.com</span>
          </a>
        </div>

        <div className="topbar-actions">
          <a href="/login">
            <UserRound size={16} />
            Login / Sign Up
          </a>


<Link to="/cart" className="jc-navbar-cart">
    <i className="bi bi-bag"></i>

    {cartCount > 0 && (
        <span className="jc-cart-badge">
            {cartCount}
        </span>
    )}

    <span className="cart-label">Cart</span>
</Link>
          <a href="/track-order">
            <Truck size={18} />
            Track Order
          </a>
        </div>

      </div>
    </div>
  );
}

export default TopBar;