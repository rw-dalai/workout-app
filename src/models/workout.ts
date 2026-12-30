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

// FORM: dieselben Grenzen wie am Server
export const TITLE_MIN_LENGTH = 3;
export const TITLE_MAX_LENGTH = 100;

// FORM: das Schema sagt, was gültig ist
export const workoutSchema = z.object({
  title: z.string().trim()
    .min(TITLE_MIN_LENGTH, `At least ${TITLE_MIN_LENGTH} characters are required`)
    .max(TITLE_MAX_LENGTH, `At most ${TITLE_MAX_LENGTH} characters are allowed`),
});

// FORM: der Typ kommt aus dem Schema
export type WorkoutFormData = z.infer<typeof workoutSchema>;   // { title: string }
