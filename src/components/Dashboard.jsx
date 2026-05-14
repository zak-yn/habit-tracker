import { useState } from 'react';
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function Dashboard({ user }) {
  const [habits, setHabits] = useState([
    { id: 1, text: 'Drink 2L of water', done: false },
    { id: 2, text: 'Read 10 pages', done: true }
  ]);
  const [newHabit, setNewHabit] = useState('');

  const handleLogout = () => signOut(auth);

  const addHabit = () => {
    if (newHabit.trim() === '') return;
    const habit = { id: Date.now(), text: newHabit, done: false };
    setHabits([...habits, habit]);
    setNewHabit('');
  };

  const toggleHabit = (id) => {
    setHabits(habits.map(h => h.id === id ? { ...h, done: !h.done } : h));
  };

  return (
    <div className="glass-card" style={{ maxWidth: '800px', margin: '10vh auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ color: 'var(--accent)' }}>My Habits</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Welcome, {user.displayName}</p>
        </div>
        <button onClick={handleLogout} style={{ backgroundColor: 'transparent', border: '1px solid var(--primary)', color: 'var(--primary)', padding: '0.5rem 1rem' }}>
          Logout
        </button>
      </div>

      <div className="input-group">
        <input 
          type="text" 
          placeholder="Add a new habit..." 
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addHabit()}
        />
        <button onClick={addHabit}>Add</button>
      </div>

      <ul className="habit-list">
        {habits.map(habit => (
          <li key={habit.id} className="habit-item">
            <span style={{ textDecoration: habit.done ? 'line-through' : 'none', color: habit.done ? 'var(--text-muted)' : 'var(--text-main)' }}>
              {habit.text}
            </span>
            <button 
              onClick={() => toggleHabit(habit.id)}
              style={{ padding: '0.5rem', backgroundColor: habit.done ? 'var(--surface-hover)' : 'var(--primary)' }}
            >
              {habit.done ? 'Undo' : 'Complete'}
            </button>
          </li>
        ))}
        {habits.length === 0 && <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No habits yet. Add one above!</p>}
      </ul>
    </div>
  );
}
