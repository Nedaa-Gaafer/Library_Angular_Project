import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { UserAuth } from '../../Services/user-auth';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  isUserLogged:boolean=false
constructor(private auth:UserAuth){
this.auth.methodSubj().subscribe((data)=>
{
  this.isUserLogged=data //update status
})
}

}
