
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowRight,
    ShieldCheck
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import logo from "../../assets/jc logo.avif";

import "./Login.css";

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            await login(email, password);

navigate("/admin-dashboard", { replace: true });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to login. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            {/* Decorative Background */}
            {/* <div className="login-decoration decoration-one"></div> */}
            <div className="login-decoration decoration-two"></div>
            {/* <div className="login-decoration decoration-three"></div> */}

            <div className="login-wrapper">

                {/* Brand Section */}
                <div className="login-brand-section">

                    <div className="logo-container">
                        <img
                            src={logo}
                            alt="Jabitas Choice Logo"
                            className="login-logo"
                        />
                    </div>

                    <h1>
                        Jabita's <span>Choice</span>
                    </h1>

                    <div className="brand-divider">
                        <span></span>
                        <span className="divider-star">✦</span>
                        <span></span>
                    </div>

                    <p className="brand-description">
                        Elegance in Every Choice
                    </p>

                </div>

                {/* Login Card */}
                <div className="login-card">

                    <div className="login-card-header">

                        <div className="admin-icon">
                            <ShieldCheck size={25} />
                        </div>

                        <span className="admin-label">
                            ADMINISTRATOR PORTAL
                        </span>

                        <h2>Welcome Back!</h2>

                        <p>
                            Sign in to manage your store
                            and explore your dashboard.
                        </p>

                    </div>

                    <form onSubmit={handleLogin}>

                        {/* Email */}
                        <div className="form-group">

                            <label htmlFor="email">
                                Email Address
                            </label>

                            <div className="login-input">
                                <Mail size={19} />

                                <input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your admin email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                    required
                                />
                            </div>

                        </div>

                        {/* Password */}
                        <div className="form-group">

                            <label htmlFor="password">
                                Password
                            </label>

                            <div className="login-input">
                                <LockKeyhole size={19} />

                                <input
                                    id="password"
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    aria-label={
                                        showPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                >
                                    {showPassword
                                        ? <EyeOff size={19} />
                                        : <Eye size={19} />
                                    }
                                </button>

                            </div>

                        </div>

                        {/* Error */}
                        {error && (
                            <div className="login-error">
                                {error}
                            </div>
                        )}

                        {/* Login Button */}
                        <button
                            type="submit"
                            className="login-button"
                            disabled={loading}
                        >
                            <span>
                                {loading
                                    ? "Authenticating..."
                                    : "Sign In"}
                            </span>

                            {!loading && (
                                <ArrowRight size={19} />
                            )}
                        </button>

                    </form>

                    <div className="secure-login">
                        <ShieldCheck size={15} />
                        <span>Secure Administrator Access</span>
                    </div>

                </div>

                {/* Footer */}
                <div className="login-footer">
                    <span>
                        © 2026 Jabita's Choice.
                        All Rights Reserved.
                    </span>
                    <span className="footer-decoration">
                        Crafted with Elegance
                    </span>
                </div>

            </div>

        </div>
    );
};

export default Login;
