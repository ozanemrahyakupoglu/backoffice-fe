import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

interface AuthUser {
    email: string;
    name: string;
    role: string;
}

interface AuthContextType {
    user: AuthUser | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(() => {
        const saved = localStorage.getItem('backoffice_user');
        return saved ? JSON.parse(saved) : null;
    });

    const login = useCallback(async (email: string, _password: string): Promise<boolean> => {
        // TODO: Gerçek API entegrasyonu yapılacak
        // Şimdilik demo amaçlı her giriş kabul ediliyor
        const mockUser: AuthUser = {
            email,
            name: 'Admin',
            role: 'admin',
        };
        setUser(mockUser);
        localStorage.setItem('backoffice_user', JSON.stringify(mockUser));
        return true;
    }, []);

    const logout = useCallback(() => {
        setUser(null);
        localStorage.removeItem('backoffice_user');
    }, []);

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
