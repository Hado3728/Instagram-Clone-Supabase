export default function ForgotPasswordPage() {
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
        maxWidth: "380px",
        width: "100%",
      }}>
        <div style={{ fontSize: "40px", marginBottom: "16px" }}>🔒</div>
        <h1 style={{ fontSize: "18px", fontWeight: "700", color: "#262626", marginBottom: "8px" }}>
          Trouble logging in?
        </h1>
        <p style={{ fontSize: "14px", color: "#737373", lineHeight: "1.6", marginBottom: "24px" }}>
          Enter your email, phone, or username and we'll send you a link to get back into your account.
        </p>
        <input
          type="text"
          placeholder="Email, phone, or username"
          style={{
            width: "100%",
            padding: "10px 12px",
            border: "1px solid #dbdbdb",
            borderRadius: "8px",
            fontSize: "14px",
            marginBottom: "12px",
            outline: "none",
          }}
        />
        <button
          style={{
            width: "100%",
            padding: "10px",
            background: "#0095f6",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontWeight: "600",
            fontSize: "14px",
            cursor: "pointer",
            marginBottom: "16px",
          }}
        >
          Send login link
        </button>
        <a href="/" style={{ fontSize: "14px", color: "#0095f6", textDecoration: "none", fontWeight: "600" }}>
          Back to login
        </a>
      </div>
    </div>
  );
}
