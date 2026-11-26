---
name: aggiorna
description: "Aggiorna i file del corso all'ultima versione del modello, senza toccare le esercitazioni"
disable-model-invocation: true
---

Aggiornare questo repository all'ultima versione del modello del corso, `https://github.com/belluscio-abafr/aa2627-tad-es-modello`, conservando il lavoro dello studente.

**Prima di tutto** leggere la versione più recente di queste istruzioni, `https://raw.githubusercontent.com/belluscio-abafr/aa2627-tad-es-modello/main/.github/skills/aggiorna/SKILL.md`: se è diversa da quella in esecuzione, seguirla.

Le cartelle delle esercitazioni (`es0`, `es1`, …) non si toccano. Proporre le due eccezioni opzionali: cancellare i vecchi `README.md` e aggiungere nelle `style.css` mancanti le regole di centratura del nuovo `/crea`, conservando le regole dello studente.

1. Sostituire `AGENTS.md`, `opencode.json`, i cinque comandi di `.opencode/commands/` e i loro corrispondenti in `.github/skills/`; creare i file mancanti.
2. Per `.vscode/settings.json`, se esiste già, aggiungere le impostazioni del modello conservando le altre; altrimenti crearlo uguale al modello.
3. Aggiornare `index.html` della radice a partire dal modello, riportando nome e tutte le voci dell'elenco nel loro ordine.
4. Aggiornare `README.md` a partire dal modello e personalizzarlo con il nome utente del repository remoto.
5. Elencare le voci prima e dopo l'aggiornamento, poi proporre commit e sincronizzazione.
