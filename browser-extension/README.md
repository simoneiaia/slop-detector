# Slop Detector Extension
Prototipo v0.1 per Chrome e Brave, contributo indipendente al progetto MIT di Paolo Gervasi.

## Installazione
Scarica questo branch come ZIP, estrailo, apri chrome://extensions oppure brave://extensions, abilita Modalità sviluppatore e carica browser-extension/extension come estensione non pacchettizzata. Fissa l'icona e apri il pannello laterale. Carica il testo della pagina o della selezione, oppure incollalo. Premi Valuta. La demo mostra risultati simulati, non effettua analisi reali.

## Sviluppo
Node 20+: dalla cartella browser-extension eseguire npm test. Non ci sono dipendenze da installare. Per importare il prompt originale dalla root del fork eseguire node sync-prompt.mjs. Non abilitare l'API live senza autorizzazione del proprietario. Il backend POST /api/evaluate riceve system e message, restituisce content[].text (JSON). Nessuna chiave API nel client. La versione iniziale mantiene la modalità demo e il prompt disabilitato.

## Privacy e limiti
L'estrazione è euristica, i feed e le pagine dinamiche possono richiedere selezione manuale. Nessun invio automatico, nessun tracking, profilo e storico locali su richiesta. Prima dell'uso live concordare con Paolo i costi e predisporre autenticazione, rate limit, limiti di spesa e prompt lato server, verificare CORS, informativa e ruoli privacy, non trasmettere dati riservati. I risultati non costituiscono verifica fattuale. Test manuali Chrome/Brave ancora necessari. Nessuna pubblicazione sul Chrome Web Store.

Licenza MIT, copyright 2026 Paolo Gervasi. Fonte: https://github.com/paologervasi/slop-detector.
