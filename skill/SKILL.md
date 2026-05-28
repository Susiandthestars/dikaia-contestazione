---
name: contestazione-disciplinare
description: >-
  Redige una contestazione di addebito disciplinare per il diritto del lavoro
  italiano (art. 7 L. 300/1970) a partire dai documenti e dagli appunti caricati
  dal cliente (mail, note, screenshot WhatsApp, relazioni, certificati, buste
  paga, contratti, CCNL). Da usare SEMPRE quando l'utente carica materiale e
  chiede di preparare/redigere/impostare una contestazione disciplinare, una
  "lettera di contestazione", un "richiamo scritto", un addebito disciplinare,
  o di avviare un procedimento disciplinare verso un dipendente, anche se non
  nomina esplicitamente la parola "contestazione". Il workflow fa prima il
  triage del materiale, pone le domande mancanti, applica il quadro giuridico e
  gli edge case, e produce una bozza per l'avvocato con scheda delle decisioni e
  checklist di consegna. Strumento di supporto alla redazione: l'avvocato
  verifica e firma.
---

# Workflow — Contestazione di addebito disciplinare

Questo workflow trasforma materiale grezzo del cliente (mail, appunti, screenshot,
relazioni, documenti contrattuali) nella **bozza di una contestazione disciplinare**
conforme all'art. 7 L. n. 300/1970, pronta per la revisione e la firma del datore di
lavoro. È costruito sul work flow dello studio e sulla casistica reale: errore
professionale, assenze ingiustificate, ritardi, mancata collaborazione, violazione di
norme di sicurezza con infortunio, condotte gravi con rilevanza penale, errori
operativi seriali.

## Principio guida

La contestazione è l'atto che **apre** il procedimento disciplinare: deve essere
*specifica, tempestiva, immodificabile e scritta*. Da come è scritta dipende la tenuta
dell'eventuale sanzione. Per questo il workflow non "spara" subito una lettera: prima
ricostruisce i fatti nella loro materialità, verifica cosa manca, poi redige. **L'esito
è sempre una BOZZA**: le scelte giuridiche di merito (gravità, sanzione attesa, recidiva,
sospensione cautelare) restano all'avvocato, a cui il workflow consegna anche una scheda
delle decisioni prese e dei punti da verificare.

La contestazione è emessa e firmata dal **datore di lavoro** (cliente dello studio), su
sua carta intestata — non dallo studio legale. Tienine conto in intestazione e firma.

---

## Le fasi del workflow

Esegui le fasi in ordine. Tieni traccia dell'avanzamento con la task list.

### Fase 1 — Acquisizione e lettura del materiale

Leggi **tutto** il materiale caricato senza assumere nulla. Il materiale tipico è
disordinato: catene di mail, riepiloghi a voce trascritti, screenshot WhatsApp,
relazioni interne, schede tecniche, certificati medici/INAIL, buste paga, contratti.

- I PDF e gli screenshot sono spesso **scansioni** (immagini): leggili come immagini
  con la vista nativa. Non affidarti a `pdftotext` (sui scannerizzati restituisce vuoto)
  e non dare per scontato che l'OCR italiano sia disponibile nell'ambiente.
- Leggi gli screenshot WhatsApp/SMS come prova: trascrivi data, ora e mittente di ogni
  messaggio rilevante.
- Tratta i dati personali con cautela: nella lettera finale entrano solo i fatti
  necessari e provabili (vedi *immodificabilità* e *minimizzazione* più sotto).

Prima di proseguire, **leggi** `references/quadro-giuridico.md` (cornice normativa) e
tieni a portata `references/edge-cases.md`.

### Fase 2 — Scheda istruttoria (estrazione e classificazione)

Costruisci internamente una scheda dei fatti. Estrai dal materiale:

- **Lavoratore**: nome, mansione/inquadramento, anzianità, sede; se in periodo di prova.
- **Datore di lavoro**: ragione sociale, indirizzo, chi firma la contestazione.
- **Condotta/e contestata/e**: cosa è successo, descritto come *fatto materiale*.
- **Coordinate spazio-temporali**: per ogni episodio luogo, giorno e ora.
- **Data di conoscenza dei fatti** da parte del datore (serve per l'immediatezza).
- **Prove**: documenti, mail, screenshot; **testimoni** *de visu* o *de relato*.
- **Danno** subito o potenziale (economico, all'immagine, rapporti commerciali).
- **Precedenti disciplinari** e relative date (serve per la recidiva).
- **CCNL applicato** e eventuali contratti aziendali/codice disciplinare.

Poi **classifica** la/le condotta/e (possono coesistere): negligenza/errore
professionale; assenza ingiustificata; ritardo; insubordinazione; violazione norme di
sicurezza (d.lgs. 81/2008); danno all'azienda o all'immagine; violazione obblighi di
fedeltà/riservatezza; abuso di beni aziendali; condotta con possibile rilevanza penale.
La classificazione guida le citazioni normative e gli edge case da attivare.

Consulta `references/checklist-documenti.md` per la mappa completa di documenti e dati.

### Fase 3 — Verifica completezza e DOMANDE (chiedi prima di redigere)

Confronta la scheda istruttoria con la checklist. Quasi sempre manca qualcosa di
**giuridicamente decisivo**: non procedere alla redazione finché non l'hai chiarito.
Raggruppa i punti aperti e poni le domande all'utente in **un solo blocco** (usa lo
strumento di domanda a scelta multipla quando disponibile, altrimenti una lista
numerata). Le domande tipiche, da porre solo se l'informazione non emerge dal materiale:

1. **CCNL applicato** e termine per le giustificazioni (5 gg ex art. 7 c.5, salvo
   termine più favorevole previsto dal CCNL — alcuni prevedono di più, es. giorni
   lavorativi).
2. **Affissione/consegna del codice disciplinare**: è stato affisso in luogo accessibile
   o consegnato al lavoratore? (rileva per le infrazioni tipizzate — vedi edge case).
3. **Data esatta dei fatti** e **data in cui il datore ne ha avuto contezza**.
4. **Precedenti disciplinari** per la stessa condotta o analoga, con date e sanzioni
   (per valutare la recidiva e la prescrizione biennale).
5. **Testimoni**: ci sono colleghi che possono confermare, anche parzialmente?
6. **Ipotesi sanzionatoria**: si ipotizza il licenziamento? In tal caso valutare la
   **sospensione cautelare**.
7. **Riserva di risarcimento del danno**: il cliente vuole riservarsi di chiederlo?
8. **Modalità di consegna** preferita (raccomandata A/R, consegna a mani con "per mera
   ricevuta", PEC; spesso in aggiunta mail/WhatsApp).
9. **Firmatario** e carta intestata dell'azienda.

Se l'utente non sa rispondere a un punto, registralo come assunzione e segnalo nella
scheda decisioni: meglio una bozza con un'assunzione esplicita che una domanda che
blocca il lavoro. Non inventare fatti: i fatti vengono solo dal materiale e dall'utente.

### Fase 4 — Analisi giuridica ed edge case

Applica il quadro di `references/quadro-giuridico.md` alla fattispecie e **decidi**,
caso per caso, gli edge case di `references/edge-cases.md`. In sintesi, verifica:

- **Pubblicità** (affissione codice disciplinare) — quando serve e quando no.
- **Immediatezza/tempestività** — il tempo trascorso è giustificabile? Se l'accertamento
  è stato complesso, spiegane la ragione; segnala il rischio se è passato troppo tempo
  o se le prove decadono (es. registrazioni TVCC sovrascritte).
- **Specificità** — ogni addebito ha luogo, tempo e descrizione materiale.
- **Immodificabilità** — entrano solo i fatti che si vogliono (e si possono) provare;
  i fatti di contorno non provabili restano fuori.
- **Recidiva e prescrizione** — se c'è un precedente per condotta analoga, valuta se
  contestare la recidiva; **escludi i precedenti oltre i due anni** (art. 7 c.8).
- **Sospensione cautelare** — solo se la condotta è grave e si ipotizza il licenziamento.
- **Riserve** — risarcimento danni (anche non patrimoniale/immagine) e, nelle indagini
  ancora aperte, riserva di integrare gli addebiti.
- **Rilevanza penale / minimo etico** — incide su affissione e gravità.
- **Separazione delle pretese** — domande civili (es. rilascio alloggio aziendale)
  vanno tenute distinte dal procedimento disciplinare.

### Fase 5 — Redazione della bozza

Redigi seguendo **`references/modello-lettera.md`**: contiene la struttura standard
sintetizzata dai cinque percorsi reali, le formule di rito verbatim e i blocchi
opzionali da inserire in base alle decisioni della Fase 4. Regole di stile:

- Tono formale, asciutto, in terza persona ("Le contestiamo…", "Lei ha…").
- Più condotte → **numerale** ("1.", "2."…), ciascuna con coordinate spazio-temporali.
- Cita la norma di legge e l'articolo del CCNL/codice disciplinare che si assume violato;
  se non hai il numero esatto dell'articolo CCNL, usa un segnaposto evidente
  `[art. … del CCNL — verificare]` invece di inventarlo.
- Chiudi sempre con l'invito alle giustificazioni nel termine corretto e con l'avviso
  della facoltà di essere sentito e di farsi assistere da un rappresentante sindacale.

Produci la bozza come file **.docx** (usa la skill `docx`). Imposta intestazione/firma
del **datore di lavoro**. Se l'utente ha fornito un proprio modello/carta intestata,
rispettane il formato.

### Fase 6 — Pacchetto di consegna

Insieme alla bozza, consegna sempre:

1. **Scheda delle decisioni e assunzioni** — quali edge case hai attivato e perché,
   quali assunzioni hai fatto, cosa l'avvocato deve verificare (in primis il termine e
   gli articoli del CCNL, l'affissione del codice, la prescrizione dei precedenti).
2. **Checklist di consegna e adempimenti** — modalità di consegna scelta, conservazione
   della copia sottoscritta per il fascicolo, computo del termine, cosa accade dopo le
   giustificazioni (audizione, eventuale sanzione nel rispetto dei 5 gg).
3. **Promemoria termini** — data di consegna prevista e scadenza del termine per le
   giustificazioni.

Chiudi ricordando che si tratta di una bozza di supporto, da validare e firmare
dall'avvocato/datore.

---

## Cosa evitare

- Non auto-completare i fatti: se un dato non c'è, chiedilo o segnalalo, non inventarlo.
- Non inserire nella lettera fatti di contorno non provabili (rischio immodificabilità).
- Non citare numeri di articoli CCNL "a memoria": se non li hai, usa un segnaposto.
- Non trasformare la contestazione in una sanzione: la contestazione *apre* il
  procedimento, non lo chiude.
- Non far uscire l'atto a nome dello studio: mittente e firma sono del datore di lavoro.

## File di riferimento

- `references/quadro-giuridico.md` — art. 7 L. 300/1970, artt. 2104-2106 c.c., d.lgs.
  81/2008, principi (pubblicità, immediatezza, specificità, immodificabilità,
  proporzionalità).
- `references/edge-cases.md` — albero decisionale degli edge case con le formule da
  inserire.
- `references/checklist-documenti.md` — documenti da raccogliere e dati da estrarre,
  con le domande di completamento.
- `references/modello-lettera.md` — modello di lettera con blocchi opzionali e formule
  di rito verbatim.
