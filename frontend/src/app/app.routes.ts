import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    {
        path: 'home',
        loadComponent: () => import('./home-page/home-page'),
    },
    {
        path: 'account',
        loadComponent: () => import('./account-page/account-page'),
    },
    {
        path: 'about',
        loadComponent: () => import('./about-us-page/about-us-page'),
    },
    {
        path: '**',
        redirectTo: '/home',        
    }
];
