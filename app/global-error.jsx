"use client";

export default function GlobalError({ reset }) {
  return (
    <html>
      <body
        style={{
          background: "#0A0A0B",
          color: "#EDEDE8",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <h2>Something went wrong</h2>
        <button
          onClick={() => reset()}
          style={{
            marginTop: 16,
            padding: "10px 16px",
            border: 0,
            borderRadius: 999,
            background: "#C6F432",
            color: "#0A0A0B",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
