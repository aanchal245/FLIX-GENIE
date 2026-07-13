// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth as firebaseGetAuth, createUserWithEmailAndPassword as fbCreateUser, signInWithEmailAndPassword as fbSignIn, updateProfile as fbUpdateProfile, onAuthStateChanged as fbOnAuthStateChanged, signOut as fbSignOut, } from "firebase/auth";
import { FIREBASE_KEY } from "./constants";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: FIREBASE_KEY,
  authDomain: "flixgpt-5ac0a.firebaseapp.com",
  projectId: "flixgpt-5ac0a",
  storageBucket: "flixgpt-5ac0a.firebasestorage.app",
  messagingSenderId: "1080391996164",
  appId: "1:1080391996164:web:efab1bbe0a0cdcea457651",
  measurementId: "G-R7WNBVPHF4"
};

let app = null;
let auth = null;

if (FIREBASE_KEY) {
  app = initializeApp(firebaseConfig);
  getAnalytics(app);
  auth = firebaseGetAuth(app);
} else {
  console.info(
    "Firebase config missing — running with local mock auth. To enable real auth, set REACT_APP_FIREBASE_KEY in .env."
  );
}

// --- Mock auth implementation for local development when Firebase is not configured ---
const mockState = {
  user: null,
  listeners: [],
};

const generateUid = () => `mock_${Math.random().toString(36).slice(2, 9)}`;

const mockCreateUserWithEmailAndPassword = async (authArg, email, password) => {
  const user = {
    uid: generateUid(),
    email,
    displayName: null,
    photoURL: null,
  };
  mockState.user = user;
  // notify listeners
  mockState.listeners.forEach((cb) => cb(user));
  return { user };
};

const mockSignInWithEmailAndPassword = async (authArg, email, password) => {
  if (mockState.user && mockState.user.email === email) {
    return { user: mockState.user };
  }
  // simple behavior: sign in fails if no matching mock user
  const err = new Error("auth/user-not-found");
  err.code = "auth/user-not-found";
  throw err;
};

const mockUpdateProfile = async (user, { displayName, photoURL }) => {
  if (!mockState.user) throw new Error('No mock user');
  mockState.user.displayName = displayName || mockState.user.displayName;
  mockState.user.photoURL = photoURL || mockState.user.photoURL;
  return Promise.resolve();
};

const mockOnAuthStateChanged = (authArg, callback) => {
  // call immediately with current user
  callback(mockState.user);
  mockState.listeners.push(callback);
  return () => {
    mockState.listeners = mockState.listeners.filter((cb) => cb !== callback);
  };
};

const mockSignOut = async (authArg) => {
  mockState.user = null;
  mockState.listeners.forEach((cb) => cb(null));
  return Promise.resolve();
};

// Export wrappers that delegate to real Firebase when available, otherwise to mocks
const createUserWithEmailAndPassword = FIREBASE_KEY ? fbCreateUser : mockCreateUserWithEmailAndPassword;
const signInWithEmailAndPassword = FIREBASE_KEY ? fbSignIn : mockSignInWithEmailAndPassword;
const updateProfile = FIREBASE_KEY ? fbUpdateProfile : mockUpdateProfile;
const onAuthStateChanged = FIREBASE_KEY ? fbOnAuthStateChanged : mockOnAuthStateChanged;
const signOut = FIREBASE_KEY ? fbSignOut : mockSignOut;

export {
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  onAuthStateChanged,
  signOut,
};