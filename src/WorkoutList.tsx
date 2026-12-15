import type {Workout} from "./workout";

type WorkoutListProps = {
  workouts: Workout[],
  title: string,
  onWorkoutToggle: (id: string) => void,
  onWorkoutDelete: (id: string) => void,
  onWorkoutsClear: () => void,
}


// function WorkoutList(props: WorkoutListProps) {
//   const title = props.title;
//   const workouts = props.workouts;
//   const workoutToggle = props.onWorkoutToggle;
export function WorkoutList({workouts, title, onWorkoutToggle, onWorkoutDelete, onWorkoutsClear}: WorkoutListProps) {

  // function handleWorkoutDone(id: string) {
  //   onWorkoutToggle(id);
  // }

  // RENDER: keine Workouts vorhanden
  if (workouts.length === 0) {
    return (
      <section>
        <h2>{title}</h2>
        <p>No workouts available</p>
      </section>
    )
  }

  return (
    <section>
      <h2>{title}</h2>
      {
        workouts.map(workout =>
          <div key={workout.id} className="workout-list-elem">

            <input type="checkbox"
               id={`workout-${workout.id}`}
               checked={workout.done}
               onChange={() => onWorkoutToggle(workout.id)}/>

            <label htmlFor={`workout-${workout.id}`}>{workout.title}</label>
            {workout.done && <span> - DONE</span>}

            {/* EVENT: der Klick geht mit der Id dieses Workouts nach oben zu App */}
            <button type="button" aria-label={`Delete ${workout.title}`}
               onClick={() => onWorkoutDelete(workout.id)}>❌</button>
          </div>
        )
      }

      {/* EVENT: der Klick geht nach oben zu App, es gibt nichts mitzugeben */}
      <button type="button" onClick={onWorkoutsClear}>Clear all</button>
    </section>
  );
}
