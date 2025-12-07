import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Ibook } from '../Models/ibook';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class BookAPI {
  constructor(private http:HttpClient){

  }

  getAllBooks():Observable<Ibook[]>{
    return this.http.get<Ibook[]>(`${environment.baseApiUrl}/book`);
  }
  getBookById(param:number):Observable<Ibook>{
  return this.http.get<Ibook>(`${environment.baseApiUrl}/book/${param}`)
}



}
