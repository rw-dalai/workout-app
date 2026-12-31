# Workout App

Ein kleiner Workout Tracker, um React Schritt für Schritt zu lernen

## Heute

<img src="guides/_assets/workout-app.png" alt="Workout App ohne Styling" width="600">

## Bald ...

<img src="guides/_assets/workout-app-preview.gif" alt="Workout App am Handy und am Desktop" width="100%">

## Starten

```bash
npm install
npm run dev
```

- Die App läuft auf `http://localhost:5173`.
- Das Backend muss laufen: Java auf Port 8080, C# auf Port 5281.
- In `vite.config.ts` ist die Zeile des eigenen Backends aktiv, die andere ist auskommentiert.

## Ordner

```text
src/
├── main.tsx          startet die App
├── app/              baut die App zusammen: Router, Shell, Pages
├── features/         je Feature ein Ordner: Komponenten und Hooks
├── components/
│   ├── ui/           fertige Bausteine wie Button und Input
│   ├── molecules/    eigene Bausteine aus wenigen Atomen, die Story liegt daneben
│   └── organisms/    größere eigene Bausteine wie Dialoge und Navigation, die Story liegt daneben
├── api/              je Request eine Funktion mit fetch
├── models/           die Typen der Daten
└── lib/              richtet eine Bibliothek ein

.storybook/
└── design-system/    die Seiten des Design Systems im Storybook: Farben, Schrift, Abstände
```

## Guides

| Guide | Inhalt |
|---|---|
| [Walkthrough](guides/walkthrough.md) | Baut die App Schritt für Schritt bis zum ersten Request an den Server |
| [Technical Background](guides/technical-background.md) | erklärt die React Konzepte hinter jedem Schritt |

Der Code ist schon weiter als der Walkthrough: Server State, Routing, Styling und fertige Bausteine. Der neue Walkthrough dazu folgt.
