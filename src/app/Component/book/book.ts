import { RouterModule } from '@angular/router';
import { AfterViewInit, ChangeDetectorRef, Component, EventEmitter, Input, OnDestroy, OnInit, Output, viewChild } from '@angular/core';
import { Ibook } from '../../Models/ibook';
import { CardStyle } from '../../Directives/card-style';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CridetPipe } from '../../Pipes/cridet-pipe';
import { BookAPI } from '../../Services/book-api';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-book',
  imports: [CardStyle,CommonModule,FormsModule,CridetPipe,RouterModule],
  templateUrl: './book.html',
  styleUrl: './book.css',
})
export class Book implements OnInit, OnDestroy,AfterViewInit {

   bookProp!: Ibook[];
   date:Date=new Date();
   dataResponse!: Subscription;//  unsbscribe or subscribe
   credit:string ="";
   constructor( public bookService: BookAPI, public cdn:ChangeDetectorRef) {
// devendancy injection
    }
  ngAfterViewInit(): void {
    throw new Error('Method not implemented.');
  }
  ngOnDestroy(): void {
    this.dataResponse.unsubscribe(); //end request
  }
  ngOnInit(): void {
  this.dataResponse = this.bookService.getAllBooks().subscribe((data)=>{
      this.bookProp = data;
      this.productsAfterSearch =this.bookProp;
      this.cdn.detectChanges();
   })
  }



//step4
productsAfterSearch:Ibook[] =[];
//step3
@Input() set FilterByName(valParam:string){

  this.bookService.getAllBooks().subscribe((data=>{
    this.productsAfterSearch = data.filter((book:Ibook)=> book.productName.toLowerCase().includes(valParam.toLowerCase()))
  this.cdn.detectChanges();
  }))
}

//step2
// searchProducts(valParam:string):Ibook[]{
//   return this.bookProp.filter(
//     (itemObj:Ibook)=>{
//       return itemObj.productName.toLowerCase().includes(valParam.toLowerCase());
//     }
//   );
// }


//creat event
@Output() bookEvent: EventEmitter<Ibook> =new EventEmitter<Ibook>();


     addtocart(prd:Ibook){
           this.bookEvent.emit(prd) // fire event

      }

}
