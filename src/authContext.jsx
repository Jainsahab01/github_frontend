import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
}

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [currentRepo, setCurrentRepo] = useState(null);
    useEffect(() => {

        const userId = localStorage.getItem('userId');
        const repositoryID = localStorage.getItem('repositoryID');
        if (userId) {
            setCurrentUser(userId);
        }
        if (repositoryID) {
            setCurrentRepo(repositoryID);
        }
    }, []);

    const value = {
        currentUser, setCurrentUser, currentRepo, setCurrentRepo
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}