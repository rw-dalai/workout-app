import {useState} from "react";
import type {Workout} from "./workout";
import {WorkoutList} from "./WorkoutList";
import {AddWorkout} from "./AddWorkout";

const initialWorkouts: Workout[] = [
  {id: "1", title: "Push Ups", done: false},
  {id: "2", title: "Sleeping", done: true},
];

export function App() {
  const listTitle = "Workout List";

  const [workouts, setWorkouts] = useState<Workout[]>(initialWorkouts);

  function handleWorkoutToggle(id: string) {
    setWorkouts(workouts.map(workout =>
      // UPDATE: nur das eine Workout ändern
      workout.id === id
        ? {...workout, done: !workout.done}
        // UPDATE: die anderen bleiben, wie sie sind
        : workout)
    );
  }

  // CREATE: der Spread kopiert die alten Workouts in ein neues Array, das neue Workout kommt ans Ende
  function handleWorkoutAdd(title: string) {
    // UUID: eine zufällige Id, die praktisch nie zweimal vorkommt
    const newWorkout: Workout = {id: crypto.randomUUID(), title: title, done: false};
    setWorkouts([...workouts, newWorkout]);
  }

  // DELETE: filter liefert ein neues, kürzeres Array ohne das Workout mit dieser Id
  function handleWorkoutDelete(id: string) {
    setWorkouts(workouts.filter(workout => workout.id !== id));
  }

  // CLEAR: ein neues, leeres Array ersetzt die Liste
  function handleWorkoutsClear() {
    setWorkouts([]);
  }

  return (
    <main>
      <WorkoutList
        title={listTitle}
        workouts={workouts}
        onWorkoutToggle={handleWorkoutToggle}
        onWorkoutDelete={handleWorkoutDelete}
        onWorkoutsClear={handleWorkoutsClear}/>

      {/* PROPS: der neue Titel kommt über den Callback nach oben */}
      <AddWorkout onWorkoutAdd={handleWorkoutAdd}/>
    </main>
  )
}
