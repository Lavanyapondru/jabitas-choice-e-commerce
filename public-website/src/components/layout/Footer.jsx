
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import jcLogo from "../../assets/images/jc logo.avif";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: "Home", path: "/" },
        { name: "Shop Collections", path: "/products" },
        { name: "New Arrivals", path: "/products?sort=newest" },
        { name: "Best Sellers", path: "/products?sort=bestsellers" },
        { name: "Customization", path: "/customization" },
    ];

    const categories = [
        { name: "Sarees", path: "/products?category=sarees" },
        { name: "Blouse Collections", path: "/products?category=blouses" },
        { name: "Dress & Lehenga", path: "/products?category=dress-lehenga" },
        { name: "Special Collection", path: "/products?category=special" },
    ];

    return (
        <footer className="jc-footer">
            <div className="jc-footer-container">

                {/* Brand Section */}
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
                        collections and personalized fashion,
                        thoughtfully created just for you.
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
                            href="https://wa.me/91XXXXXXXXXX"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="WhatsApp"
                        >
                            <i className="bi bi-whatsapp"></i>
                        </a>

                        <a href="mailto:yourbusiness@email.com"
                           aria-label="Email">
                            <i className="bi bi-envelope"></i>
                        </a>
                    </div>
                </div>

                {/* Quick Links */}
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

                {/* Categories */}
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

                {/* Customer Support */}
                <div className="jc-footer-contact">
                    <h4>We’re Here For You</h4>

                    <p>
                        Have a question or looking for something special?
                        We'd love to help.
                    </p>

                    <a href="mailto:yourbusiness@email.com">
                        <i className="bi bi-envelope"></i>
                        <span>Contact Us</span>
                    </a>

                    <a
                        href="https://wa.me/91XXXXXXXXXX"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <i className="bi bi-whatsapp"></i>
                        <span>Chat With Us</span>
                    </a>
                </div>

            </div>

            {/* Bottom Footer */}
            <div className="jc-footer-bottom">
                <p>
                    © {currentYear} Jabita's Choice.
                    <span> Crafted with elegance.</span>
                </p>

                <div className="jc-footer-bottom-links">
                    <Link to="/privacy-policy">Privacy Policy</Link>
                    <Link to="/terms">Terms & Conditions</Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
