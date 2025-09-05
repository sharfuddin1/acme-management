import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UsersService } from '../../../core/services/users.service';
import { UserUI } from '../../../core/models/user.model';

@Component({
  selector: 'app-user-view',
  templateUrl: './user-view.component.html',
  styleUrls: ['./user-view.component.css'],
  standalone: false,
})
export class UserViewComponent implements OnInit {
  id: string = '';
  user = signal<UserUI>({
    id: '',
    name: '',
    bio: '',
    language: '',
    version: 0
  })
  constructor(private route: ActivatedRoute, private usersService: UsersService,) { }

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    this.usersService.getUser().subscribe(data => {
      console.log(data);
      
      this.user.set(data.find((item: { id: string; }) => item.id === this.id));
    });
  }

}
