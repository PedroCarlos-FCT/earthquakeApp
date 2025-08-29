import { doc, setDoc, getDoc, collection, getDocs, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase';

export const USER_ROLES = {
  VIEWER: 'viewer',
  ADMIN: 'admin'
};


export const saveUser = async (email, userData) => {
  if (!email || typeof email !== 'string') {
    console.error('Email must be a non-empty string');
  }
  if (!userData || typeof userData !== 'object') {
    console.error('User data must be an object');
  }
  if (!userData.email || typeof userData.email !== 'string') {
    console.error('User data must include email');
  }
  if (!userData.role || typeof userData.role !== 'string') {
    console.error('User data must include role');
  }
  if (!Object.values(USER_ROLES).includes(userData.role)) {
    console.error(`Invalid role: ${userData.role}`);
  }

  try {
    const userDoc = {
      email: userData.email,
      role: userData.role,
      displayName: userData.displayName || null,
      createdAt: userData.createdAt || new Date(),
      updatedAt: new Date()
    };

    const userRef = doc(db, 'users', email);
    await setDoc(userRef, userDoc);

    console.log('User saved to Firestore successfully:', email);
  } catch (error) {
    console.error('Error saving user to Firestore:', error);
    throw new Error(`Failed to save user: ${error.message}`);
  }
};


export const getUserByEmail = async (email) => {
  if (!email || typeof email !== 'string') {
    console.error('Email must be a non-empty string');
  }

  try {
    const userRef = doc(db, 'users', email);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      const userData = userSnap.data();
      console.log('User retrieved from Firestore:', email);

      if (!userData.email) {
        console.error('Retrieved user data must include email');
      }
      if (!userData.role) {
        console.error('Retrieved user data must include role');
      }
      if (!Object.values(USER_ROLES).includes(userData.role)) {
        console.error(`Invalid role in stored data: ${userData.role}`);
      }

      return {
        email: userData.email,
        role: userData.role,
        displayName: userData.displayName || null,
        createdAt: userData.createdAt?.toDate() || null,
        updatedAt: userData.updatedAt?.toDate() || null
      };
    } else {
      console.log('User not found in Firestore:', email);
      return null;
    }
  } catch (error) {
    console.error('Error retrieving user from Firestore:', error);
    throw new Error(`Failed to retrieve user: ${error.message}`);
  }
};

export const getAllUsers = async () => {
  try {
    const usersRef = collection(db, 'users');
    const querySnapshot = await getDocs(usersRef);
    const users = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));
    return users;
  } catch (error) {
    console.error('Error retrieving all users from Firestore:', error);
    throw new Error(`Failed to retrieve all users: ${error.message}`);
  }
};

export const updateUserRole = async (email, newRole) => {
  if (!email || typeof email !== 'string') {
    console.error('Email must be a non-empty string');
    throw new Error('Email must be a non-empty string');
  }
  if (!newRole || typeof newRole !== 'string') {
    console.error('Role must be a non-empty string');
    throw new Error('Role must be a non-empty string');
  }
  if (!Object.values(USER_ROLES).includes(newRole)) {
    console.error(`Invalid role: ${newRole}`);
    throw new Error(`Invalid role: ${newRole}`);
  }

  try {
    const userRef = doc(db, 'users', email);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      throw new Error('User not found');
    }

    await setDoc(userRef, {
      ...userSnap.data(),
      role: newRole,
      updatedAt: new Date()
    });

    console.log('User role updated successfully:', email, 'to', newRole);
    return true;
  } catch (error) {
    console.error('Error updating user role:', error);
    throw new Error(`Failed to update user role: ${error.message}`);
  }
};



