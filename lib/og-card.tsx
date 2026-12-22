import { ImageResponse } from "next/og"

export const ogSize = {
  width: 1200,
  height: 630,
}

const desk = "#bdc5af"
const ink = "#18222a"
const stamp = "#1c3fb8"

interface OgCardProps {
  label: string
  eyebrow: string
  title: string
  /** Paper colour of the carbon copies behind the sheet. */
  colour?: string
}

interface SlipProps {
  colour: string
  turn: number
  left: number
  top: number
}

function Slip({ colour, turn, left, top }: SlipProps) {
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width: 1020,
        height: 500,
        backgroundColor: colour,
        transform: `rotate(${turn}deg)`,
        boxShadow: "0 18px 40px rgba(31,36,25,0.35)",
      }}
    />
  )
}

/** Shared social image: a sheet of paper on the desk. */
export function renderOgCard({ label, eyebrow, title, colour }: OgCardProps): ImageResponse {
  const titleSize = title.length > 70 ? 56 : title.length > 45 ? 66 : 78
  const copies = colour ? [colour, colour] : ["#f3a5b4", "#f7dc62"]

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden", backgroundColor: desk, color: ink }}>
        <Slip colour={copies[0]} turn={-3.4} left={70} top={74} />
        <Slip colour={copies[1]} turn={2.6} left={108} top={62} />
        <div
          style={{
            position: "absolute",
            left: 90,
            top: 60,
            width: 1020,
            height: 510,
            padding: "50px 58px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#fcfcf9",
            boxShadow: "0 18px 40px rgba(31,36,25,0.35)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: -0.8 }}>{label}</div>
            <div
              style={{
                padding: "5px 16px",
                border: `4px solid ${stamp}`,
                borderRadius: 7,
                fontSize: 24,
                fontWeight: 700,
                color: stamp,
                transform: "rotate(3deg)",
              }}
            >
              {eyebrow}
            </div>
          </div>
          <div style={{ fontSize: titleSize, fontWeight: 700, lineHeight: 1.04, letterSpacing: -2.4, maxWidth: 900 }}>{title}</div>
          <div style={{ fontSize: 24, color: "#3d4a50" }}>smartcoretech.co.uk, AI workflow automation for UK and US teams</div>
        </div>
      </div>
    ),
    ogSize,
  )
}
