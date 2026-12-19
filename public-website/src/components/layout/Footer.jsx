
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import jcLogo from "../../assets/images/jc logo.avif";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: "Home", path: "/" },
        // { name: "Shop Collections", path: "/products" },
        { name: "About Us", path: "/about" },
        { name: "Contact Us", path: "/contact" },
        { name: "New Arrivals", path: "/products?sort=newest" },
        // { name: "Best Sellers", path: "/products?sort=bestsellers" },
        { name: "Customization", path: "/customization" },
    ];

    const categories = [
        { name: "Sarees", path: "/products?category=sarees" },
        { name: "Blouse Collections", path: "/products?category=blouses" },
        { name: "Dress & Lehenga", path: "/products?category=dress-lehenga" },
        { name: "Special Collection", path: "/products?category=special" },
    ];

    const infoLinks = [
        { name: "Return & Exchange Policy", path: "/return-exchange-policy" },
        { name: "Shipping Policy", path: "/shipping-policy" },
        { name: "Refund Policy", path: "/refund-policy" },
        { name: "Privacy Policy", path: "/privacy-policy" },
        { name: "Terms of Service", path: "/terms-of-service" },
    ];

    return (
        <footer className="jc-footer">
            <div className="jc-footer-container">

                {/* BRAND */}
                <div className="jc-footer-brand">
                    <Link to="/" className="jc-footer-logo">
                        <img src={jcLogo} alt="Jabita's Choice Logo" />
                    </Link>

                    <h3>
                        JABITA'S <span>CHOICE</span>
                    </h3>

                    <p>
                        Discover elegance in every detail.
                        Celebrate your unique style with beautiful
                        collections and personalized fashion.
                    </p>

                    <div className="jc-footer-socials">
                        <a
                            href="https://www.instagram.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                        >
                            <i className="bi bi-instagram"></i>
                        </a>

                        <a
                            href="https://wa.me/917075502380"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="WhatsApp"
                        >
                            <i className="bi bi-whatsapp"></i>
                        </a>

                        <a
                            href="mailto:info@jabitaschoice.com"
                            aria-label="Email"
                        >
                            <i className="bi bi-envelope"></i>
                        </a>
                    </div>
                </div>

                {/* EXPLORE */}
                <div className="jc-footer-links">
                    <h4>Explore</h4>

                    <ul>
                        {quickLinks.map((link) => (
                            <li key={link.name}>
                                <Link to={link.path}>
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* COLLECTIONS */}
                <div className="jc-footer-links">
                    <h4>Our Collections</h4>

                    <ul>
                        {categories.map((category) => (
                            <li key={category.name}>
                                <Link to={category.path}>
                                    {category.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

{/* INFO & POLICIES */}
<div className="jc-footer-links jc-footer-info">
    <h4>Info</h4>

    <ul>
        {infoLinks.map((link) => (
            <li key={link.name}>
                <Link to={link.path}>
                    {link.name}
                </Link>
            </li>
        ))}
    </ul>
</div>

                {/* CONTACT */}
                <div className="jc-footer-contact">
                    <h4>We're Here For You</h4>

                    <p>
                        Have a question or looking for something special?
                        We'd love to help.
                    </p>

                    <a href="tel:+917075502380">
                        <i className="bi bi-telephone"></i>
                        <span>7075502380</span>
                    </a>

                    <a href="mailto:info@jabitaschoice.com">
                        <i className="bi bi-envelope"></i>
                        <span>info@jabitaschoice.com</span>
                    </a>

                    <Link to="/contact">
                        <i className="bi bi-chat-dots"></i>
                        <span>Contact Us</span>
                    </Link>
                </div>

            </div>

            {/* BOTTOM FOOTER */}
            <div className="jc-footer-bottom">
                <p>
                    © {currentYear} Jabita's Choice.
                    <span> Crafted with elegance.</span>
                </p>

                <div className="jc-footer-bottom-links">
                    <Link to="/about">About Us</Link>
                    <Link to="/contact">Contact Us</Link>
                    <Link to="/privacy-policy">Privacy Policy</Link>
                    <Link to="/terms">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
