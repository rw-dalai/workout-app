# React: Technical Background

Das Warum zu den Schritten im [Walkthrough](walkthrough.md). Alle Beispiele kommen aus der Workout App.

# Teil A: Überblick

> *Warum React, und wie gehen wir vor?*

## 1. Warum React

In Plain JavaScript bauen wir den DOM imperativ auf: Schleifen, `if`, `createElement` und Event Listener.

- *Plain JavaScript*

```html
<div id="list"></div>

<script>
  const workouts = [{id: 1, title: "Push Ups", done: false}];

  function render() {

    // 1. remove the old DOM by hand
    const list = document.getElementById("list");
    list.innerHTML = "";

    // 2. build every element by hand
    for (const workout of workouts) {

      const div = document.createElement("div");
      div.textContent = workout.title + (workout.done ? " - DONE" : "");

      // 3. add event listener
      div.addEventListener("click", () => {
        workout.done = !workout.done;
        render();
      });
      list.append(div);
    }
  }

  render();
</script>
```

In React beschreiben wir das UI deklarativ: wir sagen, was zu sehen sein soll, und React aktualisiert den DOM effizient.

- *React*

```tsx
{
  workouts.map(workout =>
    <div key={workout.id}>
      {workout.title}
      {workout.done && <span> - DONE</span>}
    </div>
  )
}
```

| | Plain JavaScript | React |
|---|---|---|
| Stil | imperativ: **wie** ändert sich der DOM | deklarativ: **was** soll zu sehen sein |
| DOM | `createElement`, `append`, `innerHTML` von Hand | React schreibt den DOM |
| Daten und UI | synchron halten wir selbst | das UI folgt dem State |
| Struktur | eine Datei, die wächst | Komponenten |

![Plain JavaScript baut alles neu, React ändert einen Knoten](_assets/react-vs-plain-dom.gif)

Gelb leuchtet jeder DOM Knoten, der neu erzeugt wird: links bei jedem Klick alle 14, rechts genau einer.

- **Declarative**: in React beschreiben wir das UI für einen State.
- **UI = fn(State)**: derselbe State ergibt immer dasselbe UI.
- **Efficient**: React vergleicht altes und neues JSX und aktualisiert den DOM *in the most efficient way*.

## 2. Thinking in React

Thinking in React ist das Vorgehen, mit dem wir ein UI bauen: vom Mockup in sechs Schritten zur App.

<img src="_assets/react-thinking.png" alt="Thinking in React" width="70%" style="padding: 16px 32px">

| Schritt | Frage | In der Workout App |
|---|---|---|
| 1. Build a static version | Wie sieht es aus? | alles in `App`, die Daten hardcoded |
| 2. Break UI into a component hierarchy | Welche Komponenten gibt es? | `App`, `WorkoutList`, `AddWorkout` |
| 3. Find the minimal UI state | Was ändert sich? | die Liste der Workouts |
| 4. Identify where the state lives | Wer braucht ihn? | `App`, der gemeinsame Parent |
| 5. Pass state down | Wie kommt er nach unten? | Props `title` und `workouts` |
| 6. Notify the parent | Wie kommt ein Event nach oben? | Callback `onWorkoutToggle` |

- **Static First**: zuerst das Markup, dann State und Events.
- **Separation of Concerns**: jede Komponente hat genau eine Aufgabe.

# Teil B: Bausteine

> *Woraus besteht das UI?*

## 3. Component

Eine Komponente ist ein Baustein des UI: eine Funktion, die JSX zurückgibt. `App`, `WorkoutList` und `AddWorkout` sind unsere drei.

- *App.tsx*

```tsx
function WorkoutList() {
  return (
    <section>
      <h2>Workout List</h2>
    </section>
  )
}

export function App() {
  return (
    <main>
      <WorkoutList/>
    </main>
  )
}
```

- **Component**: eine JavaScript Funktion, die JSX zurückgibt. React ruft sie auf, nicht wir.
- **PascalCase**: `<WorkoutList/>` ist eine Komponente, `<section>` ein HTML Element.
- **Pure**: gleiche Props ergeben gleiches JSX.

## 4. JSX

JSX ist Markup direkt im JavaScript, es sieht aus wie HTML. So stehen Markup und Logik einer Komponente an einem Ort.

- *App.tsx*

```tsx
function WorkoutList() {
  const title = "Workout List";

  // the component returns JSX: one root element
  return (
    <section className="workout-list">

      {/* dynamic: { } switches to JavaScript */}
      <h2>{title}</h2>

      {/* static: plain markup */}
      <p>No workouts available</p>
    </section>
  )
}
```

- **JSX**: JavaScript XML, eine Syntax für Markup in JavaScript.
- **Expression**: `{ }` wechselt von Markup zu JavaScript.
- **camelCase**: Attribute schreiben wir in camelCase, `class` heißt `className`.

## 5. Decomposition

Ohne Komponenten wäre das UI eine einzige Funktion. Darum zerlegen wir das Mockup in einen Component Tree.

### Social Media Feed

<img src="_assets/react-components.png" alt="Feed: Mockup und Component Tree" width="85%">

- **Component Tree**: `App` ist der Parent von `Header`, `Navigation` und `Feed`.
- **Composition**: `Feed` rendert `Post`, `Post` rendert `Avatar` und `LikeButton`.
- **Reuse**: `Post` wird dreimal verwendet, `Avatar` im `Header` und in jedem `Post`.

### Workout App

<img src="_assets/react-components-workout.png" alt="Workout App: Mockup und Component Tree" width="85%">

- **Component Tree**: `App` ist der Parent von `WorkoutList` und `AddWorkout`.
- **Composition**: `App` rendert beide Child Components nebeneinander in `<main>`.

### Was Komponenten lösen

| Problem ohne Komponenten | Lösung |
|---|---|
| eine Funktion mit dem gesamten Markup | **Separation of Concerns**: jede Komponente hat eine Aufgabe |
| dasselbe Markup mehrfach kopiert | **Reuse**: einmal schreiben, mehrfach verwenden |
| Markup, Logik und State vermischt | **Encapsulation**: jede Komponente kapselt ihr Markup, ihre Logik und ihren State |

## 6. Entry Point: `main.tsx`

`main.tsx` ist der Einstieg der App: die Datei hängt die Komponente `App` in die `index.html`.

- *main.tsx*

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- **Entry Point**: `createRoot(...).render(<App />)` startet die App in `<div id="root">`.
- **Named Export**: `App.tsx` exportiert mit `export function App`, `main.tsx` importiert mit `import { App }`.
- **Global CSS**: `main.tsx` importiert `index.css`, im JSX greift `className` auf die Klassen zu.

### Initial Render

Beim Start rendert React die ganze App zum ersten Mal.

![Vom Mockup zu den Pixeln](_assets/react-1.png)

| Wer | Was |
|---|---|
| **Developer** | zerlegt das Mockup in Komponenten und schreibt ihr JSX |
| **React** | Render: ruft die Komponenten auf. Commit: baut aus dem JSX den DOM Tree |
| **Browser** | Paint: zeichnet den DOM Tree als Pixel |

- **Initial Render**: React ruft `App` und alle Child Components auf und baut aus dem JSX den DOM.
- **DOM Tree**: im DOM stehen nur HTML Elemente, keine Komponenten.
- **StrictMode**: rendert im Dev Mode jede Komponente zweimal, darum das doppelte `console.log`.

# Teil C: Daten anzeigen

> *Wie kommen Daten ins UI?*

## 7. Props: Daten nach unten

Props sind die Parameter einer Komponente. `App` übergibt damit `title` und `workouts` an `WorkoutList`.

<img src="_assets/react-flow.png" alt="Daten nach unten, Events nach oben" width="55%">

- *App.tsx*

```tsx
// Parent: App passes title and workouts down as props
export function App() {
  const appTitle = "Workout List";
  const appWorkoutList = initialWorkouts;

  return (
    <main>
      {/* left: the name of the prop, right in { }: the value */}
      <WorkoutList
        title={appTitle}
        workouts={appWorkoutList}/>
    </main>
  )
}
```

```tsx
// the props of WorkoutList and their types
type WorkoutListProps = {
  title: string,
  workouts: Workout[],
}

// Child: WorkoutList receives the props as parameters
function WorkoutList({title, workouts}: WorkoutListProps) {
  return (
    <section>
      <h2>{title}</h2>
    </section>
  )
}
```

```tsx
// so geht es auch: without destructuring
function WorkoutList(props: WorkoutListProps) {
  const title = props.title;
  const workouts = props.workouts;
```

- **Props Object**: React übergibt alle Props als ein Objekt, Destructuring liest die Werte.
- **Read-only**: eine Komponente ändert ihre Props nie.
- **One-Way Data Flow**: Daten gehen vom Parent zum Child, nie zurück.

## 8. Lists und key

Aus einem Array wird mit `map` eine Liste im UI. Ändert sich die Liste, erkennt React am `key`, welches Element neu, gelöscht oder gleich geblieben ist.

### map mit key

- *App.tsx*

```tsx
{
  workouts.map(workout =>
    <div key={workout.id} className="workout-list-elem">
      ...
    </div>
  )
}
```

- **List Rendering**: `map` macht aus jedem Workout ein JSX Element.
- **`key`**: identifiziert ein Element in der Liste. Eindeutig und stabil, darum die `id` des Workouts.
- **Efficient**: mit dem `key` ändert React nur das betroffene Element im DOM, nicht die ganze Liste.

### map ohne key

Fehlt der `key`, rendert React die Liste trotzdem und meldet es in der Konsole.

- *App.tsx*

```tsx
{
  workouts.map(workout =>
    <div className="workout-list-elem">
      ...
    </div>
  )
}
```

![React Warnung in der Konsole](_assets/key-console.png)

## 9. Conditional Rendering

Conditional Rendering zeigt einen Teil des UI nur unter einer Bedingung, zum Beispiel "- DONE" nur bei erledigten Workouts.

- *App.tsx*

```tsx
// 1. early return: a whole special case
if (workouts.length === 0) {
  return (
    <section>
      <h2>{title}</h2>
      <p>No workouts available</p>
    </section>
  )
}

// 2. && : show it or show nothing
{workout.done && <span> - DONE</span>}

// 3. ternary: one or the other (not in the app yet)
<span>{workout.done ? "DONE" : "OPEN"}</span>
```

| Weg | Wann |
|---|---|
| Early Return | die ganze Komponente rendert etwas anderes |
| `&&` | ein Element wird gerendert oder nicht |
| Ternary | es gibt zwei Varianten |

- **`&&`**: ist die linke Seite `true`, rendert React die rechte Seite, sonst nichts.

# Teil D: Events

> *Wie reagiert die App auf den User?*

## 10. Event Handler: onClick

Ein Event ist etwas, das der User tut. Der Event Handler ist die Funktion, die darauf reagiert. In der Workout App gibt es drei Events.

| Event | Prop | Element | Wann |
|---|---|---|---|
| click | `onClick` | Button | der User klickt |
| change | `onChange` | Input | der User tippt oder hakt ab |
| submit | `onSubmit` | Form | der User schickt das Formular ab |

- *Plain JavaScript*

```html
<button id="add">Add</button>

<script>
  document.getElementById("add").addEventListener("click", (event) => {
    console.log("Button is clicked", event.target);
  });
</script>
```

- *React*

```tsx
function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
  console.log("Button is clicked", event.target);
}

<button type="submit" onClick={handleClick}>Add</button>
```

- **Event Handler**: die Funktion, die auf ein Event reagiert, bei uns `handle...`.
- **Registrierung**: `addEventListener` braucht das Element aus dem DOM, `onClick` steht direkt im JSX.
- **Function Reference**: `onClick={handleClick}` übergibt die Funktion. `onClick={handleClick()}` ruft sie schon beim Render auf.

## 11. Event Object: onChange

Jeder Event Handler bekommt ein Event Object als Parameter: es sagt, was passiert ist und an welchem Element.

- *Plain JavaScript*

```html
<input id="title" type="text">

<script>
  document.getElementById("title").addEventListener("input", (event) => {
    console.log("Input has changed", event.target.value);
  });
</script>
```

- *React*

```tsx
function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
  console.log("Input has changed", event.target.value);
}

<input id="title" type="text" onChange={handleChange}/>
```

- **Event Object**: der Parameter des Handlers, `event.target` ist das auslösende Element.
- **`onChange`**: feuert bei jedem Tastendruck, wie das Browser Event `input`.

## 12. Form Submit: onSubmit

Beim Submit schickt der Browser das Formular an den Server und lädt die Seite neu. In React fangen wir das Event ab.

- *Plain JavaScript*

```html
<form id="form">
  <input type="text">
  <button type="submit">Add</button>
</form>

<script>
  document.getElementById("form").addEventListener("submit", (event) => {
    event.preventDefault();
    console.log("Form is submitted", event.target);
  });
</script>
```

- *React*

```tsx
function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
  // hey browser! dont submit the form to the server!
  event.preventDefault();
  console.log("Form is submitted", event.target);
}

<form onSubmit={handleSubmit}>
  <input id="title" type="text" onChange={handleChange}/>
  <button type="submit" onClick={handleClick}>Add</button>
</form>
```

- **`event.preventDefault()`**: verhindert den Page Reload beim Submit.
- **`type="submit"`**: Klick und Enter lösen zuerst `click` aus, dann `submit`. Mit `type="button"` gibt es nur `click`.

# Teil E: State

> *Wie ändern sich die Daten?*

## 13. State

### Was ist State

Daten, die sich ändern und von denen das UI abhängt.

<img src="_assets/react-state.png" alt="State und Data" width="520">


### State as the Source of Truth

Wir ändern den State, und React ändert das UI !

<img src="_assets/react-state-loop.png" alt="State und UI als Kreislauf" width="60%">


### Identify State

| In der App | State? | Warum |
|---|---|---|
| `workouts` | ja | `done` ändert sich, das UI hängt davon ab |
| `title` | nein | ändert sich nie, eine Konstante reicht |
| Anzahl der Workouts | derived | Derived State: `workouts.length` |

- **Minimal State**: State ist nur, was sich ändert und sich nicht aus anderem State berechnen lässt.

## 14. useState

Eine lokale Variable überlebt den nächsten Render nicht, und ihre Änderung löst keinen Re-Render aus. Darum `useState`.

- *App.tsx*

```tsx
// so nicht: a local variable
let workouts: Workout[] = initialWorkouts;

function handleWorkoutToggle(id: number) {
  workouts = workouts.map(...);     // 1. no re-render, the UI stays the same
}                                   // 2. on the next render it is initialWorkouts again
```

```tsx
// so schon: state
const [workouts, setWorkouts] = useState<Workout[]>(initialWorkouts);

function handleWorkoutToggle(id: number) {
  setWorkouts(workouts.map(...));   // triggers a re-render, React keeps the value
}
```

<img src="_assets/react-usestate.png" alt="Die drei Teile von useState" width="80%">

- **`useState`**: React merkt sich den Wert zwischen den Renders, die Setter Function löst den Re-Render aus.
- **Hook**: eine Funktion von React, die mit `use` beginnt. `useState` ist unser erster Hook.
- **Rules of Hooks**: nur auf dem Top Level, nie in `if`, Schleife oder Event Handler.

## 15. Re-Render

Nach jeder State-Änderung rendert React neu: Render berechnet das UI, Commit schreibt die Unterschiede in den DOM.

![Trigger, Render, Commit, Paint](_assets/react-rerender.png)

| Phase | Wer | Was passiert |
|---|---|---|
| Trigger | **Developer** | unser Code ruft `setWorkouts` mit einer neuen Referenz auf |
| Render | **React** | ruft die Komponente und alle Child Components auf, vergleicht altes und neues JSX |
| Commit | **React** | schreibt nur die Unterschiede in den DOM |
| Paint | **Browser** | zeichnet die geänderten Pixel |

- **Trigger**: nur die Setter Function mit einer neuen Referenz löst einen Render aus.
- **Re-Render**: React rendert die Komponente mit dem State und alle ihre Child Components.

### State as a Snapshot

In einem Render ist der State fix, wie ein Foto. `setWorkouts` ändert nicht die Variable, sondern bestellt den nächsten Render.

- *App.tsx*

```tsx
function handleWorkoutToggle(id: number) {
  setWorkouts(workouts.map(...));

  console.log(workouts);   // still the old array
}
```

<img src="_assets/react-snapshot.png" alt="State as a Snapshot" width="85%">

- **Snapshot**: `workouts` ist in einem Render eine Konstante, auch nach `setWorkouts`.
- **Next Render**: den neuen Wert sieht erst der nächste Aufruf von `App`.

📖 Nachlesen: [React Internals](#teil-h-react-internals)

## 16. Mutable und Immutable Change

**Never change, always replace:** ein Mutable Change ändert das Array, aber nicht die Referenz, und React rendert nicht. Darum immer ein Immutable Change, also ein neues Array.

- *App.tsx*

```tsx
workouts[0].done = true;              // so nicht: mutable change, same reference, no re-render
setWorkouts(workouts);

setWorkouts(workouts.map(workout =>   // so schon: immutable change, new reference, re-render
  workout.id === id
    ? {...workout, done: !workout.done}
    : workout)
);
```

<img src="_assets/react-replace.png" alt="Mutable Change und Immutable Change" width="90%">

| Operation | Ausdruck | Ergebnis | In der App |
|---|---|---|---|
| Update | `workouts.map(...)` | gleich lang, ein Element ersetzt | `handleWorkoutToggle` |
| Create | `[...workouts, newWorkout]` | altes Array plus ein Element | kommt noch |
| Delete | `workouts.filter(...)` | ein Element weniger | kommt noch |
| Clear All | `[]` | leer | kommt noch |

- **Mutable Change**: `push`, `splice` und `workouts[0].done = true` ändern das alte Array.
- **Immutable Change**: Spread, `map` und `filter` erzeugen ein neues Array.

📖 Nachlesen: [JavaScript Werkzeuge](#26-javascript-für-react)

# Teil F: Sharing State

> *Wie teilen sich Komponenten den State?*

## 17. Lifting State Up

Brauchen zwei Komponenten denselben State, wandert er in den gemeinsamen Parent. Bei uns brauchen `WorkoutList` und `AddWorkout` die Workouts, darum liegt er in `App`.

<img src="_assets/react-lifting.png" alt="Lifting State Up" width="85%">

- **Lifting State Up**: gemeinsamer State wandert in den nächsten gemeinsamen Parent.
- **Single Owner**: nur `App` ruft `setWorkouts` auf.

## 18. Callbacks: Events nach oben

Der State gehört `App`. Damit `WorkoutList` ein Workout abhaken kann, übergibt `App` eine Funktion als Prop.

<img src="_assets/react-flow.png" alt="Daten nach unten, Events nach oben" width="55%">

- *App.tsx*

```tsx
// 1. App writes the function, only App knows how to update the state
function handleWorkoutToggle(id: number) {
  setWorkouts(workouts.map(...));
}

// 2. App passes the function down as a prop
<WorkoutList
  title={title}
  workouts={workouts}
  onWorkoutToggle={handleWorkoutToggle}/>

// 3. WorkoutList receives the function
type WorkoutListProps = {
  title: string,
  workouts: Workout[],
  onWorkoutToggle: (id: number) => void,
}

// 4. WorkoutList calls the function, the id travels up as the argument
<input type="checkbox" onChange={() => onWorkoutToggle(workout.id)}/>
```

- **Callback**: eine Funktion als Prop, das Child ruft sie später auf.
- **Naming**: die Prop heißt `on...`, der Handler im Parent `handle...`, es ist dieselbe Funktion.
- **Inverse Data Flow**: das Event geht per Callback nach oben, der neue State kommt als Prop nach unten.

# Teil G: Forms

> *Wie kommen Eingaben in den State?*

## 19. Controlled und Uncontrolled Inputs

Jedes Input hat einen Wert. Die Frage ist, wer ihn hält: der State (controlled) oder der DOM (uncontrolled).

### Checkbox

- *App.tsx*

```tsx
// uncontrolled: the DOM holds the value
<input type="checkbox" defaultChecked={workout.done}/>

// controlled: the state holds the value
<input type="checkbox" checked={workout.done} onChange={() => onWorkoutToggle(workout.id)}/>
```

Nach einem Klick auf "Push Ups":

| uncontrolled | controlled |
|---|---|
| <img src="_assets/controlled-checkbox-2.png" width="300"> | <img src="_assets/controlled-checkbox-3.png" width="300"> |
| Haken, aber kein "- DONE" | Haken und "- DONE" |

- **Uncontrolled**: `defaultChecked` setzt nur den Startwert. Der DOM ändert sich, der State nicht.
- **Controlled**: `checked` plus `onChange`. Der State ist die Single Source of Truth, das UI folgt ihm.

### Textfeld

- *App.tsx*

```tsx
// uncontrolled: the DOM holds the text
<input type="text" onChange={handleChange}/>

// controlled: the state holds the text
const [title, setTitle] = useState("");

<input type="text" value={title} onChange={event => setTitle(event.target.value)}/>
<p>{title.length} characters</p>
```

Nach dem Tippen von "Run":

| uncontrolled | controlled |
|---|---|
| <img src="_assets/controlled-text-2.png" width="300"> | <img src="_assets/controlled-text-3.png" width="300"> |
| Text im Feld, der State kennt ihn nicht | Text im Feld und im State |

- **`value` und `checked`**: bei Text heißt die Prop `value`, bei der Checkbox `checked`.
- **Trade-off**: controlled kostet bei jedem Tastendruck einen Re-Render, dafür kann das UI sofort reagieren.

### Ohne onChange

Ein Controlled Input ohne `onChange` lässt sich nicht bedienen, React meldet das in der Konsole.

- *App.tsx*

```tsx
<input type="checkbox" checked={workout.done}/>
```

![React Warnung in der Konsole](_assets/controlled-console.png)

- **Read-only Input**: der State ändert sich nie, also setzt React das Feld nach jedem Klick zurück.

## 20. React Hook Form und Zod

Ein Titel braucht mindestens drei Zeichen. Zod sagt, **was** gültig ist, React Hook Form sagt, **wann** validiert wird.

```bash
npm install react-hook-form zod @hookform/resolvers
```

| Package | Aufgabe |
|---|---|
| `zod` | das Schema: **was** ist gültig, zum Beispiel "mindestens 3 Zeichen" |
| `react-hook-form` | das Formular: **wann** wird validiert, dazu die Werte und die Fehler |
| `@hookform/resolvers` | verbindet die zwei |

### Zod: das Schema

- *App.tsx*

```tsx
// FORM: the schema says what is valid
const workoutSchema = z.object({
  title: z.string().trim().min(3, "At least 3 characters are required"),
});

// FORM: the type comes from the schema
type WorkoutFormData = z.infer<typeof workoutSchema>;   // { title: string }
```

- **`z.object`**: das Schema für ein Objekt, ein Property je Feld.
- **Validation Rules**: `z.string().trim().min(3, "...")` baut die Regeln eines Felds auf, am Ende steht die Fehlermeldung.
- **`z.infer`**: leitet den TypeScript Typ aus dem Schema ab.

### React Hook Form: das Formular

- *App.tsx*

```tsx
function AddWorkout() {

  // FORM: React Hook Form holds the values of the form, we need no useState
  const {register, formState, reset, handleSubmit} = useForm<WorkoutFormData>({
    // FORM: Zod says WHAT is valid, mode says WHEN we validate
    resolver: zodResolver(workoutSchema),
    mode: "onTouched",
    defaultValues: {title: ""},
  });

  // FORM: only called if the data is valid
  function handleValidSubmit(data: WorkoutFormData) {
    console.log("Form is submitted", data.title);
    reset();
  }

  return (
    <section>
      <h2>New Workout</h2>
      <form onSubmit={handleSubmit(handleValidSubmit)}>
        <label htmlFor="title">Title</label>
        {/* FORM: register connects the input element to React Hook Form */}
        <input id="title" type="text" {...register("title")}/>
        {formState.errors.title && <p>{formState.errors.title.message}</p>}
        <button type="submit">Add</button>
      </form>
    </section>
  )
}
```

- **`register("title")`**: verbindet das `<input>` mit dem Formular. Das Input bleibt uncontrolled.
- **`formState.errors`**: die Validation Errors je Feld.
- **`handleSubmit(handleValidSubmit)`**: verbindet das Submit Event mit unserem Handler. Der Ablauf steht im nächsten Abschnitt.
- **`reset()`**: setzt alle Felder auf die `defaultValues` zurück.
- **`mode: "onTouched"`**: validiert beim ersten Blur, danach bei jedem Change.

### Submit: der Ablauf

Der User tippt einen Titel und klickt auf Add. Bis unsere Funktion läuft, sind es fünf Schritte.

- *App.tsx*

```tsx
<form onSubmit={handleSubmit(handleValidSubmit)}>
```

![Vom Klick bis zum Handler](_assets/react-hook-form-submit.png)

| Schritt | Was passiert |
|---|---|
| 1. Render | `handleSubmit(handleValidSubmit)` liefert eine neue Funktion, sie hängt an `onSubmit` |
| 2. Klick | der User klickt auf Add oder drückt Enter, der Browser löst `submit` aus |
| 3. Submit | React ruft die Funktion aus Schritt 1 mit dem Event auf |
| 4. Prüfen | React Hook Form ruft `preventDefault` auf und prüft die Werte gegen das Schema |
| 5. Gültig | React Hook Form ruft `handleValidSubmit` mit den Daten auf, nicht mit dem Event |
| 5. Ungültig | React Hook Form füllt `formState.errors`, unsere Funktion läuft nicht |

- **Vergleich mit Kapitel 12**: dort schreiben wir `preventDefault` und die Prüfung selbst, hier macht beides React Hook Form.

### Geht es auch ohne Zod?

Ja, React Hook Form validiert einfache Regeln auch selbst, direkt bei `register`.

- *App.tsx*

```tsx
// so geht es auch: the rules stand at the input
<input {...register("title", {
  required: "Title is required",
  minLength: { value: 3, message: "At least 3 characters are required" },
})}/>

// so schreiben wir es: the rules stand in the schema
<input {...register("title")}/>
```

| | Inline bei `register` | Zod Schema |
|---|---|---|
| Wo stehen die Regeln | verteilt im JSX | an einem Ort |
| Typ der Daten | von Hand | mit `z.infer` aus dem Schema |
| Wiederverwenden | nein | ja, auch außerhalb des Formulars |

- **Schema First**: mit Zod kommen Regeln und Typ aus einem Schema.

# Teil H: React Internals

> *Wie macht React das intern?*

## 21. Von setWorkouts bis zum DOM

Kapitel 15 sagt, **was** bei einem Re-Render passiert. Dieser Teil zeigt, **wie** React es macht. Ein Klick auf "Push Ups" ruft `setWorkouts` auf. Von dort bis zum Pixel sind es fünf Schritte.

![Vom State zum DOM](_assets/react-internals-flow.png)

| Schritt | Was passiert |
|---|---|
| 1. Compare | React vergleicht Old State und New State mit `Object.is`. Gleiche Referenz: kein Render |
| 2. Render | React ruft die Komponente und alle Child Components auf und sammelt das neue JSX |
| 3. Diff | React vergleicht das neue Virtual DOM mit dem alten |
| 4. Commit | React schreibt nur die Unterschiede in den DOM |
| 5. Paint | der Browser zeichnet die geänderten Pixel |

- **Old State und New State**: React vergleicht die Referenz, nicht den Inhalt. Darum der Immutable Change.

## 22. Render: wer wird neu aufgerufen

React rendert nicht die ganze App, sondern die Komponente mit dem State und alles darunter.

<img src="_assets/react-internals-subtree.png" alt="Der Subtree wird neu gerendert" width="75%">

- **Subtree**: ändert sich der State in `Feed`, ruft React `Feed`, `Post`, `Avatar` und `LikeButton` auf.
- **Siblings**: `Header` und `Navigation` werden nicht aufgerufen.
- **Workout App**: unser State liegt in `App`, darum rendert bei uns immer der ganze Baum.

## 23. Virtual DOM

JSX ist kein HTML. Aus dem JSX wird ein Baum aus JavaScript Objekten, das Virtual DOM.

![JSX, Virtual DOM und DOM](_assets/react-internals-vdom.png)

- **React Element**: ein Objekt, das ein Element beschreibt: Typ, Props und Children.
- **Virtual DOM**: der gebräuchliche Name für den Baum aller React Elements. Er liegt nur im Speicher.
- **DOM**: der echte Baum im Browser. React ändert ihn nur im Commit.

## 24. Reconciliation

React vergleicht das neue Virtual DOM mit dem alten und findet die Unterschiede. Das heißt Reconciliation.

![Altes und neues Virtual DOM](_assets/react-internals-diff.png)

- **Diffing**: gleiche Knoten bleiben, geänderte werden aktualisiert, neue eingefügt.
- **Minimal Update**: nach dem Klick auf "Push Ups" sind es zwei Änderungen im DOM, nicht die ganze Liste.
- **`key`**: in einer Liste erkennt React am `key`, welcher alte Knoten zu welchem neuen gehört.

## 25. Fiber

Eine Funktion vergisst ihre Variablen nach jedem Aufruf. Den State merkt sich React im Fiber Tree.

![Component und Fiber Tree](_assets/react-internals-fiber.png)

- **Fiber**: ein Objekt je Komponente, in dem React ihren State und ihre Hooks speichert.
- **Fiber Tree**: alle Fibers zusammen, er bleibt zwischen den Renders bestehen.
- **`useState`**: liest bei jedem Render den aktuellen Wert aus dem Fiber von `App`.

# Teil I: JavaScript und TypeScript

> *Welche Sprachmittel braucht React?*

## 26. JavaScript für React

Fünf Sprachmittel aus JavaScript stecken in fast jeder Zeile der Workout App.

### Arrow Function

```ts
function isDone(workout: Workout) { return workout.done; }   // function declaration
const isDone = (workout: Workout) => workout.done;            // arrow function: the same, shorter

workouts.map(workout => workout.title)   // one parameter: no ( ) needed
() => onWorkoutToggle(workout.id)        // no parameter: empty ( )
```

- **Arrow Function**: die kurze Schreibweise für eine Funktion: `Parameter => Ergebnis`.
- **Implicit Return**: ohne `{ }` ist der Ausdruck rechts das Ergebnis, ohne `return`.

### Destructuring

```ts
const [workouts, setWorkouts] = useState<Workout[]>(initialWorkouts);   // array: by position
function WorkoutList({title, workouts}: WorkoutListProps)               // object: by name
```

- **Pattern**: Arrays werden nach Position zerlegt, Objekte nach Property Name.

### Spread

```ts
const copy = {...workout, done: !workout.done};   // object: all old properties, done is replaced
const more = [...workouts, newWorkout];           // array: all old workouts plus the new one
```

- **Shallow Copy**: `...` kopiert Elemente oder Properties in ein neues Array oder Objekt.

### map

```ts
// Workout[] -> string[]: every workout becomes its title
const titles = workouts.map(workout => workout.title);
```

- **Transform Function**: der Callback bildet jedes Element ab, aus `T[]` wird `U[]` gleicher Länge.

### filter

```ts
// Workout[] -> Workout[]: only the workouts that are not done
const open = workouts.filter(workout => !workout.done);
```

- **Predicate Function**: der Callback gibt ein Boolean zurück, nur Elemente mit `true` bleiben.

## 27. TypeScript für React

TypeScript ist JavaScript mit Typen. Der Editor meldet Fehler schon beim Schreiben, nicht erst im Browser.

### Type

```ts
type Workout = {
  id: number,
  title: string,
  done: boolean,
}

const workout: Workout = {id: 1, title: "Push Ups"};   // error: done is missing
```

- **Type**: beschreibt die Form eines Objekts: welche Properties es hat und welchen Typ jedes hat.
- **Type Annotation**: `: Workout` hinter dem Namen legt den Typ einer Variable oder eines Parameters fest.

### Props Type

```tsx
type WorkoutListProps = {
  title: string,
  workouts: Workout[],
}

function WorkoutList({title, workouts}: WorkoutListProps) { ... }

<WorkoutList title={title}/>   // error: workouts is missing
```

- **Props Type**: der Typ aller Props einer Komponente, bei uns heißt er `...Props`.
- **`Workout[]`**: ein Array, in dem nur Workouts stehen.

### Function Type

```ts
type WorkoutListProps = {
  onWorkoutToggle: (id: number) => void,
}
```

- **Function Type**: `(Parameter) => Rückgabetyp`, hier eine Funktion, die eine `id` bekommt.
- **`void`**: die Funktion gibt nichts zurück.

### Generics

```ts
const [workouts, setWorkouts] = useState<Workout[]>(initialWorkouts);

const [title, setTitle] = useState("");   // TypeScript infers string
```

- **Generic**: `<Workout[]>` sagt `useState`, welchen Typ der State hat.
- **Type Inference**: aus `""` leitet TypeScript `string` selbst ab, dann braucht es kein `< >`.

### Event Types

```tsx
function handleClick(event: React.MouseEvent<HTMLButtonElement>) { ... }
function handleChange(event: React.ChangeEvent<HTMLInputElement>) { ... }
function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) { ... }
```

- **Event Type**: `React.` plus die Art des Events, in `< >` steht das Element.
- **Autocomplete**: durch den Typ kennt der Editor `event.target.value`.
