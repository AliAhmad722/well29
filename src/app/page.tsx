export default function Home() {
  return (
    <main>
      <div className="container">
        {/* Name */}
        <h1 className="title">Ali Ahmad</h1>
        <p className="subtitle">🚀 AI Student | Passion for Future Tech</p>

        {/* Floating Cards */}
        <div className="cards">
          <div className="card">
            <h2>🌟 Skills</h2>
            <p>AI, Machine Learning, Next.js, CSS</p>
          </div>
          <div className="card">
            <h2>📚 Learning</h2>
            <p>Exploring Neural Networks & Generative AI</p>
          </div>
          <div className="card">
            <h2>🚀 Vision</h2>
            <p>Building innovative AI-powered solutions</p>
          </div>
        </div>
      </div>
    </main>
  );
}
