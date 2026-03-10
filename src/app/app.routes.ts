import { Routes } from '@angular/router';
import { Login } from './login/login';
import { EventList } from './event-list/event-list';
import { RegisterEvent } from './register-event/register-event';
import { Dashboard } from './dashboard/dashboard';

export const routes: Routes = [

  { path: '', component: Login },   // first page now

  { path: 'events', component: EventList },

  { path: 'register', component: RegisterEvent },

  { path: 'dashboard', component: Dashboard }

];