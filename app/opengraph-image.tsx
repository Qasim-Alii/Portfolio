import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Qasim Ali — Full-Stack JavaScript & AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0A0B",
          color: "#EDEDE8",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, letterSpacing: 4, color: "#A3A39D" }}>
          <div style={{ width: 12, height: 12, borderRadius: 999, background: "#C6F432" }} />
          AVAILABLE FOR WORK — KARACHI, PK
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 170, fontWeight: 700, letterSpacing: -9, lineHeight: 0.9 }}>Qasim Ali</div>
          <div style={{ display: "flex", fontSize: 40, marginTop: 28, color: "#A3A39D" }}>
            Full-stack engineer building&nbsp;<span style={{ color: "#C6F432" }}>intelligent</span>&nbsp;products
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 3, color: "#6E6E69" }}>
          RAG · MCP · AGENTS · MERN · NEXT.JS · TYPESCRIPT
        </div>
      </div>
    ),
    size
  );
}
