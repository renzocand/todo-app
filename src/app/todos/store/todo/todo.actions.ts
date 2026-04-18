import { createAction, props } from "@ngrx/store";


export const crear = createAction("[Todo] Crear Todo", props<{id:number ,texto:string}>());
export const marcarCompletado = createAction('[Todo] Marcar completado', props<{id:number}>());
export const desmarcarCompletado = createAction('[Todo] Desmarcar completado', props<{id:number}>());
export const actualizarTexto = createAction('[Todo] Actualizar texto', props<{id:number, texto:string}>());
export const eliminarUno = createAction('[Todo] Eliminar uno', props<{id:number}>());
export const toggleAll = createAction('[Todo] Toggle All', props<{completado:boolean}>());
export const eliminarCompletados = createAction('[Todo] Eliminar completados');
