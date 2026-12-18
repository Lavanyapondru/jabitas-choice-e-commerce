
import React from "react";
import { Link } from "react-router-dom";
import "./HomeCategories.css";

const categories = [
    {
        id: 1,
        number: "01",
        label: "TIMELESS TRADITION",
        name: "Sarees",
        description:
            "Explore elegant sarees crafted for celebrations, traditions and beautiful moments.",
        slug: "sarees",
        symbol: "✧",
    },
    {
        id: 2,
        number: "02",
        label: "DESIGNED TO COMPLEMENT",
        name: "Blouse Collections",
        description:
            "Discover beautifully detailed blouse designs to complete your perfect look.",
        slug: "blouse-collections",
        symbol: "✦",
    },
    {
        id: 3,
        number: "03",
        label: "CELEBRATE IN STYLE",
        name: "Dress & Lehenga Collection",
        description:
            "Graceful lehengas and stunning dresses for every special occasion.",
        slug: "dress-lehenga-collection",
        symbol: "❋",
    },
    {
        id: 4,
        number: "04",
        label: "EXCLUSIVELY CURATED",
        name: "Special Collection",
        description:
            "Explore distinctive designs and exclusive pieces selected with care.",
        slug: "special-collection",
        symbol: "✧",
    },
    {
        id: 5,
        number: "05",
        label: "MADE JUST FOR YOU",
        name: "Customization",
        description:
            "Bring your vision to life with personalized designs made around your preferences.",
        slug: "customization",
        symbol: "✥",
    },
];

function HomeCategories() {
    return (
        <section className="jc-home-categories">
            <div className="jc-categories-container">

                {/* SECTION HEADING */}
                <div className="jc-categories-heading">
                    <span className="jc-categories-subtitle">
                        THE WORLD OF JABITA'S CHOICE
                    </span>

                    <h2>Explore Our Collections</h2>

                    <div className="jc-categories-divider">
                        <span></span>
                        <span className="jc-categories-diamond">◆</span>
                        <span></span>
                    </div>

                    <p>
                        Discover elegance, artistry and timeless
                        styles curated just for you.
                    </p>
                </div>

                {/* CATEGORY CARDS */}
                <div className="jc-categories-grid">
                    {categories.map((category) => (
                        <Link
                            to={`/products?category=${category.slug}`}
                            key={category.id}
                            className="jc-category-card"
                        >
                            <div className="jc-category-top">
                                <span className="jc-category-number">
                                    {category.number}
                                </span>

                                <span className="jc-category-symbol">
                                    {category.symbol}
                                </span>
                            </div>

                            <div className="jc-category-content">
                                <span className="jc-category-label">
                                    {category.label}
                                </span>

                                <h3>{category.name}</h3>

                                <p>{category.description}</p>

                                <div className="jc-category-explore">
                                    <span>Explore Collection</span>

                                    <span className="jc-category-arrow">
                                        →
                                    </span>
                                </div>
                            </div>

                            <div className="jc-category-orbit"></div>
                            <div className="jc-category-glow"></div>
                        </Link>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default HomeCategories;
