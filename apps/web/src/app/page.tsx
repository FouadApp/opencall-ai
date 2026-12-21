const channels = ["Web chat", "Voice", "Messaging", "Email", "Workflows"];

export default function Home() {
  return (
    <main className="shell">
      <nav className="nav">
        <a className="brand" href="/">◉ OpenCall AI</a>
        <span className="status">Open-source platform</span>
      </nav>
      <section className="hero">
        <p className="eyebrow">ONE PLATFORM. EVERY CONVERSATION.</p>
        <h1>Build assistants that work <span>everywhere.</span></h1>
        <p className="intro">
          Design, deploy and orchestrate intelligent agents across voice, chat,
          messaging and business workflows. Bring your own models and providers.
        </p>
        <div className="actions">
          <a className="primary" href="https://github.com/FouadApp/opencall-ai">Explore on GitHub ↗</a>
          <a className="secondary" href="http://localhost:8000/docs">API documentation</a>
        </div>
      </section>
      <section className="channels" aria-label="Supported channels">
        {channels.map((channel) => <div className="channel" key={channel}>{channel}</div>)}
      </section>
      <footer>Built in the open · Provider-agnostic · Self-hosted or cloud-ready</footer>
    </main>
  );
}