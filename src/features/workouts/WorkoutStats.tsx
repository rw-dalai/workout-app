import {useWorkouts} from "@/features/workouts/useWorkouts";

export function WorkoutStats() {
  // TANSTACK: dieselbe Liste wie in Workouts, sie kommt aus dem Cache und nicht über Props
  const {data: workouts, isPending, isError} = useWorkouts();

  if (isPending) {
    return <p>Loading workouts...</p>;
  }

  if (isError) {
    return <p className="text-destructive">Could not load workouts</p>;
  }

  // STATE: die Zahlen werden bei jedem Render aus der Liste berechnet und nie gespeichert
  const doneCount = workouts.filter(workout => workout.done).length;
  const openCount = workouts.length - doneCount;

  return (
    <section className="flex flex-col items-start gap-2">
      <h2 className="text-xl font-semibold">My Progress</h2>
      <p>Workouts: {workouts.length}</p>
      <p>Done: {doneCount}</p>
      <p>Open: {openCount}</p>
    </section>
  )
}
