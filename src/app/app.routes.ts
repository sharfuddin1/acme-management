import { Routes } from '@angular/router';

export const routes: Routes = [{
    path: '',
    redirectTo: 'user-details',
    pathMatch: 'full'
  }, {
    path: 'user-details',
    loadChildren: () => import('../app/modules/user-details/user-details.module').then((x) => x.UserDetailsModule)
  }];
