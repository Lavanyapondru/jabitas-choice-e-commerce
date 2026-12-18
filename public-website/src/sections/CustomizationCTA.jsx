
import React from "react";
import "./CustomizationCTA.css";
import jcLogo from "../assets/images/jc logo.avif";

const CustomizationCTA = () => {
    const whatsappNumber = "917075502380";

    const message =
        "Hello Jabita's Choice! I am interested in a customized outfit. Please share your customization options and details.";

    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    return (
        <section className="jc-customization-cta">
            <div className="jc-customization-cta-container">

                <div className="jc-customization-cta-content">

                    <span className="jc-customization-cta-label">
                        MADE JUST FOR YOU
                    </span>
<h2>
    Create Your
    <span> Custom Outfit</span>
</h2>

<div className="jc-customization-cta-divider">
    <span></span>
    <span>◆</span>
    <span></span>
</div>

<p>
    Looking for a unique design or a blouse made just for you?
    Customize your outfit with your preferred styles and details.
    Connect with us on WhatsApp to discuss your ideas
    and create something special.
</p>

                    <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="jc-customization-whatsapp-btn"
                    >
                        <span className="jc-customization-whatsapp-icon">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="21"
                                height="21"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.52 0 .18 5.34.18 11.9c0 2.1.55 4.15 1.6 5.96L.08 24l6.3-1.65a11.9 11.9 0 0 0 5.7 1.45h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.47-8.42ZM12.08 21.8a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.74.98 1-3.65-.24-.37a9.86 9.86 0 1 1 8.39 4.64Zm5.42-7.39c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.8-1.49-1.78-1.67-2.08-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.2 5.08 4.48.71.3 1.26.49 1.7.62.71.22 1.36.19 1.87.11.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/>
                            </svg>
                        </span>

                        Customize on WhatsApp

                        <span className="jc-customization-btn-arrow">
                            →
                        </span>
                    </a>

                    <span className="jc-customization-cta-note">
                        Let's create something uniquely yours.
                    </span>

                </div>

                <div className="jc-customization-cta-decoration">
                    <div className="jc-customization-ring ring-one"></div>
                    <div className="jc-customization-ring ring-two"></div>
                    <div className="jc-customization-ring ring-three"></div>

<div className="jc-customization-decoration-center">
    <img
        src={jcLogo}
        alt="Jabita's Choice Logo"
        className="jc-customization-cta-logo"
    />
    {/* <small>YOUR STYLE</small> */}
</div>
                </div>

            </div>
        </section>
    );
};

export default CustomizationCTA;
