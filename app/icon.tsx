import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 14, border: "3px solid #1687ff", background: "#0b0e13", color: "#f7f9fc", fontSize: 29, fontWeight: 900, letterSpacing: -3 }}>RB</div>,
    size,
  );
}
