import { createAction, props } from "@ngrx/store";
import { Filter } from "./filter.state";


export const filterChanged = createAction('[Filter] Set filter', props<{filter:Filter}>())
