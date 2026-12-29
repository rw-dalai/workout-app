# Workout App: Walkthrough

Wir bauen einen Workout Tracker: Workouts anzeigen, abhaken, anlegen und löschen. Ab Kapitel 14 spricht die App mit dem Server.
Das Warum hinter jedem Schritt steht im [Technical Background](technical-background.md).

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

- *App.tsx, die Liste*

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
```

- **`htmlFor` und `id`**: verbinden Label und Input, ein Klick auf das Label setzt die Checkbox.
- **`aria-label`**: der Accessible Name des Buttons, weil er nur ein Symbol zeigt.

- *App.tsx, das Formular*

```tsx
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

- **Separation of Concerns**: `WorkoutList` zeigt an, `AddWorkout` nimmt entgegen, `App` verbindet beide.

- *App.tsx, `App`*

```tsx
export function App() {
  return (
    <main>
      <WorkoutList/>
      <AddWorkout/>
    </main>
  )
}
```

- **Named Export**: nur `App` braucht `export`, die anderen zwei werden in derselben Datei verwendet.

- *App.tsx, `WorkoutList`*

```tsx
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
```

- **Function Component**: eine Funktion in PascalCase, die JSX zurückgibt.

- *App.tsx, `AddWorkout`*

```tsx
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

- **Dasselbe JSX wie vorher**: Es ist nur umgezogen, jede Komponente hat jetzt eine Aufgabe.

✅ **Checkpoint:** Das UI ist unverändert. Die React DevTools zeigen unter `App` zwei Child Components.

## 3. Props und `map`

Aus den hardcoded Workouts wird ein typisiertes Array. `App` übergibt es als Prop, `map` rendert es.

📖 Nachlesen: [Props](technical-background.md#7-props-daten-nach-unten), [Lists und key](technical-background.md#8-lists-und-key)

- *App.tsx, der Typ und die Daten*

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
```

- **Typisiertes Array**: `Workout[]` sagt, wie jedes Element aussieht. Ein Tippfehler fällt sofort auf.

- *App.tsx, `App`*

```tsx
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
```

- **Props**: `App` übergibt `title` und `workouts` an `WorkoutList`, als ein Props Object.

- *App.tsx, `WorkoutList`*

```tsx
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

- **Destructuring**: `{title, workouts}` liest die Werte aus dem Props Object.
- **`map`**: erzeugt aus jedem Workout ein JSX Element.
- **`key`**: identifiziert das Element. Er muss eindeutig sein, darum die `id`.

- *index.css*

```css
.workout-list-elem {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 5px;
}
```

- **Eine Zeile je Workout**: Checkbox, Titel und Button stehen nebeneinander.

✅ **Checkpoint:** Zwei Workouts. Ein drittes in `initialWorkouts` erscheint sofort in der Liste.

## 4. State

Die Liste soll sich ändern können, also wird sie zu State.

📖 Nachlesen: [State](technical-background.md#13-state), [Conditional Rendering](technical-background.md#9-conditional-rendering)

- *App.tsx, `App`*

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

- **`useState`**: gibt den aktuellen Wert und die Setter Function zurück.
- **Initial State**: `initialWorkouts` gilt nur für den ersten Render.

- *App.tsx, `WorkoutList`*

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

- **Early Return**: der Sonderfall "leere Liste" wird zuerst behandelt.

✅ **Checkpoint:** Das UI ist unverändert. Mit `useState<Workout[]>([])` erscheint "No workouts available".

## 5. Toggle

Die Checkbox setzt `done`. Ein erledigtes Workout zeigt zusätzlich "- DONE".

📖 Nachlesen: [Callbacks](technical-background.md#18-callbacks-events-nach-oben), [Controlled und Uncontrolled Inputs](technical-background.md#19-controlled-und-uncontrolled-inputs)

- *App.tsx, der Handler in `App`*

```tsx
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
```

- **`map` für Update**: gleiche Länge, das Workout mit dieser `id` wird durch eine Kopie mit neuem `done` ersetzt.

- *App.tsx, die Prop*

```tsx
      {/* PROPS: data goes down, events go up (callback) */}
      <WorkoutList
        title={title}
        workouts={workouts}
        onWorkoutToggle={handleWorkoutToggle}/>
```

```tsx
type WorkoutListProps = {
  title: string,
  workouts: Workout[],
  onWorkoutToggle: (id: number) => void,   // typed as a function!
}

function WorkoutList({title, workouts, onWorkoutToggle}: WorkoutListProps) {
```

- **Callback**: `WorkoutList` ruft nur `onWorkoutToggle` auf, den State ändert `App` in `handleWorkoutToggle`.

- *App.tsx, die Checkbox in `WorkoutList`*

```tsx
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

- **Controlled Checkbox**: `checked` kommt aus dem State, `onChange` ruft den Callback auf.
- **Arrow Function**: `() => onWorkoutToggle(workout.id)` wird erst beim Klick aufgerufen und übergibt die `id`.

✅ **Checkpoint:** Ein Klick setzt den Haken und zeigt "- DONE", ein zweiter Klick nimmt beides zurück.

## 6. Event Handling

`AddWorkout` reagiert auf drei Events. Vorerst schreibt jeder Event Handler nur in die Konsole.

📖 Nachlesen: [Event Handler](technical-background.md#10-event-handler-onclick), [Form Submit](technical-background.md#12-form-submit-onsubmit)

- *App.tsx, Klick und Eingabe in `AddWorkout`*

```tsx
  // EVENT: click on the button
  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    console.log("Button is clicked", event.target);
  }

  // EVENT: every keystroke in the input
  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    console.log("Input has changed", event.target.value);
  }
```

- **Event Handler**: eine Funktion `handle...`, die React beim Event aufruft.
- **Event Object**: der Parameter des Handlers, `event.target.value` ist der Text im Input.

- *App.tsx, der Submit in `AddWorkout`*

```tsx
  // EVENT: the form is submitted
  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    // hey browser! dont submit the form to the server!
    event.preventDefault();
    console.log("Form is submitted", event.target);
  }
```

- **`event.preventDefault()`**: verhindert den Page Reload beim Submit.

- *App.tsx, das JSX in `AddWorkout`*

```tsx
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
```

- **`type="submit"`**: Klick und Enter lösen zuerst `click` aus, dann `submit`. Mit `type="button"` gibt es nur `click`.

✅ **Checkpoint:** Tippen loggt "Input has changed". Ein Klick auf "Add" loggt "Button is clicked", dann "Form is submitted".

## 7. Formular

Das Formular bekommt React Hook Form und Zod. Ein Titel braucht mindestens 3 Zeichen.

📖 Nachlesen: [React Hook Form und Zod](technical-background.md#20-react-hook-form-und-zod)

```bash
npm install react-hook-form zod @hookform/resolvers
```

- *App.tsx, das Schema*

```tsx
// FORM: das Schema sagt, was gültig ist
const workoutSchema = z.object({
  title: z.string().trim().min(3, "At least 3 characters are required"),
});

// FORM: der Typ kommt aus dem Schema
type WorkoutFormData = z.infer<typeof workoutSchema>;   // { title: string }
```

- **Schema zuerst**: Die Regel steht an einer Stelle, der Typ `WorkoutFormData` entsteht daraus.

- *App.tsx, `useForm` in `AddWorkout`*

```tsx
function AddWorkout() {

  // FORM: React Hook Form hält die Werte des Formulars, wir brauchen kein useState
  const {register, formState, reset, handleSubmit} = useForm<WorkoutFormData>({
    // FORM: Zod sagt, WAS gültig ist, mode sagt, WANN wir validieren
    resolver: zodResolver(workoutSchema),
    mode: "onTouched",
    defaultValues: {title: ""},
  });
```

- **`useForm`**: liefert alles, was das Formular braucht. Die drei Handler aus Kapitel 6 fallen weg.
- **`mode: "onTouched"`**: Die erste Prüfung kommt beim Verlassen des Inputs, danach bei jedem Tastendruck.

- *App.tsx, der Submit*

```tsx
  // FORM: wird nur aufgerufen, wenn die Daten gültig sind
  function handleValidSubmit(data: WorkoutFormData) {
    console.log("Form is valid", data);
    reset();
  }
```

- **Nur gültige Daten**: React Hook Form prüft zuerst. Unsere Funktion sieht nie einen zu kurzen Titel.

- *App.tsx, das JSX*

```tsx
      <form onSubmit={handleSubmit(handleValidSubmit)}>
        <label htmlFor="title">Title</label>
        {/* FORM: register verbindet das Input mit React Hook Form */}
        <input id="title" type="text" {...register("title")}/>
        {formState.errors.title && <p>{formState.errors.title.message}</p>}

        <button type="submit">Add</button>
      </form>
```

- **`handleSubmit(handleValidSubmit)`**: `event.preventDefault()` macht React Hook Form selbst.
- **`register("title")`**: liefert `onChange`, `onBlur`, `name` und `ref` für das Input.

✅ **Checkpoint:** "a" und "Add" zeigt "At least 3 characters are required". "Leg Day" und "Add" loggt "Form is valid", das Input ist leer.

## 8. Die Id wird ein Text

Ein neues Workout braucht eine Id. Ohne Datenbank vergibt niemand eine Nummer.

📖 Nachlesen: [TypeScript für React](technical-background.md#27-typescript-für-react)

- *App.tsx*

```tsx
type Workout = {
  // ID: ein Text, crypto.randomUUID() erzeugt ihn
  id: string,
  title: string,
  done: boolean,
}

const initialWorkouts: Workout[] = [
  {id: "1", title: "Push Ups", done: false},
  {id: "2", title: "Sleeping", done: true},
];
```

- **`crypto.randomUUID()`**: liefert einen Text wie `"3f2a9c1e-..."`, der praktisch nie zweimal vorkommt.
- **Überall `string`**: auch in `handleWorkoutToggle(id: string)` und in den Props von `WorkoutList`.

✅ **Checkpoint:** `npm run build` läuft ohne Fehler, die App verhält sich wie vorher.

## 9. Add

Der gültige Titel geht nach oben zu `App`, dort entsteht das neue Workout.

📖 Nachlesen: [Callbacks](technical-background.md#18-callbacks-events-nach-oben), [Mutable und Immutable Change](technical-background.md#16-mutable-und-immutable-change)

- *App.tsx, der Handler in `App`*

```tsx
  // CREATE: der Spread kopiert die alten Workouts in ein neues Array, das neue Workout kommt ans Ende
  function handleWorkoutAdd(title: string) {
    // UUID: eine zufällige Id, die praktisch nie zweimal vorkommt
    const newWorkout: Workout = {id: crypto.randomUUID(), title: title, done: false};
    setWorkouts([...workouts, newWorkout]);
  }
```

- **Spread für Create**: `[...workouts, newWorkout]` ist ein neues Array, das alte bleibt unverändert.
- **`listTitle`**: Die Konstante `title` in `App` heißt jetzt `listTitle`. So verwechselt sie niemand mit dem Parameter `title`.

- *App.tsx, die Prop*

```tsx
      {/* PROPS: der neue Titel kommt über den Callback nach oben */}
      <AddWorkout onWorkoutAdd={handleWorkoutAdd}/>
```

```tsx
type AddWorkoutProps = {
  onWorkoutAdd: (title: string) => void,
}

function AddWorkout({onWorkoutAdd}: AddWorkoutProps) {
```

- **Callback**: `AddWorkout` bekommt eine Funktion als Prop. Den State ändert `App`.

- *App.tsx, der Submit in `AddWorkout`*

```tsx
  // FORM: wird nur aufgerufen, wenn die Daten gültig sind
  function handleValidSubmit(data: WorkoutFormData) {
    onWorkoutAdd(data.title);
    reset();
  }
```

- **Eine Zeile ändert sich**: Statt `console.log` steht jetzt der Callback.

✅ **Checkpoint:** "Leg Day" und "Add": Das Workout steht am Ende der Liste, das Input ist leer.

## 10. Delete

Der Button ❌ löscht sein Workout.

📖 Nachlesen: [Mutable und Immutable Change](technical-background.md#16-mutable-und-immutable-change), [Callbacks](technical-background.md#18-callbacks-events-nach-oben)

- *App.tsx, der Handler in `App`*

```tsx
  // DELETE: filter liefert ein neues, kürzeres Array ohne das Workout mit dieser Id
  function handleWorkoutDelete(id: string) {
    setWorkouts(workouts.filter(workout => workout.id !== id));
  }
```

- **`filter` für Delete**: ein neues Array mit allen Workouts außer dem einen.

- *App.tsx, die Prop*

```tsx
      <WorkoutList
        title={listTitle}
        workouts={workouts}
        onWorkoutToggle={handleWorkoutToggle}
        onWorkoutDelete={handleWorkoutDelete}/>
```

- **Derselbe Weg wie beim Abhaken**: Daten gehen nach unten, das Event geht über den Callback nach oben.

- *App.tsx, der Button in `WorkoutList`*

```tsx
            {/* EVENT: der Klick geht mit der Id dieses Workouts nach oben zu App */}
            <button type="button" aria-label={`Delete ${workout.title}`}
               onClick={() => onWorkoutDelete(workout.id)}>❌</button>
```

- **Arrow Function**: Sie wird erst beim Klick aufgerufen und übergibt die `id`.
- **`aria-label`**: Der Button hat nur ein Symbol. Das Label sagt, welches Workout er löscht.

✅ **Checkpoint:** Ein Klick auf ❌ neben "Sleeping" entfernt nur dieses Workout.

## 11. Clear All

Ein Button unter der Liste leert sie ganz.

📖 Nachlesen: [Event Handler](technical-background.md#10-event-handler-onclick), [Conditional Rendering](technical-background.md#9-conditional-rendering)

- *App.tsx, der Handler in `App`*

```tsx
  // CLEAR: ein neues, leeres Array ersetzt die Liste
  function handleWorkoutsClear() {
    setWorkouts([]);
  }
```

- **Ein leeres Array**: Auch das ist ein neues Array, React rendert neu.

- *App.tsx, der Button in `WorkoutList`*

```tsx
      {/* EVENT: der Klick geht nach oben zu App, es gibt nichts mitzugeben */}
      <button type="button" onClick={onWorkoutsClear}>Clear all</button>
```

- **Kein Argument**: `onClick={onWorkoutsClear}` übergibt die Funktion selbst, ohne Arrow Function.
- **Early Return**: Ist die Liste leer, zeigt `WorkoutList` "No workouts available", der Button verschwindet mit.

✅ **Checkpoint:** "Clear all" zeigt "No workouts available". Ein Reload bringt die zwei Startdaten zurück.

## 12. Dateien

`App.tsx` ist lang geworden. Jede Komponente bekommt eine eigene Datei. Der Typ und das Schema wandern ins Model.

📖 Nachlesen: [Decomposition](technical-background.md#5-decomposition), [JavaScript für React](technical-background.md#26-javascript-für-react)

- *Der Ordner `src`*

```text
src/
  App.tsx           der State und die vier Handler
  WorkoutList.tsx   die Liste
  AddWorkout.tsx    das Formular
  workout.ts        das Model: der Typ Workout und das Schema
```

- **Ein Grund je Datei**: `App` hält den State, `WorkoutList` zeigt, `AddWorkout` fragt.

- *workout.ts*

```ts
import {z} from "zod";

export type Workout = {
  // ID: ein Text, crypto.randomUUID() erzeugt ihn
  id: string,
  title: string,
  done: boolean,
}

// FORM: das Schema sagt, was gültig ist
export const workoutSchema = z.object({
  title: z.string().trim().min(3, "At least 3 characters are required"),
});

// FORM: der Typ kommt aus dem Schema
export type WorkoutFormData = z.infer<typeof workoutSchema>;   // { title: string }
```

- **Das Model**: `workout.ts` sagt, wie ein Workout aussieht und was gültig ist. Typ und Regeln stehen an einer Stelle.
- **`export`**: Was eine andere Datei braucht, bekommt `export`.

- *AddWorkout.tsx*

```tsx
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {type WorkoutFormData, workoutSchema} from "./workout";
```

- **Das Formular benutzt das Model**: `AddWorkout` importiert Schema und Typ, es legt sie nicht mehr selbst an.

- *App.tsx*

```tsx
import {useState} from "react";
import type {Workout} from "./workout";
import {WorkoutList} from "./WorkoutList";
import {AddWorkout} from "./AddWorkout";
```

- **`import type`**: `Workout` ist nur ein Typ, im Browser bleibt davon nichts übrig.

✅ **Checkpoint:** Die App verhält sich wie vorher. `npm run build` läuft ohne Fehler.

## 13. Ordner

Drei Ordner geben den Dateien einen festen Platz, bevor die App wächst.

📖 Nachlesen: [Decomposition](technical-background.md#5-decomposition)

- *Der Ordner `src`*

```text
src/
  App.tsx
  models/
    workout.ts
  features/
    workouts/
      WorkoutList.tsx
      AddWorkout.tsx
  api/
```

- **`models`**: das Model am Frontend, die Typen und Regeln der Daten.
- **`features`**: je Feature ein Ordner mit seinen Komponenten.
- **`api`**: noch leer. Hier steht bald jede Funktion, die mit dem Server spricht.

- *App.tsx*

```tsx
import type {Workout} from "./models/workout";
import {WorkoutList} from "./features/workouts/WorkoutList";
import {AddWorkout} from "./features/workouts/AddWorkout";
```

- **Die Importe wandern mit**: auch `WorkoutList.tsx` und `AddWorkout.tsx` importieren jetzt `"../../models/workout"`.

✅ **Checkpoint:** Nach dem Verschieben stimmen die Importe, die App läuft wie vorher.

## 14. Client und Server

Bis jetzt lebt die Liste im Browser, ein Reload setzt sie zurück. Ab jetzt gehört sie dem Server.

- *Zwei Programme*

| | Client | Server |
|---|---|---|
| Was | die React App im Browser | der `workout-service` |
| Adresse | `http://localhost:5173` | Java `http://localhost:8080`, C# `http://localhost:5281` |
| Aufgabe | anzeigen, Eingaben annehmen | speichern, Regeln prüfen |

- **Der Vertrag**: Was der Client schicken darf und was der Server antwortet, steht in `openapi.yaml` des Backends.
- **Zwei Terminals**: Das Backend läuft in einem, `npm run dev` im anderen.

✅ **Checkpoint:** Das Backend läuft. Seine Adresse mit `/api/workouts` zeigt im Browser das JSON mit "Push Ups" und "Sleeping".

## 15. Proxy

Der Browser kennt nur die Adresse der React App. Vite leitet jeden Request an `/api` zum Backend weiter.

- *vite.config.ts*

```ts
  server: {
    // PROXY: der Browser redet nur mit Vite, Vite leitet /api an das Backend weiter (kein CORS)
    proxy: {
      // JAVA: Port 8080, der Default von Spring Boot
      "/api": "http://localhost:8080",
      // C#: Port 5281, steht in Properties/launchSettings.json
      // "/api": "http://localhost:5281",
    },
  },
```

- **Eine Zeile je Stack**: Die Zeile des eigenen Backends ist aktiv, die andere bleibt auskommentiert.
- **Neu starten**: Vite liest `vite.config.ts` nur beim Start. Nach der Änderung `npm run dev` neu starten.

✅ **Checkpoint:** `http://localhost:5173/api/workouts` zeigt dasselbe JSON wie das Backend direkt.

## 16. Die Id: `string` oder `number`

Der Server vergibt jetzt die Id. Welchen Typ sie hat, hängt vom Backend ab.

- *Zwei Backends*

| Backend | Wer vergibt die Id | Im JSON |
|---|---|---|
| ohne Datenbank, die Liste lebt im Speicher | das Objekt selbst, eine UUID | `"3f2a..."`, ein Text |
| mit Datenbank | die Datenbank, sie zählt hoch | `3`, eine Zahl |

- **Der Vertrag entscheidet**: Welcher Typ gilt, steht in `openapi.yaml` beim Schema `Workout`.

- *models/workout.ts*

```ts
// ID: Backend mit Datenbank, sie vergibt die Zahl
export type WorkoutId = number;
// ID: Backend ohne Datenbank, ein Text (uuid)
// export type WorkoutId = string;

export type Workout = {
  id: WorkoutId,
  title: string,
  done: boolean,
}

// ... workoutSchema und WorkoutFormData bleiben, wie sie sind
```

- **Ein eigener Typ**: `WorkoutId` steht an einer Stelle. Wechselt das Backend, ändert sich eine Zeile.

- *App.tsx*

```tsx
import type {Workout, WorkoutId} from "./models/workout";

const initialWorkouts: Workout[] = [
  {id: 1, title: "Push Ups", done: false},
  {id: 2, title: "Sleeping", done: true},
];
```

```tsx
  function handleWorkoutToggle(id: WorkoutId) {
  function handleWorkoutDelete(id: WorkoutId) {
```

- **Überall `WorkoutId`**: in `App` und in den Props von `WorkoutList` statt `id: string`.
- **Die Startdaten folgen dem Typ**: mit `number` sind es `1` und `2`, mit `string` bleiben `"1"` und `"2"`.

✅ **Checkpoint:** `npm run build` läuft ohne Fehler. Mit dem falschen Typ meldet TypeScript die Startdaten.

## 17. POST: ein Workout am Server anlegen

"Add" fragt zuerst den Server. Erst mit seiner Antwort kommt das Workout in die Liste.

- *Der Vertrag*

| | |
|---|---|
| Request | `POST /api/workouts` mit `{"title": "Leg Day"}` |
| Erfolg | `201` mit `{"id": 3, "title": "Leg Day", "done": false}` |
| Fehler | `400` Titel zu kurz, `409` Titel gibt es schon |

- *api/workouts.api.ts*

```ts
import type {Workout} from "../models/workout";

// CREATE: POST antwortet mit 201 und dem neuen Workout, der Server vergibt die Id
export async function createWorkout(title: string): Promise<Workout> {
  const response = await fetch("/api/workouts", {
    method: "POST",
    // BODY: JSON Text, der Header sagt dem Server, was es ist
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({title: title}),
  });
  // FETCH: wirft nur ohne Antwort, 404 oder 500 sind normale Antworten, darum response.ok
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}
```

- **`fetch`**: schickt den Request und liefert ein Promise. `await` wartet auf die Antwort.
- **`JSON.stringify`**: Der Body ist Text. Der Header `Content-Type` sagt dem Server, dass es JSON ist.
- **`response.ok`**: ist `true` bei 200 bis 299. Bei 400 oder 409 werfen wir selbst einen Fehler, sonst macht `response.json()` aus dem Text ein Objekt.

- *App.tsx, der Handler*

```tsx
  // CREATE: zuerst der Server, er vergibt die Id und schickt das neue Workout zurück
  async function handleWorkoutAdd(title: string) {
    try {
      const newWorkout = await createWorkout(title);
      setWorkouts(current => [...current, newWorkout]);
      console.log("Workout added", newWorkout);
    } catch (error) {
      console.error("Could not add workout", error);
    }
  }
```

- **Zuerst der Server, dann der State**: Die Liste ändert sich nur, wenn der Server Ja gesagt hat. Bei einem Fehler springt der Code ins `catch`, die Liste bleibt.
- **`current =>`**: Nach einem `await` kann die Liste schon anders aussehen. `setWorkouts(current => ...)` rechnet mit dem aktuellen Stand.
- **Keine `crypto.randomUUID()` mehr**: Die Id kommt aus der Antwort.

✅ **Checkpoint:** "Leg Day" anlegen: Unter Network steht ein `POST` mit Status 201, in der Konsole "Workout added". "Push Ups" anlegen: Status 409, in der Konsole "Could not add workout", die Liste bleibt.

## 18. Wie es weitergeht

Ein Request ist angeschlossen, vier fehlen. Jeder folgt demselben Muster wie `POST`.

| Schritt | Request | Erfolg | Was sich ändert |
|---|---|---|---|
| Laden | `GET /api/workouts` | `200` mit der Liste | `initialWorkouts` fällt weg, die Liste kommt vom Server |
| Abhaken | `PUT /api/workouts/{id}` mit `{"title": ..., "done": ...}` | `200` mit dem Workout | `handleWorkoutToggle` |
| Löschen | `DELETE /api/workouts/{id}` | `204` ohne Body | `handleWorkoutDelete` |
| Alle löschen | `DELETE /api/workouts` | `204` ohne Body | `handleWorkoutsClear` |

- **Das Muster**: eine Funktion in `api/workouts.api.ts`, der Handler wird `async`, `try` mit `await`, dann `setWorkouts(current => ...)`, `catch` mit `console.error`.
- **204 hat keinen Body**: Dort gibt es kein `response.json()`.
- **Offen bleibt das Laden beim Start**: Wann und wo ruft die App `GET` auf? Dazu kommt ein eigenes Kapitel.

✅ **Checkpoint:** Jede Aktion zeigt unter Network einen Request und in der Konsole eine Zeile.

## 19. Rückmeldung an den User

Wohin gehört die Rückmeldung? Heute geht alles in die Konsole.

| Situation | Später | Heute |
|---|---|---|
| Aktion gelungen | Toast, grün | `console.log` |
| Aktion gescheitert | Toast, rot | `console.error` |
| Der Server lehnt eine Eingabe ab | ans Feld | `console.error`, das Formular leert sich trotzdem |
| Die Eingabe ist ungültig | ans Feld | ans Feld, das kann Zod schon |
| Die Liste lädt nicht | an den Ort der Liste | noch offen |
| Etwas Unumkehrbares | Dialog | ohne Nachfrage |

- **Feld oder Toast**: Was der User korrigieren muss, gehört ans Feld. Ein Toast verschwindet von selbst.
- **Erfolg nur melden, wenn man ihn nicht sieht**: Beim Abhaken zeigt die Checkbox das Ergebnis schon.

✅ **Checkpoint:** Nach jeder Aktion steht genau eine Zeile in der Konsole: `console.log` bei Erfolg, `console.error` bei einem Fehler.
