import {z} from "zod";

export type Workout = {
  // ID: ein Text, crypto.randomUUID() erzeugt ihn
  id: string,
  title: string,
  done: boolean,
}

// FORM: das Schema sagt, was gültig ist
export const workoutSchema = z.object({
  title: z.string().trim().min(3, "At least 3 characters are required"),
});

// FORM: der Typ kommt aus dem Schema
export type WorkoutFormData = z.infer<typeof workoutSchema>;   // { title: string }
