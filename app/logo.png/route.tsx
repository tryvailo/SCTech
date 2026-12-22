import { ImageResponse } from "next/og"

export const dynamic = "force-static"

const LOGO_SIZE = 512
/** The same letter as in public/icon.svg. */
const letter =
  "M91.4 136C75.9 136 63.7 132.1 54.8 124.4C52.9 122.8 52.6 120 54.2 118.1L62.1 108.7C63.7 106.8 66.5 106.6 68.4 108.1C74.8 113.2 82.4 115.8 91.2 115.8C99.6 115.8 104.9 113.2 104.9 108.8C104.9 104.1 100.1 102.2 88.9 99.7L78.7 97.4C63.8 94.1 53.4 85.8 53.4 70.4C53.4 53.8 67.7 43.2 89.2 43.2C102.6 43.2 113.7 46.1 122.3 51.9C124.4 53.3 124.9 56.2 123.4 58.2L116.2 68.2C114.8 70.2 112.1 70.7 110 69.5C104 65.8 97.1 64 89.4 64C81.4 64 76.6 66.5 76.6 70.8C76.6 74.9 80.6 76.7 91.1 79.1L101.7 81.5C119.4 85.6 128.7 94.2 128.7 108.3C128.7 125.5 114 136 91.4 136Z"
const slips = ["#fcfcf9", "#f7dc62", "#f3a5b4", "#93c5ea"]

/** Raster brand mark for Organization.logo in JSON-LD (search engines need PNG, not SVG). */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          overflow: "hidden",
          backgroundColor: "#18222a",
          borderRadius: 96,
        }}
      >
        <div style={{ height: 436, display: "flex", alignItems: "center" }}>
          <svg width="260" height="312" viewBox="50 41 82 97">
            <path d={letter} fill="#fcfcf9" />
          </svg>
        </div>
        <div style={{ width: "100%", height: 76, display: "flex" }}>
          {slips.map((colour) => (
            <div key={colour} style={{ flexGrow: 1, height: "100%", backgroundColor: colour }} />
          ))}
        </div>
      </div>
    ),
    { width: LOGO_SIZE, height: LOGO_SIZE },
  )
}
