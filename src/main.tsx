import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {App} from './App.tsx'
import {getAllWorkouts} from './api/workouts.api.ts'

const root = createRoot(document.getElementById('root')!);

// TODO: Quick Fix, die Liste lädt einmal vor dem ersten Render. Sauber wird es mit useEffect
try {
  // READ: getAllWorkouts fragt den Server nach der Liste, bevor React rendert. await wartet auf die Antwort
  const workouts = await getAllWorkouts();

  root.render(
    <StrictMode>
      <App initialWorkouts={workouts}/>
    </StrictMode>,
  )
} catch (error) {
  // ERROR: keine Liste, keine App, der User sieht, warum
  console.error("Could not load workouts", error);
  root.render(<p className="error">Could not load workouts</p>);
}
