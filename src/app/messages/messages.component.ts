import { Component, inject, signal, OnInit } from '@angular/core'
import { SocketService } from '../socket/socket.service'
import { Login } from '../login/login.component'

@Component({
    selector: 'app-messages',
    templateUrl: 'messages.html',
    styleUrl: '../app.css'
})

export class Messages implements OnInit
{
    messages = signal<string[]>([]);
    protected login = inject(Login);
    constructor(private socketService: SocketService) {}

    ngOnInit(): void
    {
        this.socketService.onMessage((msg: string) =>
        {
            this.messages.update(currentMessages => [...currentMessages, msg]);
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