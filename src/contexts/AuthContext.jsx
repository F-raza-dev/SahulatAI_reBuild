import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for persistent session simulation
        const storedUser = localStorage.getItem('sahaulat_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Simulate login - in real app, verify with backend
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // For now, allow any non-empty credential
                if (email && password) {
                    // Simulate fetching user name (or stored one)
                    // If it's a known user from 'users' DB in localStorage, get that.
                    // For simplicity, we just create a session.
                    const userObj = { email, name: email.split('@')[0] }; // Default name

                    // Check if specific user exists in local 'users_db' (registered)
                    const usersDb = JSON.parse(localStorage.getItem('sahaulat_users_db') || '[]');
                    const found = usersDb.find(u => u.email === email && u.password === password);

                    if (found) {
                        setUser(found);
                        localStorage.setItem('sahaulat_user', JSON.stringify(found));
                        resolve(found);
                    } else {
                        // Allow "guest" or fail? Requirement says "register first".
                        // So we reject if not found in our local DB.
                        reject("Invalid credentials or user not registered.");
                    }
                } else {
                    reject("Email and password required");
                }
            }, 800);
        });
    };

    const register = (name, email, password) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const newUser = { name, email, password }; // Password stored plaintext for demo ONLY.

                const usersDb = JSON.parse(localStorage.getItem('sahaulat_users_db') || '[]');
                usersDb.push(newUser);
                localStorage.setItem('sahaulat_users_db', JSON.stringify(usersDb));

                setUser(newUser);
                localStorage.setItem('sahaulat_user', JSON.stringify(newUser));
                resolve(newUser);
            }, 800);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('sahaulat_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
