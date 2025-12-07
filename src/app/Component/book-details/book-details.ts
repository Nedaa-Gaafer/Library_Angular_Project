import { ChangeDetectorRef, Component } from '@angular/core';
import { Ibook } from '../../Models/ibook';
import { ActivatedRoute } from '@angular/router';
import { BookAPI } from '../../Services/book-api';

@Component({
  selector: 'app-book-details',
  imports: [],
  templateUrl: './book-details.html',
  styleUrl: './book-details.css',
})
export class BookDetails {
 currentId: number = 0;
  propObjBook!: Ibook;

  constructor(
      private active: ActivatedRoute,
      private bookService: BookAPI,
      private cdn: ChangeDetectorRef
    ) {
      // get url 
      this.active.params.subscribe((data) => {
        
        this.currentId = data['idFromDb']; // tacks id from url
        console.log(this.currentId);
        this.bookService.getBookById(this.currentId).subscribe((data) => {
          console.log(data);
          this.propObjBook = data;
          this.cdn.detectChanges();
        });
      });
    }
}
