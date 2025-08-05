import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReactAppWrapperComponent } from './react-app-wrapper';

const routes: Routes = [{ path: '', component: ReactAppWrapperComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReactAppWrapperRoutingModule { }
