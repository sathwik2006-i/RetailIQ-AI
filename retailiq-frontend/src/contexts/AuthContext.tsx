import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import type { ReactNode } from "react";

import {
    login,
    getCurrentUser,
} from "../services/auth.service";

import type {
    LoginRequest,
    User,
} from "../services/auth.service";

interface AuthContextType {
    user: User | null;
    loading: boolean;
    loginUser: (
        credentials: LoginRequest
    ) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<
    AuthContextType | undefined
>(undefined);

export function AuthProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [user, setUser] =
        useState<User | null>(null);

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {
        async function loadUser() {
            const token = localStorage.getItem(
                "access_token"
            );

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const currentUser =
                    await getCurrentUser();

                setUser(currentUser);
            } catch {
                localStorage.removeItem(
                    "access_token"
                );
            } finally {
                setLoading(false);
            }
        }

        loadUser();
    }, []);

    async function loginUser(
        credentials: LoginRequest
    ) {
        const response = await login(
            credentials
        );

        localStorage.setItem(
            "access_token",
            response.access_token
        );

        const currentUser =
            await getCurrentUser();

        setUser(currentUser);
    }

    function logout() {
        localStorage.removeItem(
            "access_token"
        );

        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                loginUser,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        );
    }

    return context;
}