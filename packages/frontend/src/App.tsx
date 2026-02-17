import { useState } from 'react';
import './App.css';

function App() {
  const [inputValue, setInputValue] = useState('');

  const categories = [
    '🤖 Agent', '🌐 Website', '📊 Slide', '📄 Document',
    '🖼️ Image', '🎵 Audio', '🎬 Video', '✂️ Clip', '💬 Chat'
  ];

  const examples = [
    { color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', icon: '💻' },
    { color: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)', icon: '📊' },
    { color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', icon: '📦' },
    { color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', icon: '🔗' },
    { color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', icon: '⚡' },
    { color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', icon: '🛡️' },
    { color: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)', icon: '💾' },
    { color: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)', icon: '🔒' },
    { color: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)', icon: '🎯' },
    { color: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)', icon: '⚙️' },
  ];

  return (
    <div className="app">
      <header className="header">
        <div className="logo">VIFE</div>
        <div className="header-right">
          <button className="lang-btn">🌐 English</button>
          <button className="sign-in-btn">Sign In</button>
        </div>
      </header>

      <main className="main">
        <h1 className="title">Transform your vision into reality with AI</h1>

        <div className="categories">
          {categories.map((cat, i) => (
            <button key={i} className={`category-btn ${i === 0 ? 'active' : ''}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="input-container">
          <input
            type="text"
            placeholder="Describe the task you want the agent to perform..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="task-input"
          />
          <div className="input-actions">
            <button className="attach-btn">📎 Attach</button>
            <button className="send-btn">Send ✨</button>
          </div>
        </div>

        <section className="examples-section">
          <h2 className="examples-title">Try these automation examples</h2>
          <div className="examples-grid">
            {examples.map((example, i) => (
              <div
                key={i}
                className="example-card"
                style={{ background: example.color }}
              >
                <span className="example-icon">{example.icon}</span>
              </div>
            ))}
          </div>
        </section>

        <footer className="footer">
          <p>VIFE can make mistakes. Verify important information.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
