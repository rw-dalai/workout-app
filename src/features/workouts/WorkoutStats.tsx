import {useWorkouts} from "./useWorkouts";

export function WorkoutStats() {
  // TANSTACK: dieselbe Liste wie in Workouts, sie kommt aus dem Cache und nicht über Props
  const {data: workouts, isPending, isError} = useWorkouts();

  if (isPending) {
    return <p>Loading workouts...</p>;
  }

  if (isError) {
    return <p className="error">Could not load workouts</p>;
  }

  // STATE: die Zahlen werden bei jedem Render aus der Liste berechnet und nie gespeichert
  const doneCount = workouts.filter(workout => workout.done).length;
  const openCount = workouts.length - doneCount;

  return (
    <section>
      <h2>My Progress</h2>
      <p>Workouts: {workouts.length}</p>
      <p>Done: {doneCount}</p>
      <p>Open: {openCount}</p>
    </section>
  )
}
