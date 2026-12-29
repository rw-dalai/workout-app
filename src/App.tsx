import {useState} from "react";
import {createWorkout} from "./api/workouts.api";
import type {Workout, WorkoutId} from "./models/workout";
import {WorkoutList} from "./features/workouts/WorkoutList";
import {AddWorkout} from "./features/workouts/AddWorkout";

const initialWorkouts: Workout[] = [
  {id: 1, title: "Push Ups", done: false},
  {id: 2, title: "Sleeping", done: true},
];

export function App() {
  // STATE: Daten, die sich ändern und von denen das UI abhängt
  const [workouts, setWorkouts] = useState<Workout[]>(initialWorkouts);

  // UPDATE: map liefert ein neues Array gleicher Länge, ein Workout wird ersetzt
  function handleWorkoutToggle(workout: Workout) {
    const updatedWorkout = {...workout, done: !workout.done};

    setWorkouts(workouts.map(currentWorkout =>
      // UPDATE: nur das eine Workout ändern
      currentWorkout.id === updatedWorkout.id
        ? updatedWorkout
        // UPDATE: die anderen bleiben, wie sie sind
        : currentWorkout)
    );
  }

  // CREATE: Pessimistic Update, zuerst antwortet der Server, erst dann ändert sich die Liste
  async function handleWorkoutAdd(title: string) {
    try {
      const newWorkout = await createWorkout(title);
      setWorkouts(current => [...current, newWorkout]);
      console.log("Workout added", newWorkout);
    } catch (error) {
      console.error("Could not add workout", error);
    }
  }

  // DELETE: filter liefert ein neues, kürzeres Array ohne das Workout mit dieser Id
  function handleWorkoutDelete(id: WorkoutId) {
    setWorkouts(workouts.filter(workout => workout.id !== id));
  }

  // CLEAR: ein neues, leeres Array ersetzt die Liste
  function handleWorkoutsClear() {
    setWorkouts([]);
  }

  return (
    <main>
      <WorkoutList
        workouts={workouts}
        onWorkoutToggle={handleWorkoutToggle}
        onWorkoutDelete={handleWorkoutDelete}
        onWorkoutsClear={handleWorkoutsClear}/>
      {/* PROPS: der neue Titel kommt über den Callback nach oben */}
      <AddWorkout onWorkoutAdd={handleWorkoutAdd}/>
    </main>
  )
}
