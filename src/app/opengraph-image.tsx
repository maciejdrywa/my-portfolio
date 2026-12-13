import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import siteData from "@/data/site";

const JOB_TITLE = "Software Engineer";
const SPECIALIZATION1 = "Full Stack Mobile & Web Development";
const SPECIALIZATION2 = "AI & ML";

// Light theme tokens from globals.css (--background, --foreground, --muted-foreground) as hex
const BACKGROUND = "#ffffff";
const FOREGROUND = "#0a0a0a";
const MUTED = "#737373";

const PHOTO_WIDTH = 480;

export const alt = `${siteData.name} - ${siteData.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// ImageResponse cannot decode WebP, so it uses a pre-cropped JPEG of the portrait
const portrait = await readFile(join(process.cwd(), "src/assets/og-portrait.jpg"));
const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;

export default function Image() {
	return new ImageResponse(
		(
			<div style={{ display: "flex", width: "100%", height: "100%", background: BACKGROUND, color: FOREGROUND }}>
				<div
					style={{
						display: "flex",
						flexDirection: "column",
						justifyContent: "center",
						flex: 1,
						padding: "0 40px 0 72px",
					}}
				>
					{/* Only Geist Regular ships with ImageResponse, so a same-color stroke thickens the glyphs to ~600 weight */}
					<div
						style={{
							fontSize: 88,
							lineHeight: 1.05,
							letterSpacing: -2,
							whiteSpace: "nowrap",
							WebkitTextStroke: `2.5px ${FOREGROUND}`,
						}}
					>
						{siteData.name}
					</div>
					<div style={{ marginTop: 20, fontSize: 44, fontWeight: 400, color: MUTED }}>{JOB_TITLE}</div>
					<div style={{ marginTop: 28, fontSize: 30, fontWeight: 400, color: FOREGROUND }}>{SPECIALIZATION1}</div>
					<div style={{ marginTop: 5, fontSize: 30, fontWeight: 400, color: FOREGROUND }}>{SPECIALIZATION2}</div>
					<div style={{ marginTop: 72, fontSize: 30, fontWeight: 400, color: MUTED }}>
						{new URL(siteData.url).hostname}
					</div>
				</div>

				{/* eslint-disable-next-line @next/next/no-img-element -- next/image is not available inside ImageResponse */}
				<img src={portraitSrc} alt="" width={PHOTO_WIDTH} height={size.height} style={{ objectFit: "cover" }} />
			</div>
		),
		size,
	);
}
