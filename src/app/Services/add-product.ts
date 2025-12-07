import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Ibook } from '../Models/ibook';
import { Observable } from 'rxjs/internal/Observable';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AddProduct {
  constructor(private http:HttpClient){

  }

  AddNewProduct(bookrObj:Ibook):Observable<Ibook>{
      return this.http.post<Ibook>(`${environment.baseApiUrl}/book`,bookrObj)
    }
}
