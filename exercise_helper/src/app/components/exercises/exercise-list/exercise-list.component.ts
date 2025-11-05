import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Exercise } from '../../../shared/interfaces/exercise.interface';


@Component({
  selector: 'app-exercise-list',
  imports: [CommonModule],
  templateUrl: './exercise-list.component.html',
  styleUrl: './exercise-list.component.css'
})
export class ExerciseListComponent {
  @Input() exercises: Exercise[] = [];
}
