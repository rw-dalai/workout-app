import {useState} from "react";

type Workout = {
  // changed from string to number: the backend gives every workout a numeric id
  id: number,
  title: string,
  done: boolean,
}

const initialWorkouts: Workout[] = [
  {id: 1, title: "Push Ups", done: false},
  {id: 2, title: "Sleeping", done: true},
];

export function App() {
  const title = "Workout List";

  const [workouts, setWorkouts] = useState<Workout[]>(initialWorkouts);

  function handleWorkoutToggle(id: number) {
    setWorkouts(workouts.map(workout =>
      // only update the 'one' workout
      workout.id === id
        ? {...workout, done: !workout.done}
        // others dont update
        : workout)
    );
  }


  return (
    <main>

      <WorkoutList
        title={title}
        workouts={workouts}
        onWorkoutToggle={handleWorkoutToggle}/>

      <AddWorkout/>
    </main>
  )
}

type WorkoutListProps = {
  workouts: Workout[],
  title: string,
  onWorkoutToggle: (id: number) => void
}


// function WorkoutList(props: WorkoutListProps) {
//   const title = props.title;
//   const workouts = props.workouts;
//   const workoutToggle = props.onWorkoutToggle;
function WorkoutList({workouts, title, onWorkoutToggle}: WorkoutListProps) {

  // function handleWorkoutDone(id: number) {
  //   onWorkoutToggle(id);
  // }

  // No workouts available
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

            <button type="button" aria-label="Delete">❌</button>
          </div>
        )
      }
    </section>
  );
}

function AddWorkout() {

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    console.log("Button is clicked", event.target);
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    // hey browser ! dont submit the form to the server !
    event.preventDefault();
    console.log("Form is submitted", event.target);
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    console.log("Input has changed", event.target.value);
  }

  return (
    <section>
      <h2>New Workout</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input id="title" type="text" onChange={handleChange}/>

        {/* Use the type=submit*/}
        {/*<button onClick={handleClick} type="submit">Add</button>*/}

        {/* This is only for demo */}
        <button onClick={handleClick} type="button">Add</button>
      </form>
    </section>
  )
}