import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { Todo } from '../models/todo.model';
import { Store } from '@ngrx/store';
import { actualizarTexto, desmarcarCompletado, eliminarUno, marcarCompletado } from '../store/todo/todo.actions';
import { AppState } from '../store/app.state';

@Component({
  selector: 'app-todo-item',
  imports: [],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoItem {

  private store:Store<AppState> = inject(Store);
  public todo = input.required<Todo>();

  public editando = signal(false);

  private guardarAlSalir = true;

  toggle(){
    if(!this.todo().completado){
      // Marca descmarcado
      this.store.dispatch(marcarCompletado({id:this.todo().id}));
    }else{
      // marcar tdo
      this.store.dispatch(desmarcarCompletado({id:this.todo().id}));
    }
  }

  iniciarEdicion(){
    this.editando.set(true);
  }

  onKeydown(event:KeyboardEvent){
    if(event.key == 'Enter'){
      (event.target as HTMLInputElement).blur();
    }else if(event.key === 'Escape'){
      this.guardarAlSalir = false;
      (event.target as HTMLInputElement).blur();
    }
  }

  onBlur(event: FocusEvent) {
    if (this.guardarAlSalir) {
      const nuevoTexto = (event.target as HTMLInputElement).value.trim();
      if (nuevoTexto && nuevoTexto !== this.todo().texto) {
        this.store.dispatch(actualizarTexto({ id: this.todo().id, texto: nuevoTexto }));
      }
    }
    this.guardarAlSalir = true;
    this.editando.set(false);
  }

  eliminar(){
    this.store.dispatch(eliminarUno({id:this.todo().id}));
  }


 }
