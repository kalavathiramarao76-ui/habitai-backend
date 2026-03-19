export default function Home() {
  return (
    <main style={{ fontFamily: 'system-ui', maxWidth: 600, margin: '0 auto', padding: '40px 20px', textAlign: 'center' }}>
      <h1 style={{ fontSize: 48, marginBottom: 8 }}>🧠</h1>
      <h1 style={{ fontSize: 32, fontWeight: 800 }}>HabitAI</h1>
      <p style={{ color: '#666', marginBottom: 32 }}>AI-Powered Habit Coach & Streak Tracker</p>
      <div style={{ background: '#f5f5f5', borderRadius: 16, padding: 24, textAlign: 'left' }}>
        <h3>API Endpoints:</h3>
        <p><code>POST /api/coach</code> — AI coaching advice</p>
        <p><code>POST /api/subscribe</code> — Subscription validation</p>
      </div>
      <p style={{ marginTop: 32, color: '#999', fontSize: 14 }}>Download on the App Store & Google Play (coming soon)</p>
    </main>
  );
}
