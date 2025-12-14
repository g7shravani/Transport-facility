import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home.component';
import { AddRideComponent } from './add-ride/add-ride.component';
import { FormsModule } from '@angular/forms';
import { PickRideComponent } from './pick-ride/pick-ride.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    AddRideComponent,
    PickRideComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
