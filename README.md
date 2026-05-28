# DIKAIA — Contestazione disciplinare · Backend MVP

Backend minimo che fa girare il workflow di contestazione disciplinare ex
art. 7 L. 300/1970 e serve l'interfaccia DIKAIA. L'API key del modello AI
resta sul server: il frontend non la vede mai.

## Cosa contiene

```
dikaia-contestazione-backend/
├── server.js           # Express: serve /public e /api/draft
├── lib/
│   ├── skill.js        # carica la skill (SKILL.md + reference) come system prompt
│   └── files.js        # converte gli upload in blocchi di contenuto per il modello
├── skill/              # contenuto del workflow (uguale alla skill installabile)
│   ├── SKILL.md
│   └── references/
│       ├── quadro-giuridico.md
│       ├── edge-cases.md
│       ├── checklist-documenti.md
│       └── modello-lettera.md
├── public/
│   └── index.html      # interfaccia DIKAIA cablata su /api/draft
├── package.json
├── .env.example
└── .gitignore
```

## Avvio locale

1. Installa Node.js 18 o superiore.
2. Nella cartella del progetto:

   ```bash
   npm install
   cp .env.example .env
   ```

3. Apri `.env` e incolla la tua chiave Anthropic (la ottieni da
   <https://console.anthropic.com> → API Keys). Esempio:

   ```env
   ANTHROPIC_API_KEY=sk-ant-...
   ANTHROPIC_MODEL=claude-sonnet-4-6
   PORT=3000
   ```

4. Avvia:

   ```bash
   npm start
   ```

5. Apri <http://localhost:3000>. Incolla i fatti, allega documenti, invia.

Test rapido senza interfaccia:

```bash
curl http://localhost:3000/api/health
```

## Come funziona

Il server espone tre rotte:

- `GET /` serve `public/index.html`.
- `GET /api/health` ritorna `{ ok, model, hasKey }`.
- `POST /api/draft` accetta `multipart/form-data` con i campi `facts`,
  `ccnl`, `licenziamento`, `danni`, `consegna` e zero o più file in `files`.

Per ogni richiesta:

1. `lib/skill.js` costruisce il system prompt unendo `SKILL.md` e le
   reference, e aggiunge un'appendice di prodotto (white-label: l'assistente
   si presenta come «assistente DIKAIA» e non rivela il modello sottostante).
2. `lib/files.js` trasforma gli allegati in blocchi di contenuto: i PDF
   diventano `document` block (Claude li legge nativamente, anche scansionati);
   le immagini diventano `image` block; i file di testo restano testo.
3. Il server chiama l'API Anthropic con il modello indicato in
   `ANTHROPIC_MODEL` (default `claude-sonnet-4-6`).
4. La risposta torna al frontend, che la renderizza in markdown.

## Personalizzazione

- **Cambiare il modello**: imposta `ANTHROPIC_MODEL` in `.env`.
  - `claude-sonnet-4-6` — bilanciato (default).
  - `claude-opus-4-6` — massima qualità, costo più alto.
  - `claude-haiku-4-5-20251001` — più rapido ed economico.
- **Aggiornare la skill**: modifica i file in `skill/`. Il system prompt
  viene letto al primo `/api/draft` e tenuto in cache; riavvia il server
  per applicare le modifiche.
- **CORS**: per il deploy, imposta `CORS_ORIGINS` con i domini consentiti
  (es. `https://app.dikaia.ai`). In locale lasciare `*`.

## Deploy

Il servizio è un'app Node.js standard. Su Railway, Render, Fly.io o un VPS:

1. Push del repo su GitHub.
2. Crea un servizio Node che esegue `npm start`.
3. Imposta le variabili d'ambiente `ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL`,
   `PORT`, `CORS_ORIGINS`.
4. (Facoltativo) metti l'app dietro un dominio tuo (es. `app.dikaia.ai`).

## Note legali e di prodotto

- **White-label**: l'appendice del system prompt istruisce il modello a
  identificarsi come «assistente DIKAIA» e a non rivelare il modello
  sottostante. La trasparenza sul fatto che l'utente stia interagendo con
  un'AI resta dovuta dove richiesto dalle norme applicabili (AI Act,
  deontologia forense). Verifica sempre le Anthropic Usage Policies e i
  Commercial Terms vigenti prima del lancio.
- **Dati personali (GDPR)**: l'invio di documenti contenenti dati personali
  comporta trattamento. Definisci ruoli (titolare/responsabile), base
  giuridica, retention e DPA con il fornitore del modello e con lo Studio.
- **AI Act**: gli usi in ambito occupazionale rientrano fra gli scenari
  ad alto rischio: previ adempimenti su trasparenza, supervisione umana,
  qualità dei dati e log.
- **Output**: ogni bozza generata è di supporto. L'avvocato verifica e
  firma; il datore di lavoro resta titolare dell'atto.

## Limiti del MVP (cosa ancora non c'è)

- Streaming della risposta (per ora ritorna il testo intero quando pronto).
- Persistenza delle sessioni / multi-turn (ogni chiamata è uno shot).
- Generazione `.docx` lato server (usa il modello `.docx` allegato al
  pacchetto MVP, oppure aggiungere endpoint dedicato in un secondo tempo).
- Autenticazione utenti, log, rate limiting, telemetria.
- Test automatici.

## Licenza

Codice da definire. Internal — DIKAIA / Wedomagic srl.
