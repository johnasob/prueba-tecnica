import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Layout } from './layout/layout';
import { Error404 } from './error404/error404';

export const routes: Routes = [

    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: '',
        component: Layout,
        children: [
            {
              path: 'home',
              loadChildren: () =>
                import('./pages/home/home.module').then((m) => m.HomeModule)
            },
            {
              path: 'proyectos',
              loadChildren: () =>
                import('./pages/projects/projects.module').then((m) => m.ProjectsModule)
            },
            {
                path: 'tasks/:userId',
                loadChildren: () =>
              import('./pages/tasks/tasks.module').then((m) => m.TasksModule)
            }
        ]
    },
    {
        path: '**',
        component: Error404
    }
];
