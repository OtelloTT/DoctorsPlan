# Gestione Visite

Web app per la gestione delle visite mediche, costruita con Next.js (App Router), TypeScript e Tailwind CSS.

## Requisiti

- Node.js 20+
- npm, yarn o pnpm

## Avvio rapido

```bash
# Installa le dipendenze
npm install

# Copia le variabili d'ambiente
cp .env.example .env.local

# Avvia il server di sviluppo
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000) nel browser.

## Script disponibili

| Comando        | Descrizione              |
| -------------- | ------------------------ |
| `npm run dev`  | Server di sviluppo       |
| `npm run build`| Build di produzione      |
| `npm run start`| Avvia build di produzione|
| `npm run lint` | Controllo ESLint         |

## Struttura del progetto

```
src/
├── app/           # Route e layout (App Router)
├── components/    # Componenti UI e di dominio
├── lib/           # Utility, costanti, validazioni
├── types/         # Tipi TypeScript
├── hooks/         # Custom React hooks (client)
└── data/          # Dati mock / seed
```

## Route principali

- `/login` — Accesso
- `/dashboard` — Panoramica
- `/visite` — Elenco e gestione visite
- `/pazienti` — Anagrafica pazienti
- `/calendario` — Calendario appuntamenti
- `/impostazioni` — Impostazioni
