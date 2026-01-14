import { RouterOutlet } from '@angular/router';
import {TaskAddComponent} from './composant/task-add.component';
import {Component, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {Store} from '@ngrx/store';
import {Task} from './models/task.model';
import {AppState} from './models/state.model';
import {selectLoading, selectTasks} from './reducers/task.selectors';
import * as TaskActions from './actions/task.actions';
import {AsyncPipe, NgForOf, NgIf} from '@angular/common';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TaskAddComponent, AsyncPipe, NgIf, NgForOf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  tasks$!: Observable<Task[]>; // Observable pour la liste des tâches
  isLoading$!: Observable<boolean>; // Observable pour le statut de chargement
  newTaskName: string = ''; // Le nom de la nouvelle tâche à ajouter

  constructor(private store: Store<AppState>) {
  }

  ngOnInit() {
    this.tasks$ = this.store.select(selectTasks);

    // Sélectionne les tâches depuis le store
    this.isLoading$ = this.store.select(selectLoading); // Sélectionne le statut de chargement depuis le store
    this.tasks$.subscribe((data) => {
      console.log('Tasks:', data);
    });
    // Demande au store de charger les tâches au démarrage
    this.store.dispatch(TaskActions.loadTasks());
  }

  completeTask(task: Task) {
    this.store.dispatch(TaskActions.completeTask({taskId: task.id}));
  }
}
