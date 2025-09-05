import { Component, OnInit, signal } from '@angular/core';
import { UsersService } from '../../../core/services/users.service';
import { UserUI } from '../../../core/models/user.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  standalone: false,
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  userData$ = signal<UserUI[]>([]);
  editingRowId$ = signal<string | null>(null);
  Columns: string[] = []
  constructor(private usersService: UsersService,
    private router:Router
  ) { }

  ngOnInit() {
    this.usersService.getUser().subscribe(data => {
      console.log(data);
      if (data) {
        this.userData$.set(data);
        this.Columns = data.length > 0 ? Object.keys(data[0]) : [];
        this.Columns.push('actions');
      }

    })
  }


  editRow(rowId: string) {
    this.editingRowId$.set(rowId);
  }
  viewUser(id: string) {
    this.router.navigate(['user-details','view',id])
  }
  submitData() {
    this.editingRowId$.set(null);
  }

  cancelEdit() {
    this.editingRowId$.set(null);
  }

  isEditing(row: UserUI): boolean {
    return this.editingRowId$() === row.id;
  }
}
