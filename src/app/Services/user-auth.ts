import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';

@Injectable({
  providedIn: 'root',
})
export class UserAuth {
   userSubj:BehaviorSubject<boolean>
constructor(){

//
    this.userSubj=new BehaviorSubject<boolean>(false)
     // tack laste status(login/logout) take initial value
     //BehaviorSubject is absorvable to get laste value direct
  }

  //call post api login send username , pass

    login(username:string,pass:string)
    {
       let token="1234"
       localStorage.setItem('myToken',token) //store token in local storage
      this.userSubj.next(true) //next => update status case login  is true
   }
  logout(){
    //call api logout
    localStorage.removeItem('myToken')
    this.userSubj.next(false) // next => update status case logout  is false
  }

 get loginAuth():boolean{
    return (localStorage.getItem('myToken'))?true:false
    // chick if token is exist(login) or noexist(logout) in local storage
  }
 
  methodSubj(){
    return this.userSubj
  }
}
