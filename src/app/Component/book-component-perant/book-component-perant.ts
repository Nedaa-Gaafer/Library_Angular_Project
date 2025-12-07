import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ibook } from '../../Models/ibook';
import { Book } from '../book/book';

@Component({
  selector: 'app-book-component-perant',
  imports: [FormsModule,Book],
  templateUrl: './book-component-perant.html',
  styleUrl: './book-component-perant.css',
})
export class BookComponentPerant {
   FilterByNameInParent: string = "";
   boolList:Ibook[]=[];
   totalPrice :number =0;
   addToCartInParent(book:Ibook){
    let obj= this.boolList.find(foundbok=>foundbok.id == book.id )

    if(obj){
      obj.productQuantity+=1
      book.productQuantity-=1;
      obj.productPrice = book.productPrice * obj.productQuantity

    }else{
      this.boolList.push({...book,productQuantity:1})
      book.productQuantity-=1;
    }
   };

    
}
