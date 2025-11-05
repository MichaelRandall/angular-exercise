import { Component, OnInit, inject } from '@angular/core';
import { NgForm } from '@angular/forms';

import { Workout } from '../../shared/interfaces/workout.interface';
import { WorkoutService } from '../../services/workout.service';
import { FormsModule } from '@angular/forms';

import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-workout',
  standalone: true, // Assuming standalone component based on modern Angular practices
  templateUrl: './workout.component.html',
  styleUrls: ['./workout.component.css'],
  imports: [DatePipe, FormsModule]
})
export class WorkoutComponent implements OnInit {
  // Property to hold the workout data fetched from the service
  public workouts: Workout[] = [];
  // private newWorkoutId: string | undefined;
  private newWorkoutId = 111;

  // Inject the WorkoutService
  // private workoutService = inject(WorkoutService);
  constructor(private workoutService: WorkoutService) {}

  ngOnInit() {
    // 1. Fetch the data from the WorkoutService
    this.workoutService.getWorkouts().subscribe(data => {
      // 2. Assign the fetched data to the public 'workouts' property
      this.workouts = data;
      // 3. Optional: Sort the workouts by date descending (most recent first)
      this.workouts.sort((a, b) => b.date.getTime() - a.date.getTime());
    });
  }

  createWorkout(formValue:{workoutName: string}):void{

    const {workoutName} = formValue;

    const newWorkout: Workout = {
      id: this.newWorkoutId,
      name: workoutName,
      date: new Date(),
      duration_minutes: 60,
      exercises_performed: []
    };

    this.workoutService.createWorkout(newWorkout).subscribe(response => {
      console.log(response);
    });
  }

  // generateNewWorkoutId():void{
  //   if (typeof crypto !== 'undefined' && crypto.randomUUID){
  //     this.newWorkoutId = crypto.randomUUID();
  //     console.log('Generated new workout ID:', this.newWorkoutId);
  //   } else{
  //     console.error(`crypto.randomUUID() is not supported in this environment.`);
  //   }
  // }
}
