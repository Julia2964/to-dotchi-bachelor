import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '../firebaseConfig';

interface AuthContextType {
    currentUser: User | null; //currently logged-in user or null (if not logged in)
    loading: boolean; //indicates if auth state still being determined
}

//Creates new Context for authentication with default values
const AuthContext = createContext<AuthContextType>({ currentUser: null, loading: true });

/**
 * Custom hock to access authentication context.
 * Allows components to use currentUser and loading
 */
export const useAuth = () => useContext(AuthContext);

/**
 * AuthProvider component wraps app and manages Firebase authentication state
 *
 * Lists to Firebase's onAuthStateChanged to detect login/logout changes.
 * - Sets currentUser if logged in
 * - Sets loading to false when auth state has been resolved
 *
 * Returns context provider that makes currentUser and loading state available to any components children via useAuth()
 *
 * @param children: components to use this methode
 */
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user);
            setLoading(false);
        });

        //unsubscribe from Listener when components unmounts
        return () => unsubscribe();
    }, []);

    //Provide auth context to children
    return (
        <AuthContext.Provider value={{ currentUser, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
