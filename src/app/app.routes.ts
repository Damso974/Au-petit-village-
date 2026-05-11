import { Routes } from '@angular/router';
import { Home } from './Pages/home/home';
import { About } from './Pages/about/about';
import { AllProducts } from './Pages/all-products/all-products';
import { Contact } from './Pages/contact/contact';
import { PageNoFound } from './Pages/page-no-found/page-no-found';


export const routes: Routes = [
  { path: "", component: Home, },
  { path: "about", component: About, },
  {path:"contact",component:Contact,},
  { path: "products", component: AllProducts, },
  { path: "pagenofound", component: PageNoFound, },]
