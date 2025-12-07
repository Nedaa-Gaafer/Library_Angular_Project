import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Login } from '../../Services/login';
import { UserAuth } from '../../Services/user-auth';

@Component({
  selector: 'app-reactive-form-signup',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './reactive-form-signup.html',
  styleUrl: './reactive-form-signup.css',
})
export class ReactiveFormSignup {

  userFormGroup:FormGroup
  isUserLogged:boolean=false
  constructor(private userServ:Login ,private Auth:UserAuth){
  this.userFormGroup=new FormGroup({
    name:new FormControl('',[Validators.required,Validators.minLength(3)]),
    email:new FormControl('',[Validators.required,Validators.pattern('[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$')]),
    password:new FormControl('',[Validators.required,Validators.minLength(6)])
  })


  this.isUserLogged=this.Auth.loginAuth
  }

  get  nameMethod(){
    return  this.userFormGroup.get('name') // validation access
  }

  get  emailMethod(){
    return  this.userFormGroup.get('email') // validation access
  }
  get  passwordMethod(){ 
    return  this.userFormGroup.get('password') // validation access
  }
  AddNewUser(){
    this.userServ.AddNewUser(this.userFormGroup.value).subscribe((data)=>{console.log(data);}
    )
  }
  //////////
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
