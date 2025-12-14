import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddRideComponent } from './add-ride/add-ride.component';
import { HomeComponent } from './home.component';
import { PickRideComponent } from './pick-ride/pick-ride.component';

const routes: Routes = [
  {path:'', component:HomeComponent },
  {path:'app-add-ride', component: AddRideComponent},
  {path: 'app-pick-ride', component: PickRideComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
