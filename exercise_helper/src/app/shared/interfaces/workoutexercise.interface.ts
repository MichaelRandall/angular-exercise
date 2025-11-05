// export interface WorkoutExercise {
//   exercise_id: number | string;

//   set_count: number;
//   rep_count: number;

//   weight_used?: number;
// }

import { Exercise } from "./exercise.interface";

/**
 * Defines the structure for a Workout, including the exercises performed.
 */
export interface Workout {
  id: string;
  name: string;
  date: Date;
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
