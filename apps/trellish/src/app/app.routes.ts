import { Route } from '@angular/router';

export const appRoutes: Route[] = [
    {path: '', redirectTo: 'boards', pathMatch: 'full'},
    {path: 'boards', loadComponent: () => import('../app/boards/boards-list/boards-list').then(c => c.BoardsList)}
];
