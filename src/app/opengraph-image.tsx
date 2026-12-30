import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name}, ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#047857", color: "#fff" }}>
        <div style={{ display: "flex", fontSize: 40 }}>{profile.name}</div>
        <div style={{ display: "flex", fontSize: 84, lineHeight: 1.02, letterSpacing: -3 }}>{profile.headline}</div>
        <div style={{ display: "flex", fontSize: 32 }}>{profile.subheadline}</div>
      </div>
    ),
    size,
  );
}
