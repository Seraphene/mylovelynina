// Firebase configuration using compat version
const firebaseConfig = {
  apiKey: "AIzaSyCbMpnfEPi-OBczQ1GSnTyQxgPd3WcO9fo",
  authDomain: "my-nina-f7853.firebaseapp.com",
  databaseURL: "https://my-nina-f7853-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "my-nina-f7853",
  storageBucket: "my-nina-f7853.firebasestorage.app",
  messagingSenderId: "49937718633",
  appId: "1:49937718633:web:edc22f74c56ad66918f1f8",
  measurementId: "G-9301XPK42K"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const database = firebase.database();
const analytics = firebase.analytics();

// Make available globally
window.firebaseApp = app;
window.firebaseDatabase = database;
window.firebaseAnalytics = analytics;