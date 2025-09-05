import { Routes, RouterModule } from '@angular/router';
import { UsersComponent } from './users/users.component';
import { UserViewComponent } from './user-view/user-view.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'edit',
    pathMatch: 'full'
  }, {
    path: 'edit',
    component: UsersComponent
  },
  { path: 'view/:id', component: UserViewComponent }
];

export const UserDetailsRoutes = RouterModule.forChild(routes);
