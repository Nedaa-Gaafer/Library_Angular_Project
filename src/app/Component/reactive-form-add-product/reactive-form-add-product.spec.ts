import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReactiveFormAddProduct } from './reactive-form-add-product';

describe('ReactiveFormAddProduct', () => {
  let component: ReactiveFormAddProduct;
  let fixture: ComponentFixture<ReactiveFormAddProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormAddProduct]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReactiveFormAddProduct);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
