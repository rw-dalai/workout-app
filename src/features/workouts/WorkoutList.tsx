import type {Workout, WorkoutId} from "@/models/workout";
import {Button} from "@/components/ui/button";

type WorkoutListProps = {
  workouts: Workout[],
  onWorkoutToggle: (workout: Workout) => void,
  onWorkoutDelete: (id: WorkoutId) => void,
  onWorkoutsClear: () => void,
}

export function WorkoutList({workouts, onWorkoutToggle, onWorkoutDelete, onWorkoutsClear}: WorkoutListProps) {

  // RENDER: keine Workouts vorhanden
  if (workouts.length === 0) {
    return (
      <section className="flex flex-col items-start gap-2">
        <h2 className="text-xl font-semibold">Workout List</h2>
        <p>No workouts available</p>
      </section>
    )
  }

  return (
    <section className="flex flex-col items-start gap-2">
      <h2 className="text-xl font-semibold">Workout List</h2>
      {
        workouts.map(workout =>
          <div key={workout.id} className="flex items-center gap-2">

            <input type="checkbox"
               id={`workout-${workout.id}`}
               checked={workout.done}
               onChange={() => onWorkoutToggle(workout)}/>

            <label htmlFor={`workout-${workout.id}`}>{workout.title}</label>
            {workout.done && <span> - DONE</span>}

            {/* EVENT: der Klick geht mit der Id dieses Workouts nach oben */}
            {/* SHADCN: Button ist kopierter Code in components/ui, wir wählen nur variant und size */}
            <Button type="button" variant="ghost" size="icon" aria-label={`Delete ${workout.title}`}
               onClick={() => onWorkoutDelete(workout.id)}>❌</Button>
          </div>
        )
      }

      {/* EVENT: der Klick geht nach oben, es gibt nichts mitzugeben */}
      <Button type="button" variant="destructive" onClick={onWorkoutsClear}>Clear all</Button>
    </section>
  );
}
