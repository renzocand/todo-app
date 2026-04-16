import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-todo-add',
  imports: [],
  templateUrl: './todo-add.html',
  styleUrl: './todo-add.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoAdd { }
