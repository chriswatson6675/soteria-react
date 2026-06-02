# Soteria — Travel Companion (React rebuild)

A mobile-first travel companion app being rebuilt in React stage by stage,
ported from a working standalone HTML app (`holiday_travel_app.html`).

## What we're building

Five tabs, each a self-contained React component:

| Tab | Feature | API / Library |
|---|---|---|
| Weather | Current conditions + forecast | Open-Meteo (free, no key) |
| Map | Interactive map | Leaflet + react-leaflet |
| Documents | Trip docs / notes | localStorage |
| Contacts | Emergency contacts | localStorage |
| Currency | Live exchange rates | Open-Meteo / exchangerate.host |

## Why rebuild in React?

The HTML version works but is one giant file — hard to extend and a poor
learning surface. The React version teaches component isolation, state
management, and API integration one piece at a time.

## Build stages

- **Stage 1 (current)** — App shell with tab navigation, no real components yet
- **Stage 2** — Weather component (Open-Meteo API, useState + useEffect)
- **Stage 3** — Map component (Leaflet, dynamic imports)
- **Stage 4** — Documents & Contacts (localStorage persistence)
- **Stage 5** — Currency converter (live rates)

## Folder structure

```
src/
  index.js          React entry point — mounts <App> into the DOM
  index.css         Global reset + design tokens (dark theme)
  App.js            Root component — owns tab state, renders nav + active tab
  components/       One file per feature component (added per stage)
```

## Running locally

```bash
npm start   # http://localhost:3000
```
