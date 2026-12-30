import type {Workout, WorkoutId} from "../models/workout";

// API: eine Funktion pro Request an /api/workouts, die Komponenten rufen fetch nie selbst auf

// PROBLEM DETAILS: RFC 9457, so antworten beide Backends bei 4xx und 5xx, siehe GlobalExceptionHandler in Java und C#
// {
//   "type": "about:blank",
//   "title": "Conflict",
//   "status": 409,
//   "detail": "A workout with this title already exists",
//   "instance": "/api/workouts"
// }
type ProblemDetails = {
  title: string,
  status: number,
  detail?: string,
}

// ERROR: liest die Meldung aus den Problem Details, ohne JSON oder ohne detail bleibt nur der Status
async function readErrorMessage(response: Response): Promise<string> {
  try {
    const problem: ProblemDetails = await response.json();
    return problem.detail ?? `HTTP ${response.status}`;
  } catch {
    return `HTTP ${response.status}`;
  }
}

// READ: GET antwortet mit 200 und allen Workouts
export async function getAllWorkouts(): Promise<Workout[]> {
  const response = await fetch("/api/workouts");
  // FETCH: wirft nur ohne Antwort, 404 oder 500 sind normale Antworten, darum response.ok
  if (!response.ok) {
    throw new Error(await readErrorMessage(response));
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
    throw new Error(await readErrorMessage(response));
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
    throw new Error(await readErrorMessage(response));
  }
  return response.json();
}

// DELETE: die Antwort 204 hat keinen Body, also kein response.json()
export async function deleteWorkout(id: WorkoutId): Promise<void> {
  const response = await fetch(`/api/workouts/${id}`, {method: "DELETE"});
  if (!response.ok) {
    throw new Error(await readErrorMessage(response));
  }
}

// CLEAR: DELETE ohne Id antwortet mit 204, danach ist die Liste am Server leer
export async function deleteAllWorkouts(): Promise<void> {
  const response = await fetch("/api/workouts", {method: "DELETE"});
  if (!response.ok) {
    throw new Error(await readErrorMessage(response));
  }
}
