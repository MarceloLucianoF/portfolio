import { ImageResponse } from "@vercel/og";
import { profile } from "../src/data/profile.js";

export const config = { runtime: "edge" };

// Imagem de compartilhamento (1200 × 630). Cor chapada, sem gradiente:
// o cargo em tamanho grande, o nome e as quatro tecnologias principais.
// Fontes Chivo (licença OFL) embutidas, as mesmas da página.
const black = fetch(new URL("./_fonts/Chivo-900.ttf", import.meta.url)).then((r) => r.arrayBuffer());
const bold = fetch(new URL("./_fonts/Chivo-700.ttf", import.meta.url)).then((r) => r.arrayBuffer());

export default async function handler() {
  const [b900, b700] = await Promise.all([black, bold]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0b0e14",
          color: "#eef1f6",
          fontFamily: "Chivo",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 30, fontWeight: 700 }}>
          <div style={{ display: "flex" }}>
            Marcelo<span style={{ color: "#7aa2ff" }}>.dev</span>
          </div>
          <div style={{ display: "flex", color: "#a3adbd", fontSize: 26 }}>{profile.location}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 138, fontWeight: 900, lineHeight: 0.88, letterSpacing: -7, textTransform: "uppercase" }}>
            Analista
          </div>
          <div style={{ fontSize: 138, fontWeight: 900, lineHeight: 0.88, letterSpacing: -7, textTransform: "uppercase" }}>
            de Sistemas
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 38, fontWeight: 700 }}>{profile.name}</div>
            <div style={{ fontSize: 28, color: "#a3adbd", marginTop: 8 }}>{profile.stack.join(" · ")}</div>
          </div>
          <div style={{ display: "flex", width: 120, height: 18, background: "#1248c8" }} />
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Chivo", data: b900, weight: 900, style: "normal" },
        { name: "Chivo", data: b700, weight: 700, style: "normal" },
      ],
    }
  );
}
