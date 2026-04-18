import { createFeatureSelector } from "@ngrx/store";
import { Filter } from "./filter.state";


export const selectFilterState = createFeatureSelector<Filter>('filter');
