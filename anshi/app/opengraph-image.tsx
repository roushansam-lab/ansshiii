import { ImageResponse } from "next/og";
export const alt = "Anshi Makeup Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OgImage() {
  return new ImageResponse(
    (<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#F8F4ED,#E8DCCB)", color: "#29231F", fontFamily: "Georgia, serif" }}>
      <div style={{ fontSize: 28, letterSpacing: 12, color: "#7F6232", textTransform: "uppercase", display: "flex" }}>Makeup Studio</div>
      <div style={{ fontSize: 150, marginTop: 10, display: "flex" }}>Anshi</div>
      <div style={{ fontSize: 30, marginTop: 20, color: "#A88756", display: "flex" }}>Bridal · Celebrity · Occasion Makeup Artistry</div>
    </div>), size);
}
