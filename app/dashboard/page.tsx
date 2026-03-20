export default function DashboardPage() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#fafafa",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    }}>
      <div style={{
        textAlign: "center",
        padding: "48px 32px",
        background: "#fff",
        borderRadius: "16px",
        border: "1px solid #dbdbdb",
        maxWidth: "420px",
        width: "100%",
      }}>
        {/* Instagram gradient logo */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "16px" }}>
          <svg width="52" height="52" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="ig-grad-d" cx="30%" cy="107%" r="130%">
                <stop offset="0%" stopColor="#fdf497" />
                <stop offset="10%" stopColor="#fdf497" />
                <stop offset="30%" stopColor="#fd5949" />
                <stop offset="60%" stopColor="#d6249f" />
                <stop offset="90%" stopColor="#285AEB" />
              </radialGradient>
            </defs>
            <rect x="5" y="5" width="90" height="90" rx="27" ry="27" fill="url(#ig-grad-d)" />
            <rect x="20" y="20" width="60" height="60" rx="16" ry="16" fill="none" stroke="white" strokeWidth="6" />
            <circle cx="50" cy="50" r="15" fill="none" stroke="white" strokeWidth="6" />
            <circle cx="72" cy="28" r="4" fill="white" />
          </svg>
        </div>
        <h1 style={{ fontSize: "22px", fontWeight: "700", color: "#262626", marginBottom: "8px" }}>
          Welcome back! 🎉
        </h1>
        <p style={{ fontSize: "15px", color: "#737373", lineHeight: "1.5" }}>
          You are now logged in to Instagram.
        </p>
        <a
          href="/"
          style={{
            display: "inline-block",
            marginTop: "24px",
            padding: "10px 24px",
            background: "#0095f6",
            color: "#fff",
            borderRadius: "8px",
            fontWeight: "600",
            fontSize: "14px",
            textDecoration: "none",
          }}
        >
          Back to Log in
        </a>
      </div>
    </div>
  );
}
