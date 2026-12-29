import type {Workout} from "../models/workout";

// API: eine Funktion pro Request an /api/workouts, die Komponenten rufen fetch nie selbst auf

// CREATE: POST antwortet mit 201 und dem neuen Workout, der Server vergibt die Id
export async function createWorkout(title: string): Promise<Workout> {
  const response = await fetch("/api/workouts", {
    method: "POST",
    // BODY: JSON Text, der Header sagt dem Server, was es ist
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({title: title}),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}
