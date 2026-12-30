import type {Workout, WorkoutId} from "@/models/workout";
import {WorkoutList} from "@/features/workouts/WorkoutList";
import {AddWorkout} from "@/features/workouts/AddWorkout";
import {useClearWorkouts, useCreateWorkout, useDeleteWorkout, useUpdateWorkout, useWorkouts} from "@/features/workouts/useWorkouts";

export function Workouts() {
  // TANSTACK: alle Aufrufe von useWorkouts teilen sich einen Cache
  const {data: workouts, isPending, isError, isSuccess} = useWorkouts();
  const createMutation = useCreateWorkout();
  const updateMutation = useUpdateWorkout();
  const deleteMutation = useDeleteWorkout();
  const clearMutation = useClearWorkouts();

  function handleWorkoutToggle(workout: Workout) {
    const updatedWorkout = {...workout, done: !workout.done};
    updateMutation.mutate(updatedWorkout);
  }

  // TANSTACK: mutateAsync liefert ein Promise, das Formular wartet darauf und erfährt so vom Fehler
  async function handleWorkoutAdd(title: string) {
    await createMutation.mutateAsync(title);
  }

  function handleWorkoutDelete(id: WorkoutId) {
    deleteMutation.mutate(id);
  }

  function handleWorkoutsClear() {
    clearMutation.mutate();
  }

  return (
    // TAILWIND: Handy zuerst, ohne Präfix untereinander, ab md (768px) nebeneinander
    <div className="flex flex-col gap-8 md:flex-row">
      {/* RENDER: genau einer von drei Zuständen: lädt, Fehler oder Daten da */}
      {/* ALTERNATIVE: echte Apps zeigen bei einem Fehler oft die alten Daten weiter und melden ihn als Toast */}
      {isPending && <p>Loading workouts...</p>}
      {isError && <p className="text-destructive">Could not load workouts</p>}
      {isSuccess &&
        <WorkoutList
          workouts={workouts}
          onWorkoutToggle={handleWorkoutToggle}
          onWorkoutDelete={handleWorkoutDelete}
          onWorkoutsClear={handleWorkoutsClear}/>
      }

      {/* PROPS: der neue Titel kommt über den Callback nach oben */}
      <AddWorkout onWorkoutAdd={handleWorkoutAdd}/>
    </div>
  )
}
