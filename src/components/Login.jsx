import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase";

export default function Login() {
  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      // App.jsx will automatically detect the login via the auth listener
    } catch (error) {
      console.error("Login failed:", error.message);
      alert("Login failed. Check your console for details.");
    }
  };

  return (
    <div className="glass-card" style={{ textAlign: 'center', maxWidth: '500px', margin: '15vh auto' }}>
      <h1 style={{ marginBottom: '1rem', color: 'var(--accent)' }}>Welcome Back</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
        Sign in to track your daily habits and crush your goals.
      </p>
      
      <button 
        style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
        onClick={handleLogin}
      >
        Sign in with Google
      </button>
    </div>
  );
}
