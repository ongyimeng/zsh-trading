import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#0f766e", alignItems: "center", justifyContent: "center" }}>
        <svg width="135" height="135" viewBox="0 0 32 32">
          <path d="m11 7-7 4 3 6 4-2v11h10V15l4 2 3-6-7-4c-1 4-9 4-10 0Z" fill="#fff" />
        </svg>
      </div>
    ),
    size,
  );
}
