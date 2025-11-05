// Assuming Exercise interface is available from "./exercise" which is used in the existing exercise.service.ts
import { Exercise } from "./exercise.interface";

/**
 * Defines the structure for a Workout, including the exercises performed.
 */
export interface Workout {
  id?: number |  string;
  name: string;
  date: Date;
  muscle_focus_id?: string | number;
  duration_minutes: number;
  /**
   * An array detailing each exercise performed, including sets, reps, and weight.
   */
  exercises_performed: {
    exercise: Exercise;
    sets: number;
    reps: number;
    weight?: number; // Optional weight used
  }[];
}
