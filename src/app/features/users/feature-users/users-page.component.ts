import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { UsersService } from '../data-access-users/users.service';
import { UserFormComponent } from '../ui/user-form.component';
import { UsersListComponent } from '../ui/users-list.component';

@Component({
  selector: 'app-users-page',
  standalone: true,
  imports: [CommonModule, UserFormComponent, UsersListComponent],
  templateUrl: './users-page.component.html',
  styleUrl: './users-page.component.css'
})
export class UsersPageComponent {
  private usersService = inject(UsersService);

  users = this.usersService.users;

  onSave(user: { name: string; email: string; cpf: string; phone: string }): void {
    this.usersService.addUser(user);
  }

  onDelete(id: number): void {
    this.usersService.removeUser(id);
  }
}