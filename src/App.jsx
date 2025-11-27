import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <div className="header">
        <h1>🚀 My Vite React App</h1>
        <p>Built with Vite + React</p>
      </div>
      
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          Count is: {count}
        </button>
        <p>
          Click the button to increase the counter
        </p>
      </div>

      <div className="features">
        <h2>✨ Features</h2>
        <div className="feature-grid">
          <div className="feature">
            <h3>⚡ Fast</h3>
            <p>Vite provides instant server start</p>
          </div>
          <div className="feature">
            <h3>🔥 HMR</h3>
            <p>Hot Module Replacement for smooth development</p>
          </div>
          <div className="feature">
            <h3>📦 Optimized</h3>
            <p>Optimized build for production</p>
          </div>
        </div>
      </div>

      <footer>
        <p>Edit <code>src/App.jsx</code> and save to test HMR</p>
      </footer>
    </div>
  )
}

export default App