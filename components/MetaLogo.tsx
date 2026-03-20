export default function MetaLogo({ size = 20 }: { size?: number }) {
  return (
    <div className="meta-brand" style={{
      display: "flex",
      alignItems: "center",
      gap: "8px",
      opacity: 0.8
    }}>
      {/* Meta Infinity Symbol */}
      <svg
        width={size * 1.5}
        height={size}
        viewBox="0 0 24 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16.5 2C14.5 2 13 3.5 12 5.5C11 3.5 9.5 2 7.5 2C4.5 2 2 4.5 2 7.5C2 10.5 4.5 13 7.5 13C9.5 13 11 11.5 12 9.5C13 11.5 14.5 13 16.5 13C19.5 13 22 10.5 22 7.5C22 4.5 19.5 2 16.5 2ZM7.5 11C5.5 11 4 9.5 4 7.5C4 5.5 5.5 4 7.5 4C8.5 4 9.5 4.5 10.5 6C9.5 7.5 8.5 11 7.5 11ZM16.5 11C15.5 11 14.5 7.5 13.5 6C14.5 4.5 15.5 4 16.5 4C18.5 4 20 5.5 20 7.5C20 9.5 18.5 11 16.5 11Z"
          fill="#0064E0"
        />
      </svg>

      {/* Meta Text */}
      <span style={{
        fontSize: "16px",
        fontWeight: "700",
        color: "#737373",
        letterSpacing: "0.5px",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }}>
        Meta
      </span>
    </div>
  );
}
