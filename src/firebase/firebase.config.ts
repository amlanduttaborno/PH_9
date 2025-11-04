import { initializeApp, type FirebaseOptions } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'

// Reads Vite env vars: VITE_FIREBASE_API_KEY, VITE_FIREBASE_AUTH_DOMAIN, etc.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

let auth: ReturnType<typeof getAuth> | null = null
let googleProvider: GoogleAuthProvider | null = null
let enabled = false

try {
  if (firebaseConfig.apiKey) {
    const app = initializeApp(firebaseConfig as FirebaseOptions)
    auth = getAuth(app)
    googleProvider = new GoogleAuthProvider()
    enabled = true
  } else {
    // No Firebase config supplied — Firebase remains disabled until you provide env vars.
    // To enable real auth, set VITE_FIREBASE_* env vars and restart the dev server.
    // Example (in .env):
    // VITE_FIREBASE_API_KEY=your_api_key
  }
} catch (err) {
  // If initialization fails, keep enabled=false. App will fall back to the in-memory auth stub.
  // Log the error for debugging.
  console.warn('Firebase initialization failed:', err)
  auth = null
  googleProvider = null
  enabled = false
}

export { auth, googleProvider, enabled }
