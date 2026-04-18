import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, computed, signal } from '@angular/core';
import { User } from '../data-access-users/user.model';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.css'
})
export class UsersListComponent {
  @Input() users: User[] = [];
  @Output() deleteUser = new EventEmitter<number>();

  currentPage = signal(1);
  itemsPerPage = 5;

  totalPages = computed(() => {
    return Math.ceil(this.users.length / this.itemsPerPage) || 1;
  });

  paginatedUsers = computed(() => {
    const start = (this.currentPage() - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.users.slice(start, end);
  });

  nextPage(): void {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update((page) => page + 1);
    }
  }

  prevPage(): void {
    if (this.currentPage() > 1) {
      this.currentPage.update((page) => page - 1);
    }
  }

  remove(id: number): void {
    this.deleteUser.emit(id);

    const totalPagesAfterDelete = Math.ceil((this.users.length - 1) / this.itemsPerPage) || 1;

    if (this.currentPage() > totalPagesAfterDelete) {
      this.currentPage.set(totalPagesAfterDelete);
    }
  }
}