import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { MOCK_WORKOUTS } from "../components/exercises/mock-workout-data";
import { Workout } from "../shared/interfaces/workout.interface";

@Injectable({
  providedIn: 'root'
})
export class WorkoutService {
  constructor() {}

  /**
   * Fetches all recorded workouts.
   * Currently uses mock data, but can be updated to call an HTTP client.
   * @returns An Observable array of Workout objects.
   */
  getWorkouts(): Observable<Workout[]> {
    // Simulate an async network call
    return of(MOCK_WORKOUTS);
  }

  /**
   * Fetches a single workout by its ID.
   * @param id The ID of the workout to fetch.
   * @returns An Observable of a single Workout object or undefined.
   */
  getWorkoutById(id: string): Observable<Workout | undefined> {
    const workout = MOCK_WORKOUTS.find(w => w.id === id);
    return of(workout);
  }

  // createWorkout(workout: Workout): Observable<Workout> {
  createWorkout(workout: Workout): Observable<Workout | string | undefined> {
    workout.name = workout.name || 'New Workout';
    console.log('Simulating new workout creation:', workout.name);
    // In a real implementation, this would involve an HTTP POST request.
    // Here we just return the workout wrapped in an Observable.
    return of(`Success: Workout ${workout.name} created`);
  }
}
