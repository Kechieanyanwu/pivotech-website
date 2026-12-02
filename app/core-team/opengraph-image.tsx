import { ImageResponse } from "next/og";

export const alt = "Build with us — There’s a world of interesting things waiting to be built";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ background: "#16203a", color: "#f4eee1", display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", padding: "68px 82px", position: "relative", width: "100%" }}>
        <div style={{ alignItems: "center", display: "flex", fontSize: 22, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}>
          <span style={{ background: "#2d4bd4", borderRadius: 24, color: "white", display: "flex", fontFamily: "Georgia, serif", fontSize: 30, height: 52, justifyContent: "center", marginRight: 17, paddingTop: 8, width: 52 }}>P</span>
          Pivotech <span style={{ color: "#e2ae63", marginLeft: 15 }}>· Core team</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900, position: "relative" }}>
          <div style={{ color: "#e2ae63", fontFamily: "Georgia, serif", fontSize: 116, letterSpacing: "-0.06em", lineHeight: 0.92 }}>Build with us.</div>
          <div style={{ color: "rgba(244,238,225,0.78)", fontFamily: "Georgia, serif", fontSize: 42, lineHeight: 1.15, marginTop: 28 }}>There’s a world of interesting things waiting to be built.</div>
        </div>
        <div style={{ borderTop: "1px solid rgba(244,238,225,0.25)", color: "rgba(244,238,225,0.62)", display: "flex", fontSize: 19, justifyContent: "space-between", paddingTop: 18 }}>
          <span>I wonder what we could build · There’s a fascinating story here · These people should meet</span>
        </div>
        <div style={{ border: "1px solid rgba(244,238,225,0.12)", borderRadius: "50%", height: 470, position: "absolute", right: -84, top: 74, width: 470 }} />
        <div style={{ border: "1px solid rgba(244,238,225,0.09)", borderRadius: "50%", height: 350, position: "absolute", right: -24, top: 134, width: 350 }} />
        <div style={{ background: "#2d4bd4", border: "1px solid rgba(244,238,225,0.3)", borderRadius: "50%", height: 100, position: "absolute", right: 160, top: 252, width: 100 }} />
      </div>
    ),
    { ...size },
  );
}
