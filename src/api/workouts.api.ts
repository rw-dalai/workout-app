import type {Workout, WorkoutId} from "../models/workout";

// API: eine Funktion pro Request an /api/workouts, die Komponenten rufen fetch nie selbst auf

// READ: GET antwortet mit 200 und allen Workouts
export async function getAllWorkouts(): Promise<Workout[]> {
  const response = await fetch("/api/workouts");
  // FETCH: wirft nur ohne Antwort, 404 oder 500 sind normale Antworten, darum response.ok
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}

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

// UPDATE: PUT schickt title und done, die Antwort 200 bringt das geänderte Workout zurück
export async function updateWorkout(updatedWorkout: Workout): Promise<Workout> {
  const response = await fetch(`/api/workouts/${updatedWorkout.id}`, {
    method: "PUT",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({title: updatedWorkout.title, done: updatedWorkout.done}),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}

// DELETE: die Antwort 204 hat keinen Body, also kein response.json()
export async function deleteWorkout(id: WorkoutId): Promise<void> {
  const response = await fetch(`/api/workouts/${id}`, {method: "DELETE"});
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
}

// CLEAR: DELETE ohne Id antwortet mit 204, danach ist die Liste am Server leer
export async function deleteAllWorkouts(): Promise<void> {
  const response = await fetch("/api/workouts", {method: "DELETE"});
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
}
