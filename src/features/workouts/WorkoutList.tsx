import type {Workout, WorkoutId} from "../../models/workout";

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
      <section>
        <h2>Workout List</h2>
        <p>No workouts available</p>
      </section>
    )
  }

  return (
    <section>
      <h2>Workout List</h2>
      {
        workouts.map(workout =>
          <div key={workout.id} className="workout-list-elem">

            <input type="checkbox"
               id={`workout-${workout.id}`}
               checked={workout.done}
               onChange={() => onWorkoutToggle(workout)}/>

            <label htmlFor={`workout-${workout.id}`}>{workout.title}</label>
            {workout.done && <span> - DONE</span>}

            {/* EVENT: der Klick geht mit der Id dieses Workouts nach oben */}
            <button type="button" aria-label={`Delete ${workout.title}`}
               onClick={() => onWorkoutDelete(workout.id)}>❌</button>
          </div>
        )
      }

      {/* EVENT: der Klick geht nach oben, es gibt nichts mitzugeben */}
      <button type="button" onClick={onWorkoutsClear}>Clear all</button>
    </section>
  );
}
