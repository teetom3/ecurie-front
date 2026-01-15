import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { EcurieComponent } from './pages/ecurie/ecurie.component';
import { MarcheComponent } from './pages/marche/marche.component';
import { EntrainementComponent } from './pages/entrainement/entrainement.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'ecurie', component: EcurieComponent },
  { path: 'marche', component: MarcheComponent },
  { path: 'entrainement', component: EntrainementComponent },
  { path: '**', redirectTo: 'login' }
];
