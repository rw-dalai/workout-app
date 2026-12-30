import {useState} from "react";
import {createWorkout, deleteAllWorkouts, deleteWorkout, updateWorkout} from "./api/workouts.api";
import type {Workout, WorkoutId} from "./models/workout";
import {WorkoutList} from "./features/workouts/WorkoutList";
import {AddWorkout} from "./features/workouts/AddWorkout";

type AppProps = {
  initialWorkouts: Workout[],
}

export function App({initialWorkouts}: AppProps) {
  // STATE: der Startwert kommt vom Server. Nach einem await setWorkouts(current => ...), wenn der neue Stand vom alten abhängt
  const [workouts, setWorkouts] = useState<Workout[]>(initialWorkouts);

  // UPDATE: zuerst der Server, dann kommt das gespeicherte Workout aus der Antwort an die Stelle des alten
  async function handleWorkoutToggle(workout: Workout) {
    try {
      const updatedWorkout = {...workout, done: !workout.done};
      const savedWorkout = await updateWorkout(updatedWorkout);

      setWorkouts(current => current.map(currentWorkout =>
        // UPDATE: nur das eine Workout ändern
        currentWorkout.id === savedWorkout.id
          ? savedWorkout
          // UPDATE: die anderen bleiben, wie sie sind
          : currentWorkout)
      );
      console.log("Workout updated", savedWorkout);
    } catch (error) {
      console.error("Could not update workout", error);
    }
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

  // DELETE: zuerst der Server, dann liefert filter ein neues Array ohne das Workout mit dieser Id
  async function handleWorkoutDelete(id: WorkoutId) {
    try {
      await deleteWorkout(id);
      setWorkouts(current => current.filter(workout => workout.id !== id));
      console.log("Workout deleted", id);
    } catch (error) {
      console.error("Could not delete workout", error);
    }
  }

  // CLEAR: zuerst der Server, dann ersetzt ein neues, leeres Array die Liste
  async function handleWorkoutsClear() {
    try {
      await deleteAllWorkouts();
      setWorkouts([]);
      console.log("Workouts cleared");
    } catch (error) {
      console.error("Could not clear workouts", error);
    }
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
