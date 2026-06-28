import { Component, inject, Injectable } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '@auth0/auth0-angular';

@Component({
    selector: 'app-login',
    imports: [CommonModule],
    templateUrl: 'login.html',
    styleUrl: '../app.css'
})

@Injectable({
    providedIn: 'root'
})
export class Login {
    userName = '';
    userEmail = '';
    protected auth = inject(AuthService);
    Logout()
    {
        this.auth.logout({ logoutParams: { returnTo: window.location.origin } })
    }
    getProfile(name: string, email: string)
    {
        this.userName = name;
        this.userEmail = email;
    }

    getName(): string
    {
        return this.userName;
    }
}