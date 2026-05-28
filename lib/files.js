// Converte i file caricati via multer in blocchi di contenuto per il
// messaggio inviato al modello.  Supporta PDF (anche scansionati), immagini
// (incluse foto di documenti / screenshot WhatsApp) e testo semplice.

const SUPPORTED_IMAGE_MIME = new Set([
  "image/png",
  "image/jpeg",
  "image/gif",
  "image/webp",
]);

function toContentBlocks(files) {
  if (!files || files.length === 0) return [];
  const blocks = [];
  for (const f of files) {
    const mime = f.mimetype || "";
    const b64 = f.buffer.toString("base64");

    if (mime === "application/pdf") {
      blocks.push({
        type: "document",
        source: { type: "base64", media_type: "application/pdf", data: b64 },
        title: f.originalname || "documento.pdf",
      });
    } else if (SUPPORTED_IMAGE_MIME.has(mime)) {
      blocks.push({
        type: "image",
        source: { type: "base64", media_type: mime, data: b64 },
      });
    } else if (mime.startsWith("text/") || mime === "application/json") {
      blocks.push({
        type: "text",
        text:
          `Allegato testuale «${f.originalname || "file"}»:\n` +
          "```\n" +
          f.buffer.toString("utf8") +
          "\n```",
      });
    } else {
      // Tipologie non supportate: notifica il modello affinché chieda all'utente.
      blocks.push({
        type: "text",
        text:
          `Allegato non leggibile direttamente: «${f.originalname}» (${mime || "tipo sconosciuto"}). ` +
          `Chiedi all'utente di ricaricarlo in PDF, immagine o testo se rilevante.`,
      });
    }
  }
  return blocks;
}

module.exports = { toContentBlocks };
