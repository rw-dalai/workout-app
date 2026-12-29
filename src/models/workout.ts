import {z} from "zod";

// ID: Backend mit Datenbank, sie vergibt die Zahl
export type WorkoutId = number;
// ID: Backend ohne Datenbank, ein Text (uuid)
// export type WorkoutId = string;

export type Workout = {
  id: WorkoutId,
  title: string,
  done: boolean,
}

// FORM: das Schema sagt, was gültig ist
export const workoutSchema = z.object({
  title: z.string().trim().min(3, "At least 3 characters are required"),
});

// FORM: der Typ kommt aus dem Schema
export type WorkoutFormData = z.infer<typeof workoutSchema>;   // { title: string }
