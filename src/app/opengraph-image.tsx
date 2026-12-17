import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "flex-end",
        background:
          "linear-gradient(135deg, #0B0A0D 0%, #151319 55%, #FF2D7A 150%)",
        color: "#F7F3F5",
        padding: 72,
      }}
    >
      <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: "-0.04em" }}>
        ATELIER
      </div>
    </div>,
    size,
  );
}
