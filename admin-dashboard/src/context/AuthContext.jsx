
import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [admin, setAdmin] = useState(null);
    const [loading, setLoading] = useState(true);

    // Verify saved Admin session
    useEffect(() => {
        const verifyAdmin = async () => {
            const token = localStorage.getItem("adminToken");

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await api.get("/auth/admin/me");

                const user = response.data.user;

                if (user.role !== "admin") {
                    throw new Error("Unauthorized access");
                }

                setAdmin(user);

                localStorage.setItem(
                    "adminDetails",
                    JSON.stringify(user)
                );

            } catch (error) {
                localStorage.removeItem("adminToken");
                localStorage.removeItem("adminDetails");
                setAdmin(null);

            } finally {
                setLoading(false);
            }
        };

        verifyAdmin();
    }, []);

    // Admin Login
    const login = async (email, password) => {
        const response = await api.post(
            "/auth/admin/login",
            { email, password }
        );
        console.log(response)

        const { token, user } = response.data;

        if (!token || user?.role !== "admin") {
            throw new Error("Invalid Admin login response.");
        }

        // Store JWT
        localStorage.setItem("adminToken", token);

        // Store Admin details
        localStorage.setItem(
            "adminDetails",
            JSON.stringify(user)
        );

        setAdmin(user);

        return user;
    };

    // Admin Logout
    const logout = () => {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminDetails");

        setAdmin(null);
    };

    return (
        <AuthContext.Provider
            value={{
                admin,
                loading,
                login,
                logout,
                isAuthenticated: !!admin
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
