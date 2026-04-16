import { Routes } from '@angular/router';
import { TodoPage } from './todos/todo-page/todo-page';

export const routes: Routes = [

  {path: '',  component:TodoPage  },
  {path: '**', redirectTo:''}

];


// import { Routes } from '@angular/router';

// export const routes: Routes = [
// {
//   path: 'products',
//   loadComponent: () => import('./products/pages/products-page/products-page').then(m => m.ProductsPage)
// },
// {
//   path: 'products/new',
//   loadComponent: () => import('./products/pages/product-new/product-new').then(m => m.ProductNew)
// },
// {
//   path: '**',
//   redirectTo: 'products'
// }
// ];
