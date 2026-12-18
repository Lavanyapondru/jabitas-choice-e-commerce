
import { useState, useEffect } from "react";
import {
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Heart,
  Sparkles,
  ShoppingBag,
} from "lucide-react";

import slide1 from "../assets/images/slide1.jpg";
import slide2 from "../assets/images/slide2.jpg";
import slide3 from "../assets/images/slide3.jpg";

import "../styles/HeroSlider.css";

const slides = [
  {
    eyebrow: "ELEGANCE IN EVERY DRAPE",
    title: "Celebrate",
    highlight: "Traditional Beauty.",
    subtitle:
      "Discover timeless sarees crafted for weddings, festivals and every beautiful moment in your life.",
    button: "Explore Saree Collection",
    link: "/products",
    label: "PREMIUM SAREE COLLECTION",
    badge: "TIMELESS TRADITION",
    badgeText: "Elegance for every occasion",
    image: slide1,
  },
  {
    eyebrow: "DESIGNED WITH LOVE",
    title: "Your Style.",
    highlight: "Your Statement.",
    subtitle:
      "Explore beautifully designed blouses, intricate details and unique styles that make every saree special.",
    button: "Explore Blouse Collection",
    link: "/products",
    label: "EXCLUSIVE BLOUSE DESIGNS",
    badge: "MADE FOR YOUR STYLE",
    badgeText: "Details that make a difference",
    image: slide2,
  },
  {
    eyebrow: "BEAUTY FOR EVERY CELEBRATION",
    title: "Make Every",
    highlight: "Moment Special.",
    subtitle:
      "Find elegant dresses and lehengas for celebrations, family gatherings and unforgettable occasions.",
    button: "Explore Dresses & Lehengas",
    link: "/products",
    label: "DRESS & LEHENGA COLLECTION",
    badge: "CELEBRATE IN STYLE",
    badgeText: "Your moments deserve elegance",
    image: slide3,
  },
  {
    eyebrow: "A TOUCH OF GOLDEN ELEGANCE",
    title: "Festive Looks.",
    highlight: "Beautiful Memories.",
    subtitle:
      "Celebrate traditions with rich colours, graceful designs and festive fashion for every special day.",
    button: "Explore Festive Collection",
    link: "/products",
    label: "FESTIVE SPECIAL COLLECTION",
    badge: "FESTIVE FAVOURITES",
    badgeText: "Tradition with a modern touch",
    image: slide1,
  },
  {
    eyebrow: "FASHION THAT FEELS PERSONAL",
    title: "Find Your",
    highlight: "Perfect Look.",
    subtitle:
      "From everyday elegance to special occasion fashion, discover styles that reflect your personality.",
    button: "Discover Our Collection",
    link: "/products",
    label: "JABITA'S CHOICE COLLECTION",
    badge: "HANDPICKED WITH CARE",
    badgeText: "A beautiful choice, every time",
    image: slide2,
  },
];

function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setActiveSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const slide = slides[activeSlide];

  return (
    <section className="jc-hero">
      {/* <div className="jc-hero-decoration"></div> */}

      <div className="jc-hero-container">
        {/* LEFT CONTENT */}

        <div className="jc-hero-content" key={activeSlide}>
          <div className="jc-hero-welcome">
            <Sparkles size={17} />
            <span>WELCOME TO JABITA'S CHOICE</span>
          </div>

          <span className="jc-hero-eyebrow">
            {slide.eyebrow}
          </span>

          <h1 className="jc-hero-heading">
            <span className="jc-hero-heading-line">
              {slide.title}
            </span>

            <span className="jc-hero-heading-highlight">
              {slide.highlight}
            </span>
          </h1>

          <p className="jc-hero-description">
            {slide.subtitle}
          </p>

          <div className="jc-hero-highlights">
            <span>
              <Heart size={15} fill="currentColor" />
              Handpicked with care
            </span>

            <span>
              <Sparkles size={15} />
              Elegance in every choice
            </span>
          </div>

          <div className="jc-hero-actions">
            <a href={slide.link} className="jc-hero-button">
              <ShoppingBag size={17} />

              {slide.button}

              <ArrowRight size={17} />
            </a>

            <a href="/contact" className="jc-hero-secondary">
              Get in touch
              <ArrowRight size={15} />
            </a>
          </div>

          {/* SLIDER CONTROLS */}

          <div className="jc-hero-controls">
            <button
              className="jc-hero-arrow"
              onClick={previousSlide}
              aria-label="Previous slide"
            >
              <ArrowLeft size={17} />
            </button>

            <div className="jc-hero-pagination">
              <span className="jc-hero-count">
                {String(activeSlide + 1).padStart(2, "0")}
                <span>
                  {" "}
                  / {String(slides.length).padStart(2, "0")}
                </span>
              </span>

              <div className="jc-hero-dots">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    className={`jc-hero-dot ${
                      activeSlide === index ? "active" : ""
                    }`}
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            <button
              className="jc-hero-arrow"
              onClick={nextSlide}
              aria-label="Next slide"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}

        <div className="jc-hero-visual" key={`image-${activeSlide}`}>
          <div className="jc-hero-image-frame">
            <div className="jc-hero-image-card">
              <img
                src={slide.image}
                alt={slide.label}
                className="jc-hero-image"
              />

              <div className="jc-hero-image-caption">
                <span>{slide.label}</span>

                <h2>
                  {slide.title} {slide.highlight}
                </h2>
              </div>
            </div>
          </div>

          {/* FLOATING COLLECTION CARD */}

          <div className="jc-hero-floating-badge">
            <div className="jc-hero-badge-icon">
              <Heart size={19} fill="currentColor" />
            </div>

            <div className="jc-hero-badge-content">
              <strong>{slide.badge}</strong>
              <span>{slide.badgeText}</span>
            </div>
          </div>

          {/* GOLD DECORATION */}

          <div className="jc-hero-gold-dot"></div>
        </div>
      </div>

      {/* BOTTOM BRAND LABEL */}

      <div className="jc-hero-bottom">
        <span>DISCOVER YOUR STYLE</span>

        <div></div>

        <span>EXPLORE OUR COLLECTIONS</span>
      </div>
    </section>
  );
}

export default HeroSlider;
