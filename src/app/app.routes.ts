import { Routes } from '@angular/router';
import { Home } from './home/home.component';
import { Login } from './login/login.component'
import { Messages } from './messages/messages.component';

export const routes: Routes = [
    {
        path: '',
        component: Home,
        title: 'Inicio - ChatiRoom'
    },
    {
        path: 'perfil',
        component: Login,
        title: 'Perfil de Usuario - ChatiRoom'
    },
    {
        path: 'mensajes',
        component: Messages,
        title: 'Mensajes - ChatiRoom'
    }
];