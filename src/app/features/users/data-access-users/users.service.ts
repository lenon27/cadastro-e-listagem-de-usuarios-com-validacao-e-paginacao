import { Injectable, signal } from '@angular/core';
import { User } from './user.model';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private nextId = 4;

  users = signal<User[]>([
    {
      id: 1,
      name: 'João Silva',
      email: 'joao@email.com',
      cpf: '123.456.789-00',
      phone: '(11) 99999-1111'
    },
    {
      id: 2,
      name: 'Maria Souza',
      email: 'maria@email.com',
      cpf: '987.654.321-00',
      phone: '(19) 98888-2222'
    },
    {
      id: 3,
      name: 'Carlos Lima',
      email: 'carlos@email.com',
      cpf: '111.222.333-44',
      phone: '(21) 97777-3333'
    }
  ]);

  addUser(user: Omit<User, 'id'>): void {
    const newUser: User = {
      id: this.nextId++,
      ...user
    };

    this.users.update((currentUsers) => [...currentUsers, newUser]);
  }

  removeUser(id: number): void {
    this.users.update((currentUsers) =>
      currentUsers.filter((user) => user.id !== id)
    );
  }
}