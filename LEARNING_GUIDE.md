# Soteria React Build: Learning Guide

**Started:** May 20, 2026  
**Project:** Soteria Travel App (React version)  
**Learner:** Chris (Physics teacher, A-level physics, learning web development from scratch)  
**Goal:** Build React version alongside current HTML app, understand architecture deeply

---

## Table of Contents

1. [Foundations](#foundations)
2. [Project Setup](#project-setup)
3. [Key Concepts](#key-concepts)
4. [Folder Structure](#folder-structure)
5. [Learning Progress](#learning-progress)
6. [Glossary](#glossary)

---

## Foundations

### Why React?

**The Problem (before React):**
- Developers wrote HTML, then manually updated it with JavaScript when data changed
- If temperature changed from 20°C to 25°C, you had to find that element and change it by hand
- With hundreds of elements, tracking what changed became impossible
- Lots of bugs

**Facebook's Solution (React):**
React automatically updates the page when data changes. You only write the code once, and React handles keeping it in sync.

**Why it matters for Soteria:**
- Map changes location → React updates it automatically
- Weather data arrives → React updates the display automatically
- User saves a place → React updates the list automatically

No manual hunting for HTML elements. Clean code. Fewer bugs.

---

### What is a Library?

A **library** is pre-written code someone else created to solve a specific problem.

**Real analogy:** Building a house from scratch means making your own bricks, nails, and wood. Using a hardware store = buying pre-made materials. Libraries = the hardware store.

**Examples in Soteria:**
- **React** — UI library (provided by Facebook/Meta)
- **Leaflet** — Map library (you used this in the HTML version)
- **axios** — Library for talking to servers (getting data, sending data)
- **Open-Meteo** — Weather data library (you used this in HTML version)

**Why use them?**
1. Save time — don't write code someone already wrote
2. Reliable — tested by thousands of people
3. Focus on YOUR features, not reinventing wheels

**How it works:**
```
package.json (recipe) → npm install → downloads libraries → node_modules/ folder
```

---

## Project Setup

### What You Did (May 20, 2026)

1. **Opened PowerShell** in `C:\Users\chris\`
2. **Created Dev folder:** `mkdir Dev`
3. **Navigated into it:** `cd Dev`
4. **Created React project:** `npx create-react-app soteria-react`
   - `npx` = runs a tool temporarily (no permanent install)
   - `create-react-app` = Facebook's tool that sets up a complete React project
   - Took 2-3 minutes, downloaded everything needed
5. **Started dev server:** `npm start`
   - Opened browser at `localhost:3000`
   - Shows spinning React logo (default app)
   - PowerShell window stays open, running the server

### Important Commands

| Command | What it does | When to use |
|---------|-------------|-----------|
| `npm start` | Starts dev server, opens browser at localhost:3000 | During development |
| `npm stop` | Stops the server | When done coding (Ctrl+C in PowerShell) |
| `npm install` | Downloads libraries listed in package.json | After cloning project or adding new libraries |
| `pwd` | Shows current folder path | When you're lost |
| `cd folder-name` | Changes to that folder | Navigation |
| `cd ..` | Goes up one level | Navigation |
| `dir` or `ls` | Lists files in current folder | See what's there |

---

## Key Concepts

### Components

A **component** is a reusable piece of UI — like a LEGO brick.

**Example components for Soteria:**
- `WeatherDisplay` — shows current weather (icon, temp, humidity)
- `MapPanel` — interactive map with markers
- `PlacesList` — list of saved places
- `DocumentUploader` — drag-and-drop file upload
- `EmergencyContacts` — stores phone numbers

**Component Structure:**
```
Component = What it looks like (HTML)
          + How it styles (CSS)
          + What it does (JavaScript)
```

**Key principle:** Components are **reusable**. `WeatherDisplay` can be used on multiple pages.

---

### JSX

**JSX** = HTML-like syntax written inside JavaScript

**Why?** Makes code more readable than pure JavaScript.

**Old way (vanilla JavaScript):**
```javascript
const div = document.createElement('div');
div.className = 'weather-card';
div.textContent = 'Temperature: 20°C';
```

**React way (JSX):**
```jsx
const card = <div className="weather-card">Temperature: 20°C</div>;
```

**Key thing:** JSX looks like HTML, but it's actually JavaScript. React converts it behind the scenes.

---

### State (Data that Changes)

**State** = data that your component remembers and can change.

**Example:**
```jsx
function WeatherApp() {
  const [temperature, setTemperature] = useState(20);
  
  // When temperature changes, this automatically re-renders:
  return <div>Temperature: {temperature}°C</div>
}
```

When `temperature` changes from 20 to 25, the page automatically updates. React handles it.

---

### Props (Data Passed Down)

**Props** = how parent components send data to child components.

**Example:**
```jsx
function WeatherCard(props) {
  return <div>Temperature: {props.temperature}°C</div>
}

function App() {
  return <WeatherCard temperature={25} />
}
```

The `App` component passes `temperature={25}` to `WeatherCard`. It's like a function argument.

---

## Folder Structure

### What You Have

```
C:\Users\chris\Dev\soteria-react\
├── src/                    ← YOUR CODE LIVES HERE
│   ├── App.js              ← Main component (root of your app)
│   ├── App.css             ← Styles for App
│   ├── index.js            ← Starting point (entry to app)
│   ├── index.css           ← Global styles
│   └── (other files)
├── public/                 ← Static files sent to browser
│   ├── index.html          ← Main HTML file
│   ├── favicon.ico         ← Browser tab icon
│   └── manifest.json       ← App metadata
├── node_modules/           ← Downloaded libraries (DON'T TOUCH)
├── package.json            ← Recipe listing all libraries needed
├── package-lock.json       ← Exact locked versions (DON'T EDIT)
├── .gitignore              ← Tells GitHub what to ignore
└── README.md               ← Project description
```

### Where You'll Spend Time

**90% of your time: `src/` folder**

You write:
- Components (`.js` files)
- Styles (`.css` files)
- Helper functions
- API calls

**10% of your time: Everything else**

You rarely touch:
- `public/` — only if you add new static files
- `node_modules/` — auto-managed by npm
- `package.json` — only when adding new libraries

---

## Learning Progress

### Phase 1: Foundations (Current - In Progress)

- [x] Install Node.js & npm (May 20)
- [x] Create React project with Create React App (May 20)
- [x] Understand folder structure (May 20)
- [x] Learn why React exists (May 20)
- [x] Learn what libraries are (May 20)
- [ ] Understand components
- [ ] Understand JSX
- [ ] Understand state & props
- [ ] Edit App.js and see live changes
- [ ] Build first component (WeatherDisplay)

**Estimated time:** 1-2 weeks

### Phase 2: Core Features (Planned)

- [ ] Map integration (Leaflet)
- [ ] Place management (save, list, delete)
- [ ] Route planning
- [ ] Document upload
- [ ] Emergency contacts
- [ ] Currency converter

**Estimated time:** 4-6 weeks

### Phase 3: Polish & Deployment (Planned)

- [ ] Responsive design (mobile-friendly)
- [ ] Add Supabase database
- [ ] Performance optimization
- [ ] Deploy to GitHub Pages

**Estimated time:** 2-3 weeks

---

## Key Decisions Made

### Decision 1: React vs Plain JavaScript

**Why React?**
- Modern industry-standard (what professionals use)
- Components are reusable and testable
- State management is cleaner
- Large community with tons of tutorials

**What we rejected:** Plain JavaScript (too verbose, hard to manage)

---

### Decision 2: Create React App (CRA) vs Vite

**Why Create React App?**
- Beginner-friendly (hides complexity)
- Official recommendation
- Less configuration to understand
- Stable and well-documented

**What we rejected:** Vite (faster, but more advanced setup)

---

### Decision 3: Build Locally First (No GitHub Yet)

**Why?**
- Learn React without managing GitHub at the same time
- Current HTML app stays live on GitHub Pages
- No time pressure — take 2-3 months to build properly
- Only push to GitHub once complete and tested

**What we rejected:** Setting up GitHub repo now (too much to think about)

---

### Decision 4: Use localStorage First (Add Database Later)

**Why?**
- Same as current HTML app (familiar)
- No backend setup needed
- Faster iteration while learning React
- Can migrate to Supabase in Phase 3

**What we rejected:** Setting up Supabase now (premature complexity)

---

## Glossary

| Term | Meaning |
|------|---------|
| **npm** | Package manager. Downloads and installs libraries. |
| **npx** | Runs tools temporarily without installing them. |
| **Component** | Reusable piece of UI (like a LEGO brick). |
| **JSX** | HTML-like syntax inside JavaScript. |
| **State** | Data that a component remembers and can change. |
| **Props** | Data passed from parent component to child. |
| **Hook** | Special React function (like useState). |
| **localhost:3000** | Your local development server (only you can see it). |
| **Hot reload** | Browser automatically refreshes when you save code. |
| **node_modules** | Folder with all downloaded libraries. |
| **package.json** | File listing all libraries your project needs. |
| **API** | Service that provides data (like Open-Meteo weather). |
| **Supabase** | Database service (not using yet, planned for later). |

---

## Next Session Notes

*To be filled in as we progress*

**Last updated:** May 20, 2026  
**Next focus:** Understand components and JSX
