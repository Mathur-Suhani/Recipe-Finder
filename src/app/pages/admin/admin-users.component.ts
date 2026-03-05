import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService, AdminUser } from '../../services/admin.service';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-users.component.html',
  styleUrls: ['./admin-users.component.scss']
})
export class AdminUsersComponent implements OnInit {
  users: AdminUser[] = [];
  form = { id: 0, name: '', email: '', password: '' };
  editing = false;
  showModal = false;

  constructor(private admin: AdminService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.admin.listUsers().subscribe(users => this.users = users);
  }

  startCreate() {
    this.form = { id: 0, name: '', email: '', password: '' };
    this.editing = false;
    this.showModal = true;
  }

  edit(user: AdminUser) {
    this.form = { id: user.id, name: user.name, email: user.email, password: '' };
    this.editing = true;
    this.showModal = true;
  }

  cancel() {
    this.form = { id: 0, name: '', email: '', password: '' };
    this.editing = false;
    this.showModal = false;
  }

  save() {
    if (this.editing) {
      this.admin.updateUser(this.form.id, this.form.name, this.form.email).subscribe(() => {
        this.load();
        this.cancel();
      });
    } else {
      if (!this.form.password || this.form.password.length < 6) {
        alert('Password must be at least 6 characters long');
        return;
      }
      this.admin.createUser(this.form.name, this.form.email, this.form.password).subscribe(() => {
        this.load();
        this.cancel();
      });
    }
  }

  delete(user: AdminUser) {
    if (confirm(`Are you sure you want to delete user "${user.name}"?\n\nThis action cannot be undone.`)) {
      this.admin.deleteUser(user.id).subscribe(() => this.load());
    }
  }
}