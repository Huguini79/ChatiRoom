import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Login } from '../login/login.component';

@Component({
    selector: 'app-account',
    imports: [CommonModule],
    templateUrl: 'account.html',
    styleUrl: '../app.css'
})

export class Account {
    userName = '';
    userEmail = '';
    protected login = inject(Login);
    ngOnInit()
    {
        this.getProfile();
    }

    getProfile()
    {
        this.userName = this.login.userName;
        this.userEmail = this.login.userEmail;
    }
}