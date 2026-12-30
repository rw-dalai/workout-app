import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {type WorkoutFormData, workoutSchema} from "@/models/workout";
import {Button} from "@/components/ui/button";
import {Field, FieldError, FieldLabel} from "@/components/ui/field";
import {Input} from "@/components/ui/input";

type AddWorkoutProps = {
  onWorkoutAdd: (title: string) => Promise<void>,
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
  async function handleValidSubmit(data: WorkoutFormData) {
    try {
      // FORM: erst wenn der Server gespeichert hat, wird das Feld leer
      await onWorkoutAdd(data.title);
      reset();
    } catch {
      // ERROR: der Titel bleibt stehen, die Meldung zeigt der Toast
    }
  }

  return (
    <section className="flex flex-col gap-2 md:w-80">
      <h2 className="text-xl font-semibold">New Workout</h2>
      <form className="flex flex-col items-start gap-4" onSubmit={handleSubmit(handleValidSubmit)}>
        {/* SHADCN: bei einem Fehler färbt data-invalid das ganze Feld rot, aria-invalid markiert das Input */}
        <Field data-invalid={formState.errors.title !== undefined}>
          <FieldLabel htmlFor="title">Title</FieldLabel>
          {/* FORM: register verbindet das Input mit React Hook Form */}
          <Input id="title" type="text" {...register("title")} aria-invalid={formState.errors.title !== undefined}/>
          {formState.errors.title && <FieldError>{formState.errors.title.message}</FieldError>}
        </Field>

        {/* FORM: gesperrt, solange handleValidSubmit auf den Server wartet */}
        <Button type="submit" disabled={formState.isSubmitting}>Add</Button>
      </form>
    </section>
  )
}
