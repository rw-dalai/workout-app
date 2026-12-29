import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {type WorkoutFormData, workoutSchema} from "../../models/workout";

type AddWorkoutProps = {
  onWorkoutAdd: (title: string) => void,
}

export function AddWorkout({onWorkoutAdd}: AddWorkoutProps) {

  // FORM: React Hook Form hält die Werte des Formulars, wir brauchen kein useState
  const {register, formState, reset, handleSubmit} = useForm<WorkoutFormData>({
    // FORM: Zod sagt, WAS gültig ist, mode sagt, WANN wir validieren
    resolver: zodResolver(workoutSchema),
    mode: "onSubmit",
    defaultValues: {title: ""},
  });

  // FORM: wird nur aufgerufen, wenn die Daten gültig sind
  function handleValidSubmit(data: WorkoutFormData) {
    onWorkoutAdd(data.title);
    reset();
  }

  // TODO: reset() läuft auch, wenn der Server ablehnt (409), der getippte Titel ist dann weg

  return (
    <section>
      <h2>New Workout</h2>
      <form onSubmit={handleSubmit(handleValidSubmit)}>
        <label htmlFor="title">Title</label>
        {/* FORM: register verbindet das Input mit React Hook Form */}
        <input id="title" type="text" {...register("title")}/>
        {formState.errors.title && <p>{formState.errors.title.message}</p>}

        <button type="submit">Add</button>
      </form>
    </section>
  )
}
