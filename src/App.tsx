import type {Workout} from "./models/workout";
import {WorkoutList} from "./features/workouts/WorkoutList";
import {AddWorkout} from "./features/workouts/AddWorkout";
import {useWorkouts} from "./features/workouts/useWorkouts";

type AppProps = {
  initialWorkouts: Workout[],
}

export function App({initialWorkouts}: AppProps) {
  // HOOK: jeder Aufruf von useWorkouts hat seinen eigenen State
  const {workouts, handleWorkoutToggle, handleWorkoutAdd, handleWorkoutDelete, handleWorkoutsClear} = useWorkouts(initialWorkouts);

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
