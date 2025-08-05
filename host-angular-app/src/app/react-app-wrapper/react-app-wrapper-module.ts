import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReactAppWrapperRoutingModule } from './react-app-wrapper-routing-module';
import { ReactAppWrapperComponent } from './react-app-wrapper';


@NgModule({
  declarations: [
    ReactAppWrapperComponent
  ],
  imports: [
    CommonModule,
    ReactAppWrapperRoutingModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ReactAppWrapperModule { }
