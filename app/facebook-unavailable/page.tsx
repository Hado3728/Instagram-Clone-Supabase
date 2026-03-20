export default function FacebookUnavailablePage() {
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
        maxWidth: "400px",
        width: "100%",
      }}>
        {/* Facebook icon */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
          <div style={{
            width: "64px",
            height: "64px",
            borderRadius: "50%",
            background: "#f0f4ff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#1877F2">
              <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.885v2.27h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
            </svg>
          </div>
        </div>

        {/* Warning icon */}
        <div style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          background: "#fff3cd",
          border: "2px solid #ffc107",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 16px",
          fontSize: "20px",
        }}>
          ⚠️
        </div>

        <h1 style={{
          fontSize: "20px",
          fontWeight: "700",
          color: "#262626",
          marginBottom: "10px",
        }}>
          Login with Facebook Unavailable
        </h1>

        <p style={{
          fontSize: "14px",
          color: "#737373",
          lineHeight: "1.6",
          marginBottom: "24px",
        }}>
          This login method is not available right now. Please use your
          username, email, or mobile number to log in instead.
        </p>

        <a
          href="/"
          style={{
            display: "inline-block",
            padding: "10px 28px",
            background: "#0095f6",
            color: "#fff",
            borderRadius: "8px",
            fontWeight: "600",
            fontSize: "14px",
            textDecoration: "none",
            transition: "background 0.15s",
          }}
        >
          Back to Log in
        </a>
      </div>
    </div>
  );
}
