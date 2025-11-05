// import { Workout } from "../../../shared/interfaces/workout";
import { Workout } from "../../shared/interfaces/workout.interface";
// Import existing exercise data to populate the mock workouts
import { MOCK_EXERCISES } from '../exercises/mock-exercise-data';

/**
 * Mock data array for demonstration purposes.
 * It simulates a history of performed workouts.
 */
export const MOCK_WORKOUTS: Workout[] = [
  {
    id: 'wo001',
    name: 'Upper Body Blast',
    date: new Date('2024-10-25T10:00:00'),
    duration_minutes: 45,
    exercises_performed: [
      {
        exercise: MOCK_EXERCISES[1], // Bicep Curl
        sets: 3,
        reps: 12,
        weight: 25,
      }
    ]
  },
  {
    id: 'wo002',
    name: 'Leg Day Killer',
    date: new Date('2024-10-22T15:30:00'),
    duration_minutes: 60,
    exercises_performed: [
      {
        exercise: MOCK_EXERCISES[0], // Squat
        sets: 5,
        reps: 5,
        weight: 225,
      },
    ]
  },
  {
    id: 'wo003',
    name: 'Full Body Endurance',
    date: new Date('2024-10-20T18:00:00'),
    duration_minutes: 75,
    exercises_performed: [
      {
        exercise: MOCK_EXERCISES[0], // Squat
        sets: 3,
        reps: 10,
        weight: 135,
      },
      {
        exercise: MOCK_EXERCISES[1], // Bicep Curl
        sets: 3,
        reps: 15,
      }
    ]
  }
];
