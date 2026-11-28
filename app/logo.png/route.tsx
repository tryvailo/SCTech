import { ImageResponse } from "next/og"

export const dynamic = "force-static"

const LOGO_SIZE = 512

/** Raster brand mark for Organization.logo in JSON-LD (search engines need PNG, not SVG). */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#0b0b0d",
          borderRadius: 120,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -70,
            left: -60,
            width: 410,
            height: 410,
            borderRadius: 410,
            backgroundColor: "rgba(18,117,216,0.78)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -70,
            bottom: -80,
            width: 420,
            height: 420,
            borderRadius: 420,
            backgroundColor: "rgba(225,145,54,0.72)",
          }}
        />
        <div style={{ position: "relative", fontSize: 300, fontWeight: 700, color: "#f8fafc" }}>S</div>
      </div>
    ),
    { width: LOGO_SIZE, height: LOGO_SIZE },
  )
}
