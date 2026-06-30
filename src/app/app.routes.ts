import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Package } from './pages/package/package';
import { Contacts } from './pages/contacts/contacts';
import { Packagedetails } from './pages/packagedetails/packagedetails';
export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'package', component: Package },
  { path: 'package/:id', component: Packagedetails },
  { path: 'contacts', component: Contacts },
];