import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Iuser } from '../Models/iuser';
import { Observable } from 'rxjs/internal/Observable';
import { environment } from '../../environments/environment.development';
import { retry } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Login {
  headersProp={}
  constructor(private http:HttpClient){
    this.headersProp={
      headers:new HttpHeaders({
      'Content-Type':'application/json'
    })
    }
  }

  AddNewUser(userObj:Iuser):Observable<Iuser>{
    return this.http.post<Iuser>(`${environment.baseApiUrl}/users`,userObj,this.headersProp).pipe(
      retry(3)//operator to retry the request up to 3 times in case of failure
    );
  }

}
