import { Routes } from '@angular/router';
import { CounterComponent } from './counter/counter.component';
import { CartComponent } from './cart/cart.component';

export const routes: Routes = [
    {path:'',redirectTo:'counter',pathMatch:"full"},
    {path:'counter',component:CounterComponent},
    {path:'cart',component:CartComponent},
    {path:'**',redirectTo:'counter',pathMatch:"full"}
];
