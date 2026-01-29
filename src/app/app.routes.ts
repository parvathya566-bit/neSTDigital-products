import { Routes } from '@angular/router';
import { Home } from './Ui/home/home';
import { About } from './Ui/about/about';
import { Contact } from './Ui/contact/contact';
import { Cyber } from './Ui/cyber/cyber';
import { Cloud } from './Ui/cloud/cloud';
import { Data } from './Ui/data/data';
import { Devops } from './Ui/devops/devops';
import { Gis } from './Ui/gis/gis';
import { Consultant } from './Ui/consultant/consultant';
import { Product } from './Ui/product/product';
import { Singleview } from './Ui/singleview/singleview';

export const routes: Routes = [
    {path:'',component: Home},
    {path:'about',component: About},
    {path:'Contact',component: Contact},
    {path:'cyber-security',component: Cyber},
    {path:'cloud-services',component: Cloud},
    {path:'data-engineering',component: Data},
    {path:'devops',component: Devops},
    {path:'gis',component:Gis},
    {path:'consultant',component:Consultant},
    {path:'product',component:Product},
    {path:'singleview/:titileid',component:Singleview}
];
