import { Component, inject, OnInit } from '@angular/core'
import { SocketService } from '../socket/socket.service'
import { Login } from '../login/login.component'

@Component({
    selector: 'app-messages',
    templateUrl: 'messages.html',
    styleUrl: '../app.css'
})

export class Messages implements OnInit
{
    messages: string[] = [];
    protected login = inject(Login);
    constructor(private socketService: SocketService) {}

    ngOnInit(): void
    {
        this.socketService.onMessage((msg: string) =>
        {
            this.messages.push(msg);
        })
    }

    sendMessage(mensaje: string): void
    {
        if (mensaje.trim())
        {
            let mensajeAEnviar = mensaje;
            this.socketService.sendMessage(mensajeAEnviar);
            mensaje = '';
        }
    }
}