import { Routes } from '@angular/router';
import { Product } from './product/product';
import { SingleviewList } from './singleview-list/singleview-list';
import { Home } from './home/home';
import { Contact } from './contact/contact';


export const routes: Routes = [
    {path:"",redirectTo:'home',pathMatch:'full'},
    {path:'home',component:Home},
    {path:'product',component:Product},
    {path:'contact',component:Contact},
    {path:'singleview-list/:titleid',component:SingleviewList}
    
];
