import { Routes } from '@angular/router';
import { ShareComponent } from './share/share.component';
import { ListComponent } from './list/list.component';

export const routes: Routes = [
  { path: '', component: ShareComponent },
  { path: 'list', component: ListComponent },
];
