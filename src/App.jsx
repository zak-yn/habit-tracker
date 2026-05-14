import './index.css';

// This is a React Component.
// A component is just a JavaScript function that returns UI (HTML-like syntax called JSX).
function App() {
  // Everything inside the 'return' is what gets rendered to the screen.
  // Note: we use 'className' instead of 'class' in JSX!
  return (
    <div className="app-container">
      <div className="glass-card" style={{ textAlign: 'center', marginTop: '15vh', maxWidth: '600px', margin: '15vh auto' }}>
        <h1 style={{ marginBottom: '1rem', color: 'var(--accent)' }}>Daily Habit Tracker</h1>
        
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: '1.6' }}>
          Welcome to your new habit tracking journey. 
          Build better habits, one day at a time.
        </p>
        
        <button onClick={() => alert('Button clicked! Soon this will be a Login button.')}>
          Get Started
        </button>
      </div>
    </div>
  );
}

// We export this component so it can be used in main.jsx to render our app.
export default App;
