import { ImageResponse } from "next/og";

export const alt = "WebFixDesk — Next.js Repair Sprint";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        color: "#101113",
        background: "#f4f4f1",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 58,
            height: 58,
            borderRadius: 10,
            color: "white",
            background: "#101113",
            fontSize: 18,
            fontWeight: 700,
          }}
        >
          WF
        </div>
        <div style={{ fontSize: 30, fontWeight: 700 }}>WebFixDesk</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            color: "#2557d6",
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          Next.js Repair Sprint
        </div>
        <div
          style={{
            display: "flex",
            maxWidth: 1000,
            fontSize: 68,
            lineHeight: 1.02,
            fontWeight: 700,
            letterSpacing: -3,
          }}
        >
          Fix broken forms and API flows in 48–72 hours.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: 24,
          borderTop: "2px solid #d9dad6",
          color: "#62656b",
          fontSize: 19,
        }}
      >
        <span>Fixed scope · Regression tested · Review-ready</span>
        <span style={{ color: "#2557d6", fontWeight: 700 }}>webfixdesk.com</span>
      </div>
    </div>,
    size,
  );
}
