# Workout App: Walkthrough

Wir bauen einen Workout Tracker: Workouts anzeigen, abhaken und auf Events reagieren.
Das Warum hinter jedem Schritt steht im [Technical Background](technical-background.md).

| Kapitel | Inhalt |
|---|---|
| 0 | Setup |
| 1 | Static Version |
| 2 | Component Hierarchy |
| 3 | Props und `map` |
| 4 | State |
| 5 | Toggle |
| 6 | Event Handling |
| 7 | Wie es weitergeht |

## 0. Setup

### 0.1 Init

Vite legt das Projekt an. Als Linter **oxlint** wählen.

```bash
npm create vite@latest workout-app -- --template react-ts
cd workout-app
npm install
npm run dev
```

So sieht das Projekt danach aus:

```text
workout-app/
├── index.html           the one HTML page, contains <div id="root">
├── package.json         dependencies and scripts
├── vite.config.ts       configuration of Vite
├── tsconfig.json        configuration of TypeScript
├── .oxlintrc.json       configuration of the linter
├── public/              files that are served as they are, like the favicon
└── src/
    ├── main.tsx         entry point, puts App into <div id="root">
    ├── App.tsx          the root component
    ├── App.css          styles of the demo page
    ├── index.css        global styles
    └── assets/          images of the demo page
```

✅ **Checkpoint:** Der Browser zeigt die Demo Seite von Vite.

### 0.2 Clean up

Die Demo Seite von Vite kommt weg, wir starten leer.

| Datei | Was wir tun |
|---|---|
| `src/App.css` | löschen |
| `src/assets/` | die Bilder darin löschen |
| `src/index.css` | Inhalt löschen, die leere Datei bleibt |
| `src/App.tsx` | Inhalt löschen, dann das leere `App` unten eintragen |
| `src/main.tsx` | Import ändern auf `import {App} from './App.tsx'` |

- *App.tsx*

```tsx
export function App() {
  return (
    <main>
    </main>
  )
}
```

- *main.tsx*

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {App} from './App.tsx'

// ENTRY: puts the root component into <div id="root"> of index.html
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- **Named Export**: `export function App` braucht beim Import die geschweiften Klammern.

✅ **Checkpoint:** Die Seite ist leer, in der Konsole steht kein Fehler.

### 0.3 Layout

Das einzige Styling am Anfang: die zwei Bereiche stehen am Handy untereinander, am Desktop nebeneinander.

- *index.css*

```css
/* MOBILE */
main {
    display: flex;
    flex-direction: column;
    gap: 32px;
}

/* TABLET DESKTOP */
@media (min-width: 768px) {
    main {
        flex-direction: row;
    }
}
```

- **Mobile First**: ohne Media Query stehen die Bereiche untereinander, ab 768px nebeneinander.

✅ **Checkpoint:** Die Seite ist weiter leer.

## 1. Static Version

Zuerst das UI ohne Logik: alles in `App`, die Daten hardcoded.

📖 Nachlesen: [JSX](technical-background.md#4-jsx), [Thinking in React](technical-background.md#2-thinking-in-react)

<img src="_assets/react-static.png" alt="Static Version mit HTML Elementen" width="80%">

- *App.tsx*

```tsx
export function App() {
  return (
    <main>

      <section>
        <h2>Workout List</h2>

        <div>
          <input type="checkbox" id="workout-1"/>
          <label htmlFor="workout-1">Push Ups</label>
          <button type="button" aria-label="Delete">❌</button>
        </div>

        <div>
          <input type="checkbox" id="workout-2"/>
          <label htmlFor="workout-2">Sleeping</label>
          <button type="button" aria-label="Delete">❌</button>
        </div>
      </section>

      <section>
        <h2>New Workout</h2>

        <form>
          <label htmlFor="title">Title</label>
          <input id="title" type="text"/>
          <button type="submit">Add</button>
        </form>
      </section>

    </main>
  )
}
```

- **Static Version**: nur JSX, kein State, keine Props.
- **`htmlFor` und `id`**: verbinden Label und Input, ein Klick auf das Label setzt die Checkbox.
- **`aria-label`**: der Accessible Name des Buttons, weil er nur ein Symbol zeigt.

✅ **Checkpoint:** Zwei Workouts und ein Formular. Die Buttons haben noch keinen Event Handler.

## 2. Component Hierarchy

Jetzt zerlegen wir das UI in drei Komponenten. Alle stehen vorerst in `App.tsx`.

📖 Nachlesen: [Component](technical-background.md#3-component), [Decomposition](technical-background.md#5-decomposition)

- *Component Tree*

```text
App
├── WorkoutList    shows the workouts
└── AddWorkout     the form for a new workout
```

- *App.tsx*

```tsx
export function App() {
  return (
    <main>
      <WorkoutList/>
      <AddWorkout/>
    </main>
  )
}

function WorkoutList() {
  return (
    <section>
      <h2>Workout List</h2>

      <div>
        <input type="checkbox" id="workout-1"/>
        <label htmlFor="workout-1">Push Ups</label>
        <button type="button" aria-label="Delete">❌</button>
      </div>

      <div>
        <input type="checkbox" id="workout-2"/>
        <label htmlFor="workout-2">Sleeping</label>
        <button type="button" aria-label="Delete">❌</button>
      </div>
    </section>
  )
}

function AddWorkout() {
  return (
    <section>
      <h2>New Workout</h2>

      <form>
        <label htmlFor="title">Title</label>
        <input id="title" type="text"/>
        <button type="submit">Add</button>
      </form>
    </section>
  )
}
```

- **Function Component**: eine Funktion in PascalCase, die JSX zurückgibt.
- **Separation of Concerns**: `WorkoutList` zeigt an, `AddWorkout` nimmt entgegen, `App` verbindet beide.
- **Named Export**: nur `App` braucht `export`, die anderen zwei werden in derselben Datei verwendet.

✅ **Checkpoint:** Das UI ist unverändert. Die React DevTools zeigen unter `App` zwei Child Components.

## 3. Props und `map`

Aus den hardcoded Workouts wird ein typisiertes Array. `App` übergibt es als Prop, `map` rendert es.

📖 Nachlesen: [Props](technical-background.md#7-props-daten-nach-unten), [Lists und key](technical-background.md#8-lists-und-key)

- *App.tsx*

```tsx
type Workout = {
  // changed from string to number: the backend gives every workout a numeric id
  id: number,
  title: string,
  done: boolean,
}

const initialWorkouts: Workout[] = [
  {id: 1, title: "Push Ups", done: false},
  {id: 2, title: "Sleeping", done: true},
];

export function App() {
  const title = "Workout List";

  return (
    <main>
      {/* PROPS: data goes down */}
      <WorkoutList
        title={title}
        workouts={initialWorkouts}/>

      <AddWorkout/>
    </main>
  )
}

// PROPS: the input of a component, like the parameters of a function (always an object!)
type WorkoutListProps = {
  title: string,
  workouts: Workout[],
}

function WorkoutList({title, workouts}: WorkoutListProps) {
  return (
    <section>
      <h2>{title}</h2>
      {
        // RENDER: map turns every workout into one <div> (Workout -> JSX), the key tells React which one is which
        workouts.map(workout =>
          <div key={workout.id} className="workout-list-elem">
            <input type="checkbox" id={`workout-${workout.id}`}/>
            <label htmlFor={`workout-${workout.id}`}>{workout.title}</label>
            <button type="button" aria-label="Delete">❌</button>
          </div>
        )
      }
    </section>
  );
}
```

- *index.css*

```css
.workout-list-elem {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 5px;
}
```

- **Props**: `App` übergibt `title` und `workouts` an `WorkoutList`, als ein Props Object.
- **Destructuring**: `{title, workouts}` liest die Werte aus dem Props Object.
- **`map`**: erzeugt aus jedem Workout ein JSX Element.
- **`key`**: identifiziert das Element. Er muss eindeutig sein, darum die `id`.

✅ **Checkpoint:** Zwei Workouts. Ein drittes in `initialWorkouts` erscheint sofort in der Liste.

## 4. State

Die Liste soll sich ändern können, also wird sie zu State.

📖 Nachlesen: [State](technical-background.md#13-state), [Conditional Rendering](technical-background.md#9-conditional-rendering)

- *App.tsx*

```tsx
import {useState} from "react";

export function App() {
  const title = "Workout List";

  // STATE: data that changes over time and that the UI depends on
  const [workouts, setWorkouts] = useState<Workout[]>(initialWorkouts);

  return (
    <main>
      <WorkoutList
        title={title}
        workouts={workouts}/>

      <AddWorkout/>
    </main>
  )
}
```

Eine leere Liste bekommt in `WorkoutList` einen Early Return:

- *App.tsx*

```tsx
function WorkoutList({title, workouts}: WorkoutListProps) {

  // RENDER: conditional rendering, an early return for the special case
  if (workouts.length === 0) {
    return (
      <section>
        <h2>{title}</h2>
        <p>No workouts available</p>
      </section>
    )
  }

  return (
    // the list, as before
  );
}
```

- **`useState`**: gibt den aktuellen Wert und die Setter Function zurück.
- **Initial State**: `initialWorkouts` gilt nur für den ersten Render.
- **Early Return**: der Sonderfall "leere Liste" wird zuerst behandelt.

✅ **Checkpoint:** Das UI ist unverändert. Mit `useState<Workout[]>([])` erscheint "No workouts available".

## 5. Toggle

Die Checkbox setzt `done`. Ein erledigtes Workout zeigt zusätzlich "- DONE".

📖 Nachlesen: [Callbacks](technical-background.md#18-callbacks-events-nach-oben), [Controlled und Uncontrolled Inputs](technical-background.md#19-controlled-und-uncontrolled-inputs)

- *App.tsx*

```tsx
export function App() {
  const title = "Workout List";

  const [workouts, setWorkouts] = useState<Workout[]>(initialWorkouts);

  // UPDATE: map goes through all workouts and returns a new array of the same length
  function handleWorkoutToggle(id: number) {
    setWorkouts(workouts.map(workout =>
      // map: Workout -> Workout
      //   the workout with this id -> a copy with done flipped
      //   every other workout      -> stays as it is
      workout.id === id
        ? {...workout, done: !workout.done}
        : workout)
    );
  }

  return (
    <main>
      {/* PROPS: data goes down, events go up (callback) */}
      <WorkoutList
        title={title}
        workouts={workouts}
        onWorkoutToggle={handleWorkoutToggle}/>

      <AddWorkout/>
    </main>
  )
}

type WorkoutListProps = {
  title: string,
  workouts: Workout[],
  onWorkoutToggle: (id: number) => void,   // typed as a function!
}

function WorkoutList({title, workouts, onWorkoutToggle}: WorkoutListProps) {
  ...

        workouts.map(workout =>
          <div key={workout.id} className="workout-list-elem">

            {/* STATE: controlled checkbox, checked comes from state, every change goes to App */}
            <input type="checkbox"
               id={`workout-${workout.id}`}
               checked={workout.done}
               onChange={() => onWorkoutToggle(workout.id)}/>

            <label htmlFor={`workout-${workout.id}`}>{workout.title}</label>

            {/* RENDER: conditional rendering, only if done */}
            {workout.done && <span> - DONE</span>}

            <button type="button" aria-label="Delete">❌</button>
          </div>
        )
```

- **Callback**: `WorkoutList` ruft nur `onWorkoutToggle` auf, den State ändert `App` in `handleWorkoutToggle`.
- **`map` für Update**: gleiche Länge, das Workout mit dieser `id` wird durch eine Kopie mit neuem `done` ersetzt.
- **Controlled Checkbox**: `checked` kommt aus dem State, `onChange` ruft den Callback auf.
- **Arrow Function**: `() => onWorkoutToggle(workout.id)` wird erst beim Klick aufgerufen und übergibt die `id`.

✅ **Checkpoint:** Ein Klick setzt den Haken und zeigt "- DONE", ein zweiter Klick nimmt beides zurück.

## 6. Event Handling

`AddWorkout` reagiert auf drei Events. Vorerst schreibt jeder Event Handler nur in die Konsole.

📖 Nachlesen: [Event Handler](technical-background.md#10-event-handler-onclick), [Form Submit](technical-background.md#12-form-submit-onsubmit)

- *App.tsx*

```tsx
function AddWorkout() {

  // EVENT: click on the button
  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    console.log("Button is clicked", event.target);
  }

  // EVENT: every keystroke in the input
  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    console.log("Input has changed", event.target.value);
  }

  // EVENT: the form is submitted
  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    // hey browser! dont submit the form to the server!
    event.preventDefault();
    console.log("Form is submitted", event.target);
  }

  return (
    <section>
      <h2>New Workout</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input id="title" type="text" onChange={handleChange}/>
        <button type="submit" onClick={handleClick}>Add</button>
      </form>
    </section>
  )
}
```

- **Event Handler**: eine Funktion `handle...`, die React beim Event aufruft.
- **Event Object**: der Parameter des Handlers, `event.target.value` ist der Text im Input.
- **`event.preventDefault()`**: verhindert den Page Reload beim Submit.
- **`type="submit"`**: Klick und Enter lösen zuerst `click` aus, dann `submit`. Mit `type="button"` gibt es nur `click`.

✅ **Checkpoint:** Tippen loggt "Input has changed". Ein Klick auf "Add" loggt "Button is clicked", dann "Form is submitted".

## 7. Wie es weitergeht

Die App zeigt Workouts an und hakt sie ab. Diese Schritte sind noch offen:

| Schritt | Was fehlt |
|---|---|
| Add | der Text aus dem Input als neues Workout in die Liste |
| Delete | ein Event Handler für den Button ❌ |
| Clear All | ein Button, der die ganze Liste leert |
| Validation | ein Titel braucht eine Mindestlänge |
| Dateien | jede Komponente in eine eigene Datei |

Der Stand in `App.tsx`:

| Teil | Inhalt |
|---|---|
| `Workout`, `initialWorkouts` | der Typ und die Startdaten |
| `App` | der State und `handleWorkoutToggle` |
| `WorkoutList` | die Liste mit Checkbox, "- DONE" und Early Return |
| `AddWorkout` | das Formular mit drei Event Handlern |
