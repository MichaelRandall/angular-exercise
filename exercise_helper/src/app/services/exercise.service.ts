import { Injectable } from "@angular/core";
import { Observable,of } from "rxjs";
import { MOCK_EXERCISES } from "../components/exercises/mock-exercise-data";
import { Exercise } from "../shared/interfaces/exercise.interface";

@Injectable({
  providedIn: 'root'
})
export class ExerciseService {
  constructor() {}

  getExercises(): Observable<Exercise[]> {
    return of(MOCK_EXERCISES);
    };
  }
