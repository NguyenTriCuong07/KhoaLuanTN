import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiClient, setToken } from "../api/client.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem("tvugym_token");
        if (!stored) {
            setIsReady(true);
            return;
        }
        setToken(stored);
        apiClient
            .getMe()
            .then((profile) => {
                setUser(profile);
            })
            .catch(() => {
                setToken(null);
            })
            .finally(() => {
                setIsReady(true);
            });
    }, []);

    const login = async (username, password) => {
        const data = await apiClient.login({ username, password });
        setToken(data.accessToken);
        setUser(data.user);
        return data.user;
    };

    const register = async (username, password) => {
        const data = await apiClient.register({ username, password });
        setToken(data.accessToken);
        setUser(data.user);
        return data.user;
    };

    const logout = () => {
        setToken(null);
        setUser(null);
    };

    const value = useMemo(
        () => ({
            user,
            isReady,
            login,
            register,
            logout,
        }),
        [user, isReady]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth phải được dùng bên trong AuthProvider");
    }
    return context;
}
