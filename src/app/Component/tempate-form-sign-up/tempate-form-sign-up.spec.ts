import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TempateFormSignUp } from './tempate-form-sign-up';

describe('TempateFormSignUp', () => {
  let component: TempateFormSignUp;
  let fixture: ComponentFixture<TempateFormSignUp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TempateFormSignUp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TempateFormSignUp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
