type Workout = {
  id: string,
  title: string,
  done: boolean,
}

export function App() {
// TODO array von workouts
  const foobar: Workout[] = [{ id: "1", title: "Schlafen", done: false } ]

  return (
    <main>
      <WorkoutList workouts={foobar}></WorkoutList>
      <AddWorkout></AddWorkout>
    </main>
  )
}

// props.workouts
function WorkoutList(props) {
  const workouts = props.workouts;

  return (
    <section>

      <h2>Workout List</h2>

      {/*{workouts.map()}*/}

      <div>
        <input id="1" type="checkbox"/>
        <label htmlFor="1">Schlafen</label>
        <button type="button" aria-label="Delete">❌</button>

      </div>


    </section>

  )

}

function AddWorkout() {
  return (
    <section>

      <h2>New Workout</h2>
      <form>

        <label htmlFor="">Title of Workout</label>
        <input type="text"/>

        <button type="submit">Add</button>

      </form>

    </section>
  )

}
