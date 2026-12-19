import React from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import TopBar from "../components/layout/TopBar";
import Footer from "../components/layout/Footer";

import "./About.css";

import heroImg from "../assets/images/about/Jabitas_Choice_About_Page_Images/about_hero_cream_gold_saree.png";
import storyImg from "../assets/images/about/Jabitas_Choice_About_Page_Images/boutique_and_collection.png";
import champagneImg from "../assets/images/about/Jabitas_Choice_About_Page_Images/champagne_saree_portrait.png";
import craftImg from "../assets/images/about/Jabitas_Choice_About_Page_Images/gold_embroidery_detail.png";
import greenImg from "../assets/images/about/Jabitas_Choice_About_Page_Images/green_saree_fashion.png";
import maroonImg from "../assets/images/about/Jabitas_Choice_About_Page_Images/hero_maroon_saree.png";
import jewelryImg from "../assets/images/about/Jabitas_Choice_About_Page_Images/traditional_jewelry_and_fabric.png";
const About = () => {
    return (
        <>
         

            <main className="jc-about">

                {/* HERO SECTION */}
                {/* <section className="about-hero">
                    <div className="about-hero-content">
                        <span className="about-eyebrow">
                            THE STORY OF JABITA'S CHOICE
                        </span>

                        <h1>
                            Elegance is not just worn.
                            <span> It's felt.</span>
                        </h1>

                        <p>
                            Celebrating the beauty of tradition, the charm
                            of modern fashion, and the confidence of every woman.
                        </p>

                        <Link to="/products" className="about-hero-btn">
                            Discover Our Collection
                            <span> → </span>
                        </Link>
                    </div>

                    <div className="about-hero-image">
<img src={maroonImg} alt="Elegant traditional Indian fashion" />

                        <div className="about-image-caption">
                            <span>TIMELESS</span>
                            <strong>Beauty & Tradition</strong>
                        </div>
                    </div>

                    <div className="about-hero-decoration">
                        J
                    </div>
                </section> */}

                {/* BRAND STORY */}
                <section className="about-story">
                    <div className="about-story-image">
<img src={storyImg} alt="Indian ethnic fashion and craftsmanship" />
                    </div>

                    <div className="about-story-content">
                        <span className="about-eyebrow">
                            OUR STORY
                        </span>

                        <h2>
                            A little tradition.
                            <br />
                            A lot of <span>elegance.</span>
                        </h2>

                        <div className="about-gold-line"></div>

                        <p>
                            Jabita’s Choice is a celebration of timeless Indian
                            fashion and the beauty of personal style.
                        </p>

                        <p>
                            We believe every outfit tells a story. From
                            traditional charm to contemporary elegance,
                            our collections are thoughtfully presented to
                            help you discover styles that feel uniquely yours.
                        </p>

                        <p>
                            Our goal is to make every shopping experience
                            feel special, inspiring, and filled with beautiful
                            choices.
                        </p>

                        <Link to="/products" className="about-text-link">
                            Explore Our Fashion <span>↗</span>
                        </Link>
                    </div>
                </section>

                {/* MISSION AND VISION */}
                <section className="about-purpose">
                    <div className="about-purpose-heading">
                        <span className="about-eyebrow">
                            WHAT INSPIRES US
                        </span>

                        <h2>
                            Our Purpose, <span>Our Promise</span>
                        </h2>

                        <p>
                            Fashion is more than a trend. It is an expression
                            of individuality, confidence, and culture.
                        </p>
                    </div>

                    <div className="about-purpose-grid">
                        <article className="about-purpose-card">
                            <div className="about-card-number">01</div>

                            <div className="about-card-icon">✦</div>

                            <h3>Our Mission</h3>

                            <p>
                                To bring beautiful, elegant, and thoughtfully
                                selected fashion closer to every customer,
                                making style and shopping a delightful experience.
                            </p>

                            <div className="about-card-bottom">
                                BEAUTY IN EVERY CHOICE
                            </div>
                        </article>

                        <article className="about-purpose-card vision-card">
                            <div className="about-card-number">02</div>

                            <div className="about-card-icon">✧</div>

                            <h3>Our Vision</h3>

                            <p>
                                To become a trusted fashion destination
                                where traditional inspiration and modern
                                style come together beautifully.
                            </p>

                            <div className="about-card-bottom">
                                STYLE THAT INSPIRES
                            </div>
                        </article>
                    </div>
                </section>

                {/* FASHION PHILOSOPHY */}
                {/* <section className="about-philosophy">
                    <div className="about-philosophy-content">
                        <span className="about-eyebrow">
                            OUR FASHION PHILOSOPHY
                        </span>

                        <h2>
                            Tradition never fades.
                            <br />
                            <span>It evolves beautifully.</span>
                        </h2>

                        <p>
                            We celebrate the richness of Indian fashion
                            while embracing the freshness of modern style.
                            Because the most beautiful look is the one
                            that makes you feel confident and comfortable.
                        </p>
                    </div>

                    <div className="about-philosophy-image">
<img src={greenImg} alt="Traditional fashion inspired by modern elegance" />
                    </div>
                </section> */}

                {/* VALUES */}
                <section className="about-values">
                    <div className="about-purpose-heading">
                        <span className="about-eyebrow">
                            THE JABITA'S CHOICE EXPERIENCE
                        </span>

                        <h2>
                            Why You'll Love <span>Our Style</span>
                        </h2>
                    </div>
<div className="about-values-grid">

    <article className="about-value-item">
        <div className="about-value-image">
            <img src={maroonImg} alt="Timeless Indian fashion" />
            <span>01</span>
        </div>

        <div className="about-value-content">
            <h3>Timeless Style</h3>
            <p>Tradition meets effortless elegance.</p>
        </div>
    </article>

    <article className="about-value-item">
        <div className="about-value-image">
            <img src={jewelryImg} alt="Traditional fashion details" />
            <span>02</span>
        </div>

        <div className="about-value-content">
            <h3>Personal Expression</h3>
            <p>Discover a style that feels like you.</p>
        </div>
    </article>

    <article className="about-value-item">
        <div className="about-value-image">
            <img src={champagneImg} alt="Champagne gold fashion" />
            <span>03</span>
        </div>

        <div className="about-value-content">
            <h3>Beautiful Choices</h3>
            <p>Elegance for every special moment.</p>
        </div>
    </article>

</div>
                </section>

                {/* FINAL CTA */}
                <section className="about-cta">
                    {/* <div className="about-cta-decoration">J</div> */}

                    <span className="about-eyebrow">
                        YOUR STYLE JOURNEY STARTS HERE
                    </span>

                    <h2>
                        Find the beauty
                        <br />
                        <span>that feels like you.</span>
                    </h2>

                    <p>
                        Explore a world of timeless fashion and beautiful choices.
                    </p>

                    <Link to="/products" className="about-cta-btn">
                        Shop Our Collection <span>→</span>
                    </Link>
                </section>

            </main>

            
        </>
    );
};

export default About;
