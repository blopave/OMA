import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#1B1815",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg
          width="120"
          height="120"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 78 26 a 36 38 -8 1 1 -42 -6"
            fill="none"
            stroke="#F4EFE6"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      </div>
    ),
    { ...size },
  );
}
