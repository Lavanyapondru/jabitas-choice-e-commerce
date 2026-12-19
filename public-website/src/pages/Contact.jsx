
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import TopBar from "../components/layout/TopBar";
import Footer from "../components/layout/Footer";
import "./Contact.css";
import logo from "../assets/images/jc logo.avif";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Frontend form validation is handled by HTML.
        // Backend/email integration can be added later.
        alert("Thank you for contacting Jabita's Choice!");

        setFormData({
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
        });
    };

    return (
        <>


            <main className="jc-contact">

                {/* HERO */}
                <section className="contact-hero">
                    <div className="contact-hero-content">
                        <span className="contact-eyebrow">
                            WE WOULD LOVE TO HEAR FROM YOU
                        </span>

                        <h1>
                            Let's start a
                            <span> beautiful conversation.</span>
                        </h1>

                        <p>
                            Questions, feedback, or a little fashion inspiration?
                            We're here to help.
                        </p>

                        <div className="contact-breadcrumb">
                            <Link to="/">Home</Link>
                            <span>/</span>
                            <strong>Contact Us</strong>
                        </div>
                    </div>

<div className="contact-hero-decoration">
    <img src={logo} alt="Jabita's Choice Logo" />
    <div className="contact-decoration-circle"></div>
</div>
                </section>

                {/* CONTACT CONTENT */}
                <section className="contact-main">

                    <div className="contact-info">

                        <div className="contact-section-heading">
                            <span className="contact-eyebrow">
                                GET IN TOUCH
                            </span>

                            <h2>
                                We're always
                                <span> happy to help.</span>
                            </h2>

                            <p>
                                Reach out to us for any questions about
                                our collections or shopping experience.
                            </p>
                        </div>

                        <div className="contact-info-cards">

                            {/* PHONE */}
                            <a
                                href="tel:7075502380"
                                className="contact-info-card"
                            >
                                <div className="contact-card-icon">
                                    <svg viewBox="0 0 24 24" fill="none">
                                        <path
                                            d="M6.5 3.5H4.8C3.8 3.5 3 4.3 3 5.3C3 14 10 21 18.7 21C19.7 21 20.5 20.2 20.5 19.2V17.5L16 15.5L14.5 17.5C11.5 16.2 7.8 12.5 6.5 9.5L8.5 8L6.5 3.5Z"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>

                                <div>
                                    <span className="contact-card-label">
                                        CALL US
                                    </span>

                                    <h3>7075502380</h3>

                                    <p>We're here to assist you.</p>
                                </div>

                                <span className="contact-card-arrow">↗</span>
                            </a>

                            {/* EMAIL */}
                            <a
                                href="mailto:info@jabitaschoice.com"
                                className="contact-info-card"
                            >
                                <div className="contact-card-icon">
                                    <svg viewBox="0 0 24 24" fill="none">
                                        <rect
                                            x="3"
                                            y="5"
                                            width="18"
                                            height="14"
                                            rx="2"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                        />
                                        <path
                                            d="M4 7L12 13L20 7"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>

                                <div>
                                    <span className="contact-card-label">
                                        EMAIL US
                                    </span>

                                    <h3>info@jabitaschoice.com</h3>

                                    <p>Send us your questions anytime.</p>
                                </div>

                                <span className="contact-card-arrow">↗</span>
                            </a>

                            {/* ADDRESS */}
                            <div className="contact-info-card contact-address-card">
                                <div className="contact-card-icon">
                                    <svg viewBox="0 0 24 24" fill="none">
                                        <path
                                            d="M20 10C20 15 12 22 12 22S4 15 4 10A8 8 0 1 1 20 10Z"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                        />
                                        <circle
                                            cx="12"
                                            cy="10"
                                            r="2.5"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                        />
                                    </svg>
                                </div>

                                <div>
                                    <span className="contact-card-label">
                                        REGISTERED OFFICE
                                    </span>

                                    <h3>Hyderabad, Telangana</h3>

                                    <p>
                                        HOUSE NO 202, 2ND FLOOR,
                                        MADHU RESIDENCY,
                                        PATRIKA NAGAR,
                                        OPP MEDICOVER HOSPITAL,
                                        HITECH CITY,
                                        HYDERABAD, RANGA REDDY,
                                        TELANGANA, 500081
                                    </p>

                                    <a
                                        className="contact-map-link"
                                        href="https://www.google.com/maps/search/?api=1&query=Madhu+Residency+Patrika+Nagar+Hitech+City+Hyderabad+500081"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        View Location ↗
                                    </a>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* CONTACT FORM */}
                    <div className="contact-form-wrapper">

                        <div className="contact-form-heading">
                            <span className="contact-eyebrow">
                                SEND US A MESSAGE
                            </span>

                            <h2>
                                We'd love to
                                <span> hear from you.</span>
                            </h2>

                            <p>Share your thoughts with us.</p>
                        </div>

                        <form
                            className="contact-form"
                            onSubmit={handleSubmit}
                        >

                            <div className="contact-form-row">
                                <div className="contact-field">
                                    <label htmlFor="contact-name">
                                        Your Name
                                    </label>

                                    <input
                                        type="text"
                                        id="contact-name"
                                        name="name"
                                        placeholder="Enter your name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="contact-field">
                                    <label htmlFor="contact-email">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        id="contact-email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="contact-form-row">
                                <div className="contact-field">
                                    <label htmlFor="contact-phone">
                                        Phone Number
                                    </label>

                                    <input
                                        type="tel"
                                        id="contact-phone"
                                        name="phone"
                                        placeholder="Enter your phone number"
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="contact-field">
                                    <label htmlFor="contact-subject">
                                        Subject
                                    </label>

                                    <input
                                        type="text"
                                        id="contact-subject"
                                        name="subject"
                                        placeholder="How can we help?"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="contact-field">
                                <label htmlFor="contact-message">
                                    Your Message
                                </label>

                                <textarea
                                    id="contact-message"
                                    name="message"
                                    rows="4"
                                    placeholder="Write your message here..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="contact-submit-btn"
                            >
                                Send Message
                                <span>↗</span>
                            </button>

                            <p className="contact-form-note">
                                We appreciate you reaching out to Jabita's Choice.
                            </p>

                        </form>
                    </div>

                </section>

                {/* BOTTOM BRAND SECTION */}
                <section className="contact-bottom-banner">
                    <div>
                        <span className="contact-eyebrow">
                            JABITA'S CHOICE
                        </span>

                        <h2>
                            Beauty in every choice.
                            <span> Elegance in every moment.</span>
                        </h2>
                    </div>

                    <Link to="/products" className="contact-bottom-btn">
                        Explore Our Collection <span>↗</span>
                    </Link>
                </section>

            </main>

     
        </>
    );
};

export default Contact;
