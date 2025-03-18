import { Routes } from '@angular/router';
import { ShareComponent } from './share/share.component';
import { ListComponent } from './list/list.component';
import { DeleteComponent } from './delete/delete.component';

export const routes: Routes = [
  { path: '', component: ShareComponent },
  { path: 'list', component: ListComponent },
  { path: 'delete', component: DeleteComponent },
];
