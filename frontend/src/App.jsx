import CodeAnalyzer from "./codeanalyzer.jsx";
import Memory from "./memory";
import Algorithm from "./Algorithm";
import { useState } from "react";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("dashboard");

  const modules = [
    {
      id: "algorithm",
      icon: "⚙",
      title: "Algorithm Visualizer",
      description:
        "Visualize sorting, searching and other algorithms step by step.",
      button: "Explore Algorithms"
    },
    {
      id: "analyzer",
      icon: "⌘",
      title: "Code Analyzer",
      description:
        "Analyze your code for time complexity, space complexity and optimization.",
      button: "Analyze Code"
    },
    {
      id: "memory",
      icon: "▦",
      title: "Memory Visualizer",
      description:
        "Understand how arrays, stacks, queues and linked lists work internally.",
      button: "Explore Memory"
    }
  ];

  return (
    <div className="app-container">

      <aside className="sidebar">
        <h2 className="logo">Algo<span>Vision</span></h2>

        <p className="menu-heading">MAIN MENU</p>

        <nav>
          {[
            ["dashboard", "⌂ Dashboard"],
            ["algorithm", "⚙ Algorithm Visualizer"],
            ["analyzer", "⌘ Code Analyzer"],
            ["memory", "▦ Memory Visualizer"]
          ].map(([id, label]) => (
            <button
              key={id}
              className={`nav-link ${activePage === id ? "active" : ""}`}
              onClick={() => setActivePage(id)}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <p>Learn DSA visually.</p>
          <small>Understand • Analyze • Optimize</small>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <p className="welcome">WELCOME TO ALGOVISION</p>
            <h1>DSA Learning Dashboard</h1>
          </div>
          <div className="profile">AV</div>
        </header>

        {activePage === "dashboard" && (
          <>
            <section className="hero">
              <div>
                <p className="hero-tag">
                  YOUR INTERACTIVE DSA COMPANION
                </p>

                <h2>
                  Master Data Structures
                  <br />& Algorithms Visually.
                </h2>

                <p className="hero-description">
                  Visualize algorithms, analyze your code and understand
                  how data structures work in memory.
                </p>

                <button
                  className="primary-btn"
                  onClick={() => setActivePage("algorithm")}
                >
                  Explore Algorithms →
                </button>
              </div>

              <div className="hero-symbol">{"{ }"}</div>
            </section>

            <div className="section-heading">
              <h2>Explore Our Modules</h2>
              <p>Choose how you want to learn today.</p>
            </div>

            <div className="module-grid">
              {modules.map((module) => (
                <div className="module-card" key={module.id}>
                  <div className="module-icon">{module.icon}</div>
                  <h3>{module.title}</h3>
                  <p>{module.description}</p>

                  <button
                    className="module-btn"
                    onClick={() => setActivePage(module.id)}
                  >
                    {module.button} →
                  </button>
                </div>
              ))}
            </div>

            <div className="bottom-note">
              <h3>Why AlgoVision?</h3>
              <p>
                Don't just learn algorithms. See how they work,
                understand their complexity and explore their
                internal memory operations.
              </p>
            </div>
          </>
        )}

        {activePage === "algorithm" && <Algorithm />}

        {activePage === "analyzer" && <CodeAnalyzer />}

        {activePage === "memory" && <Memory />}

      </main>
    </div>
  );
}

export default App;
