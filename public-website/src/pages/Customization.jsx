
import React, { useState } from "react";
import "./Customization.css";

const boutiqueEmail = "your-email@jabitaschoice.com";

const outfitCategories = [
    {
        title: "Mom & Daughter Outfits",
        subtitle: "Beautiful matching styles for unforgettable memories",
        image: "/src/assets/images/customization/customization/mom-daughter.jpg",
    },
    {
        title: "Wedding Outfits",
        subtitle: "Elegant bridal and wedding celebration designs",
        image: "/src/assets/images/customization/customization/wedding.jpg",
    },
    {
        title: "Party Outfits",
        subtitle: "Unique statement outfits for every special occasion",
        image: "/src/assets/images/customization/customization/party.jpg",
    },
    {
        title: "Anniversary Outfits",
        subtitle: "Coordinated outfits for celebrating your love",
        image: "/src/assets/images/customization/customization/anniversary.jpg",
    },
    {
        title: "Festive & Traditional Outfits",
        subtitle: "Celebrate traditions with your own signature style",
        image: "/src/assets/images/customization/customization/festive.jpg",
    },
    {
        title: "Personalized Designer Outfits",
        subtitle: "Your ideas, your style, our craftsmanship",
        image: "/src/assets/images/customization/customization/designer.jpg",
    },
];

const Customization = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        outfitType: "",
        occasion: "",
        preferredColor: "",
        sizeDetails: "",
        budget: "",
        requiredDate: "",
        description: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const subject = encodeURIComponent(
            `Custom Outfit Enquiry - ${form.outfitType}`
        );

        const body = encodeURIComponent(`
CUSTOM OUTFIT ENQUIRY

Customer Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}

Outfit Type: ${form.outfitType}
Occasion: ${form.occasion}
Preferred Color: ${form.preferredColor}
Size Details: ${form.sizeDetails}
Budget: ${form.budget}
Required Date: ${form.requiredDate}

Design Requirements:
${form.description}
        `);

        window.location.href =
            `mailto:${boutiqueEmail}?subject=${subject}&body=${body}`;
    };

    return (
        <main className="jc-customization-page">

            {/* HERO SECTION */}
            {/* <section className="jc-custom-hero"
            >
                <div className="jc-custom-hero-content">
                    <span>JABITA'S CHOICE EXCLUSIVE</span>

                    <h1>
                        Your Dream Outfit,
                        <br />
                        Designed Just For You
                    </h1>

                    <p>
                        Every occasion deserves something special.
                        Create your own personalized outfit with
                        Jabita's Choice.
                    </p>

                    <a href="#custom-outfit-form">
                        Design Your Outfit <span>→</span>
                    </a>
                </div>
            </section> */}

            {/* INTRODUCTION */}
            {/* <section className="jc-custom-intro">
                <span>MADE WITH LOVE & ELEGANCE</span>

                <h2>Celebrate Every Special Moment</h2>

                <p>
                    From beautiful mother-daughter matching outfits
                    to elegant wedding ensembles, we bring your
                    imagination to life with personalized designs,
                    colors, fabrics and styling.
                </p>
            </section> */}

            {/* CUSTOMIZATION CATEGORIES */}
            <section className="jc-custom-categories">
                <div className="jc-custom-section-heading">
                    <span>OUR CUSTOM COLLECTION</span>
                    <h2>Outfits For Every Occasion</h2>
                    <p>Choose your occasion and let us create something beautiful.</p>
                </div>

                <div className="jc-custom-grid">
                    {outfitCategories.map((item) => (
                        <article
                            className="jc-custom-card"
                            key={item.title}
                        >
                            <div className="jc-custom-card-image">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    loading="lazy"
                                />
                            </div>

                            <div className="jc-custom-card-content">
                                <h3>{item.title}</h3>

                                <p>{item.subtitle}</p>

                                <a
                                    href="#custom-outfit-form"
                                    onClick={() =>
                                        setForm((prev) => ({
                                            ...prev,
                                            outfitType: item.title,
                                        }))
                                    }
                                >
                                    Customize Your Outfit →
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* CUSTOM OUTFIT FORM */}
            <section
                className="jc-custom-form-section"
                id="custom-outfit-form"
            >
                <div className="jc-custom-form-intro">
                    <span>LET'S CREATE SOMETHING BEAUTIFUL</span>

                    <h2>Custom Outfit Enquiry</h2>

                    <p>
                        Share your ideas with us. Our team will
                        connect with you to discuss your design,
                        measurements, fabric, pricing and availability.
                    </p>

                    <div className="jc-custom-contact">
                        <h3>Connect With Our Boutique</h3>

                        <p>
                            <strong>Email:</strong>{" "}
                            <a href={`mailto:${boutiqueEmail}`}>
                                {boutiqueEmail}
                            </a>
                        </p>

                        <p>
                            <strong>Phone / WhatsApp:</strong>{" "}
                            +91 XXXXX XXXXX
                        </p>

                        <p>
                            <strong>Instagram:</strong>{" "}
                            <a
                                href="https://www.instagram.com/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Follow Our Boutique
                            </a>
                        </p>
                    </div>
                </div>

                <form
                    className="jc-custom-form"
                    onSubmit={handleSubmit}
                >
                    <h3>Tell Us About Your Dream Outfit</h3>

                    <div className="jc-custom-form-grid">

                        <div className="jc-custom-field">
                            <label>Full Name *</label>
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                                placeholder="Enter your name"
                            />
                        </div>

                        <div className="jc-custom-field">
                            <label>Email Address *</label>
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                                placeholder="Enter your email"
                            />
                        </div>

                        <div className="jc-custom-field">
                            <label>Phone Number *</label>
                            <input
                                type="tel"
                                name="phone"
                                value={form.phone}
                                onChange={handleChange}
                                required
                                placeholder="Enter your phone number"
                            />
                        </div>

                        <div className="jc-custom-field">
                            <label>Outfit Category *</label>
                            <select
                                name="outfitType"
                                value={form.outfitType}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Outfit</option>
                                {outfitCategories.map((item) => (
                                    <option
                                        key={item.title}
                                        value={item.title}
                                    >
                                        {item.title}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="jc-custom-field">
                            <label>Occasion</label>
                            <input
                                type="text"
                                name="occasion"
                                value={form.occasion}
                                onChange={handleChange}
                                placeholder="Wedding, birthday, anniversary..."
                            />
                        </div>

                        <div className="jc-custom-field">
                            <label>Preferred Color</label>
                            <input
                                type="text"
                                name="preferredColor"
                                value={form.preferredColor}
                                onChange={handleChange}
                                placeholder="Your preferred colors"
                            />
                        </div>

                        <div className="jc-custom-field">
                            <label>Size / Measurement Details</label>
                            <input
                                type="text"
                                name="sizeDetails"
                                value={form.sizeDetails}
                                onChange={handleChange}
                                placeholder="Available sizes or measurements"
                            />
                        </div>

                        <div className="jc-custom-field">
                            <label>Estimated Budget</label>
                            <select
                                name="budget"
                                value={form.budget}
                                onChange={handleChange}
                            >
                                <option value="">Select Budget</option>
                                <option>Below ₹5,000</option>
                                <option>₹5,000 – ₹10,000</option>
                                <option>₹10,000 – ₹20,000</option>
                                <option>₹20,000 – ₹50,000</option>
                                <option>Above ₹50,000</option>
                                <option>Need a Quote</option>
                            </select>
                        </div>

                        <div className="jc-custom-field">
                            <label>Required Date</label>
                            <input
                                type="date"
                                name="requiredDate"
                                value={form.requiredDate}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="jc-custom-field jc-custom-field-full">
                            <label>Describe Your Dream Outfit *</label>
                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                required
                                rows="5"
                                placeholder="Describe your design, fabric preference, style, matching outfits or any special requirements..."
                            />
                        </div>

                    </div>

                    <button
                        type="submit"
                        className="jc-custom-submit"
                    >
                        Send Customization Enquiry <span>→</span>
                    </button>

                    <p className="jc-custom-form-note">
                        Your enquiry will open your email application
                        with the details filled in for sending.
                    </p>
                </form>
            </section>

            {/* BOTTOM CTA */}
            <section className="jc-custom-bottom">
                <span>JABITA'S CHOICE</span>
                <h2>Your Style. Your Story. Your Perfect Outfit.</h2>
                <a href={`mailto:${boutiqueEmail}`}>
                    Contact Our Boutique
                </a>
            </section>

        </main>
    );
};

export default Customization;
