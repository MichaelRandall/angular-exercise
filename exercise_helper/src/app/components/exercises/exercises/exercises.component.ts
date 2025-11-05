import { Component } from '@angular/core';
import { Exercise } from '../../../shared/interfaces/exercise.interface';
import { ExerciseService } from '../../../services/exercise.service';
import { ExerciseListComponent } from '../exercise-list/exercise-list.component';

@Component({
  selector: 'app-exercises',
  imports: [ExerciseListComponent],
  templateUrl: './exercises.component.html',
})
export class ExercisesComponent {
  public exercises: Exercise[] = [];

  constructor(private exerciseService: ExerciseService) {}

  ngOnInit() {
    this.exerciseService.getExercises().subscribe((exercise) => {
      this.exercises = exercise;

      console.log(this.exercises);
    });

  }
}
