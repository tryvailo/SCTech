import { ImageResponse } from "next/og"
import { BrandMark } from "@/components/site/brand-mark"

export const dynamic = "force-static"

const LOGO_SIZE = 512

/** Raster brand mark for Organization.logo in JSON-LD (search engines need PNG, not SVG). */
export function GET() {
  return new ImageResponse(<BrandMark size={LOGO_SIZE} />, { width: LOGO_SIZE, height: LOGO_SIZE })
}
