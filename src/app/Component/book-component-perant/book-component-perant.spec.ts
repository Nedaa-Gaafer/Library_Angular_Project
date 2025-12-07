import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookComponentPerant } from './book-component-perant';

describe('BookComponentPerant', () => {
  let component: BookComponentPerant;
  let fixture: ComponentFixture<BookComponentPerant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookComponentPerant]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookComponentPerant);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
