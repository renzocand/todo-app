import { ChangeDetectionStrategy, Component, computed, inject, Signal } from '@angular/core';
import { Filter } from '../store/filter/filter.state';
import { AppState } from '../store/app.state';
import { filterChanged } from '../store/filter/filter.actions';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';
import { eliminarCompletados } from '../store/todo/todo.actions';

@Component({
  selector: 'app-todo-footer',
  imports: [],
  templateUrl: './todo-footer.html',
  styleUrl: './todo-footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoFooter {

  private store:Store<AppState> = inject(Store);
  private todos = toSignal(this.store.select(state=>state.todos), {requireSync:true});

  public filter:Signal<Filter> = toSignal(this.store.select(state=>state.filter), {requireSync:true});
  public pendientes = computed(()=>this.todos().filter(t=>!t.completado).length);

  public hayCompletados:Signal<boolean> = computed(()=>this.todos().some(t=>t.completado));



  setFilter(filter:Filter){
    this.store.dispatch(filterChanged({filter}));
  }

  limpiarCompletados(){
    this.store.dispatch(eliminarCompletados());
  }

}
