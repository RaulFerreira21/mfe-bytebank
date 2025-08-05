import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/login/login';

const routes: Routes = [
  { path: 'bytebank', loadChildren: () => import('./react-app-wrapper/react-app-wrapper-module').then(m => m.ReactAppWrapperModule) },
  {path: 'home', component: Home},
  {path: 'login', component: Login},
  {path: '', redirectTo: 'home', pathMatch: 'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
