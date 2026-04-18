import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { crear } from '../store/todo/todo.actions';
import { Todo } from '../models/todo.model';
import { AppState } from '../store/app.state';

@Component({
  selector: 'app-todo-add',
  imports: [ReactiveFormsModule],
  templateUrl: './todo-add.html',
  styleUrl: './todo-add.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoAdd implements OnInit{

  public txtInput = new FormControl('',{nonNullable:true, validators:[Validators.required]});

  private store:Store<AppState> = inject(Store);

  ngOnInit(): void {

  }

  agregar(){
    if(this.txtInput.invalid) return ;

    const value = this.txtInput.value;
    this.store.dispatch(crear({
      id: Date.now(),
      texto: value
    }));
    this.limpiarInput();
  }

  limpiarInput(){
    this.txtInput.reset();
  }

}
