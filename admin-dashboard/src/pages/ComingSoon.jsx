
import {
    Sparkles,
    Clock3,
    ArrowLeft,
    Layers3
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./ComingSoon.css";

const ComingSoon = ({
    title = "Module",
    description = "We're working on something special for you."
}) => {
    const navigate = useNavigate();

    return (
        <div className="jc-coming-page">

            <div className="jc-coming-card">

                <div className="jc-coming-decoration">
                    JC
                </div>

                <div className="jc-coming-icon">
                    <Layers3 size={34} />
                    <span><Sparkles size={17} /></span>
                </div>

                <span className="jc-coming-label">
                    JABITA'S CHOICE / UNDER DEVELOPMENT
                </span>

                <h1>
                    {title}
                </h1>

                <h2>
                    Something Beautiful Is Coming!
                </h2>

                <p>
                    {description}
                    We're carefully designing this experience
                    to make your store management easier.
                </p>

                <div className="jc-coming-status">
                    <Clock3 size={17} />
                    <span>Coming Soon</span>
                </div>

                <div className="jc-coming-divider" />

                <p className="jc-coming-footer">
                    Elegance in Every Choice.
                </p>

                <button
                    type="button"
                    className="jc-coming-back"
                    onClick={() => navigate("/admin-dashboard")}
                >
                    <ArrowLeft size={17} />
                    Back to Dashboard
                </button>

            </div>

        </div>
    );
};

export default ComingSoon;
