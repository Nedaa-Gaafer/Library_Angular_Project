import { Component } from '@angular/core';
import { Login } from '../../Services/login';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Iuser } from '../../Models/iuser';
import { UserAuth } from '../../Services/user-auth';

@Component({
  selector: 'app-tempate-form-sign-up',
  imports: [FormsModule,CommonModule],
  templateUrl: './tempate-form-sign-up.html',
  styleUrl: './tempate-form-sign-up.css',
})
export class TempateFormSignUp {
  u:Iuser={} as Iuser
  isUserLogged:boolean=false
  constructor(private userService:Login,private Auth:UserAuth){
  this.isUserLogged=this.Auth.loginAuth
  }
  
  AddUser(){
    this.userService.AddNewUser(this.u).subscribe((data)=>{
      console.log(data);
      
    })
  }

  login(){
  this.Auth.login("ali","1233")
  this.isUserLogged=this.Auth.loginAuth
  //if lougin login button id disable
  }


  logout(){
  this.Auth.logout()
  this.isUserLogged=this.Auth.loginAuth
  //if lougout logout button id disable
  }

}
