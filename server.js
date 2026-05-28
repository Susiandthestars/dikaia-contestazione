// DIKAIA — Backend MVP per il workflow di contestazione disciplinare.
// Espone:
//   GET  /            → interfaccia DIKAIA (public/index.html)
//   GET  /api/health  → stato del servizio
//   POST /api/draft   → triage e redazione bozza (chiamata al modello)
//
// L'API key non viene mai esposta al frontend: resta in process.env.

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const Anthropic = require("@anthropic-ai/sdk");

const { buildSystemPrompt } = require("./lib/skill");
const { toContentBlocks } = require("./lib/files");

const PORT = parseInt(process.env.PORT || "3000", 10);
const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-6";
const CORS_ORIGINS = (process.env.CORS_ORIGINS || "*").split(",").map((s) => s.trim());

if (!process.env.ANTHROPIC_API_KEY) {
  // Avvertenza non bloccante: il server parte comunque, ma /api/draft fallirà
  // finché la chiave non è configurata. Utile in fase di setup.
  console.warn("[DIKAIA] ANTHROPIC_API_KEY non impostata — /api/draft restituirà 500.");
}

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const app = express();
app.use(cors({ origin: CORS_ORIGINS.length === 1 && CORS_ORIGINS[0] === "*" ? true : CORS_ORIGINS }));
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

// Multer in memoria.  Limite per file 25 MB (PDF scansionati possono pesare);
// 10 file per richiesta sono più che sufficienti per un caso disciplinare.
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024, files: 10 },
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, model: MODEL, hasKey: !!process.env.ANTHROPIC_API_KEY });
});

// Costruisce la parte testuale del messaggio utente a partire dai campi
// del form (fatti + parametri noti).  Resta del modello fare le domande
// mancanti (Fase 3 del workflow) e poi redigere.
function buildUserText({ facts, ccnl, licenziamento, danni, consegna }) {
  const params = [];
  if (ccnl) params.push(`CCNL applicato: ${ccnl}`);
  if (licenziamento && licenziamento !== "non indicata")
    params.push(`Ipotesi di licenziamento: ${licenziamento}`);
  if (danni && danni !== "non indicata") params.push(`Riserva risarcimento danni: ${danni}`);
  if (consegna && consegna !== "non indicata") params.push(`Modalità di consegna preferita: ${consegna}`);

  let txt = "Avvia il workflow «Contestazione disciplinare».\n\n";
  txt += `Appunti e fatti del caso:\n"""\n${facts}\n"""\n\n`;
  if (params.length) txt += `Parametri già noti: ${params.join("; ")}.\n\n`;
  txt +=
    "Fai il triage del materiale, chiedimi solo le informazioni ancora " +
    "mancanti e poi prepara la bozza di contestazione con la scheda " +
    "delle decisioni e la checklist di consegna. Se sono stati allegati " +
    "documenti, usali come prove e cita i passaggi rilevanti.";
  return txt;
}

app.post("/api/draft", upload.array("files", 10), async (req, res) => {
  try {
    const facts = (req.body.facts || "").trim();
    if (!facts) return res.status(400).json({ error: "Manca il campo 'facts' (i fatti del caso)." });
    if (!process.env.ANTHROPIC_API_KEY)
      return res.status(500).json({ error: "ANTHROPIC_API_KEY non configurata sul server." });

    const userText = buildUserText(req.body);
    const fileBlocks = toContentBlocks(req.files);

    // Costruzione del messaggio: prima il testo, poi gli allegati.  In questo
    // ordine il modello "ancora" la ricostruzione dei fatti al testo dell'utente
    // e usa i file come prove a supporto.
    const userContent = [{ type: "text", text: userText }, ...fileBlocks];

    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 4096,
      system: buildSystemPrompt(),
      messages: [{ role: "user", content: userContent }],
    });

    const text = response.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("\n");

    res.json({
      ok: true,
      model: response.model || MODEL,
      stop_reason: response.stop_reason,
      usage: response.usage,
      reply: text,
    });
  } catch (err) {
    const status = err && err.status ? err.status : 500;
    const detail = err && err.message ? err.message : String(err);
    console.error("[DIKAIA] /api/draft errore:", detail);
    res.status(status).json({ error: "Errore del modello", detail });
  }
});

app.listen(PORT, () => {
  console.log(`[DIKAIA] server in ascolto su http://localhost:${PORT}`);
  console.log(`[DIKAIA] modello: ${MODEL}`);
});
