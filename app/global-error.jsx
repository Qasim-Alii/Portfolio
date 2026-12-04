"use client";

export default function GlobalError({ reset }) {
  return (
    <html>
      <body
        style={{
          background: "#000319",
          color: "#fff",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
        }}
      >
        <h2>Something went wrong</h2>
        <button
          onClick={() => reset()}
          style={{
            marginTop: 16,
            padding: "10px 16px",
            borderRadius: 8,
            border: 0,
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
