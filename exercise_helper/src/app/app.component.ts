import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ExercisesComponent } from './components/exercises/exercises/exercises.component';
import { WorkoutComponent } from './components/workout/workout.component'; // <-- Ensures correct import name


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ExercisesComponent, WorkoutComponent], // <-- Uses correct component name
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Exercise_Helper';
}
