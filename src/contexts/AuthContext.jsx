import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth';
import { auth } from '../firebase';
import { saveUser, getUserByEmail, USER_ROLES} from '../utils/userFirestore';



const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    console.error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (firebaseUser) {
          setUser(firebaseUser);

          try {
            const userData = await getUserByEmail(firebaseUser.email);

            if (userData) {
              if (!Object.values(USER_ROLES).includes(userData.role)) {
                console.error(`Invalid user role: ${userData.role}`);
              }
              setUserRole(userData.role);
            } else {
              console.warn('User not found in Firestore, assigning default role');
              setUserRole(USER_ROLES.VIEWER);

              try {
                await saveUser(firebaseUser.email, {
                  email: firebaseUser.email,
                  role: USER_ROLES.VIEWER,
                  displayName: firebaseUser.displayName
                });
              } catch (saveError) {
                console.warn('Could not save user to Firestore (possibly blocked):', saveError.message);
              }
            }
          } catch (firestoreError) {
            console.warn('Could not fetch user data from Firestore (possibly blocked):', firestoreError.message);
            setUserRole(USER_ROLES.VIEWER);
            console.log('Continuing with default viewer role due to Firestore connectivity issues');
          }

        } else {
          setUser(null);
          setUserRole(null);
        }
      } catch (error) {
        console.error('Auth state change error:', error);
        setUser(null);
        setUserRole(null);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    if (!email || typeof email !== 'string') {
      console.error('Email must be a non-empty string');
    }
    if (!password || typeof password !== 'string') {
      console.error('Password must be a non-empty string');
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      if (!userCredential.user) {
        console.error('Login failed - no user returned');
      }

      setLoading(false);

      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: error.message };
    } 

  };

  const signup = async (email, password, displayName, role = USER_ROLES.VIEWER) => {
    if (!email || typeof email !== 'string') {
      console.error('Email must be a non-empty string');
    }
    if (!password || typeof password !== 'string') {
      console.error('Password must be a non-empty string');
    }
    if (!displayName || typeof displayName !== 'string') {
      console.error('Display name must be a non-empty string');
    }
    if (!Object.values(USER_ROLES).includes(role)) {
      console.error(`Invalid role: ${role}. Must be one of ${Object.values(USER_ROLES).join(', ')}`);
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      if (!userCredential.user) {
        console.error('Signup failed - no user returned');
      }

      await updateProfile(userCredential.user, { displayName });

      try {
        await saveUser(email, {
          email,
          role,
          displayName,
          createdAt: new Date()
        });
        console.log('User data saved to Firestore successfully');
      } catch (firestoreError) {
        console.warn('Could not save user data to Firestore (possibly blocked):', firestoreError.message);
      }

      setUserRole(role);
      setLoading(false);
      return { success: true };
    } catch (error) {
      console.error('Signup error:', error);
      
      return { success: false};
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUserRole(null);
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      return { success: false, error: error.message };
    }
  };

  const hasRole = (requiredRole) => {
    if (!Object.values(USER_ROLES).includes(requiredRole)) {
      console.error(`Invalid role check: ${requiredRole}`);
    }
    return userRole === requiredRole;
  };


  const isAdmin = () => hasRole(USER_ROLES.ADMIN);
  const isViewer = () => hasRole(USER_ROLES.VIEWER);

  const value = {
    user,
    userRole,
    loading,
    login,
    signup,
    logout,
    hasRole,
    isAdmin,
    isViewer,
    USER_ROLES
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
