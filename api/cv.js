/* global Buffer */
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { profile } from "../src/data/profile.js";

// Currículo em PDF gerado na hora a partir da mesma fonte de dados da página.
// Texto real (selecionável), em uma coluna, para leitura por sistemas de recrutamento.

const A4 = [595.28, 841.89];
const MARGIN = 50;
const INK = rgb(0.04, 0.05, 0.08);
const SOFT = rgb(0.32, 0.36, 0.42);
const ACCENT = rgb(0.071, 0.282, 0.784);

const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export async function buildCv(data = profile) {
  const pdf = await PDFDocument.create();
  pdf.setTitle(`Currículo - ${data.name}`);
  pdf.setAuthor(data.name);
  pdf.setSubject(data.headline);
  pdf.setLanguage("pt-BR");

  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);

  let page = pdf.addPage(A4);
  const { width, height } = page.getSize();
  const maxW = width - MARGIN * 2;
  let y = height - MARGIN;

  const space = (n) => {
    if (y - n < MARGIN) {
      page = pdf.addPage(A4);
      y = height - MARGIN;
    }
  };

  // Quebra pela largura real do texto, não por número de caracteres.
  const lines = (t, f, size, w) => {
    const out = [];
    let line = "";
    for (const word of String(t || "").split(/\s+/).filter(Boolean)) {
      const test = line ? `${line} ${word}` : word;
      if (line && f.widthOfTextAtSize(test, size) > w) {
        out.push(line);
        line = word;
      } else line = test;
    }
    if (line) out.push(line);
    return out;
  };

  const text = (t, { size = 10, f = font, color = INK, x = MARGIN, w = maxW, gap = 4 } = {}) => {
    for (const ln of lines(t, f, size, w - (x - MARGIN))) {
      space(size + gap);
      page.drawText(ln, { x, y: y - size, size, font: f, color });
      y -= size + gap;
    }
  };

  const right = (t, size = 9) => {
    page.drawText(t, { x: width - MARGIN - font.widthOfTextAtSize(t, size), y: y - size, size, font, color: SOFT });
  };

  const section = (title) => {
    y -= 12;
    space(44);
    page.drawRectangle({ x: MARGIN, y: y - 12, width: 4, height: 12, color: ACCENT });
    page.drawText(title, { x: MARGIN + 10, y: y - 11, size: 11.5, font: bold, color: INK });
    y -= 22;
  };

  // Cabeçalho
  text(data.name, { size: 22, f: bold, gap: 6 });
  text(data.headline, { size: 11.5, f: bold, color: ACCENT, gap: 6 });
  text(`${data.location} · ${data.email}`, { size: 9.5, color: SOFT });
  text(`${bare(data.links.site)} · ${bare(data.links.linkedin)} · ${bare(data.links.github)}`, { size: 9.5, color: SOFT });

  section("Resumo");
  text(data.summary, { gap: 4.5 });

  section("Experiência");
  for (const c of data.experience) {
    space(34);
    text(c.company, { size: 11, f: bold, gap: 3 });
    text(`${c.location} · ${c.span}`, { size: 9, color: SOFT, gap: 7 });
    for (const r of c.roles) {
      space(30);
      right(r.period);
      text(r.title, { size: 10.5, f: bold, w: maxW - 120, gap: 3 });
      text(r.summary, { gap: 3.5 });
      for (const b of r.bullets) text(`• ${b}`, { size: 9.5, x: MARGIN + 8, gap: 3.5 });
      if (r.promotion) text(r.promotion, { size: 9.5, color: ACCENT, gap: 3.5 });
      y -= 6;
    }
    y -= 4;
  }

  section("Resultados no suporte técnico");
  text(`${data.results.items.map((i) => `${i.value} ${i.caption}`).join("; ")}.`, { gap: 4.5 });
  text(data.results.note, { gap: 4.5 });

  section("Projetos");
  for (const p of data.projects) {
    space(44);
    text(`${p.name}: ${p.kind} (${p.status})`, { size: 10.5, f: bold, gap: 3 });
    text(p.solution, { gap: 3.5 });
    text(`Minha parte: ${p.role}`, { size: 9.5, color: SOFT, gap: 3.5 });
    text(`Tecnologias: ${p.stack.join(", ")}${p.url ? ` · ${bare(p.url)}` : ""}`, { size: 9.5, color: SOFT, gap: 3.5 });
    y -= 6;
  }

  section("Competências técnicas");
  text(data.skills.join(" · "), { gap: 4.5 });

  section("Formação");
  for (const e of data.education) {
    space(28);
    right(e.period);
    text(e.course, { f: bold, w: maxW - 90, gap: 3 });
    text(e.institution, { size: 9.5, color: SOFT, gap: 7 });
  }

  section("Certificações e idiomas");
  text(data.certifications.join(" · "), { gap: 4.5 });
  text(data.languages.join(" · "), { gap: 4.5 });

  return pdf.save();
}

export default async function handler(req, res) {
  try {
    const bytes = await buildCv();
    const download = String(req.query?.download || "") === "1";
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `${download ? "attachment" : "inline"}; filename="Curriculo_Marcelo_Luciano_Filho.pdf"`
    );
    res.status(200).send(Buffer.from(bytes));
  } catch (err) {
    res.status(500).json({ error: String(err?.message || err) });
  }
}
