import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AddProduct } from '../../Services/add-product';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reactive-form-add-product',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './reactive-form-add-product.html',
  styleUrl: './reactive-form-add-product.css',
})
export class ReactiveFormAddProduct {

  bookFormGroup:FormGroup
  isUserLogged:boolean=false
  constructor(private productServ:AddProduct ){
  this.bookFormGroup=new FormGroup({
    productName:new FormControl('',[Validators.required,Validators.minLength(3)]),
    productQuantity:new FormControl('',[Validators.required]),
    productPrice:new FormControl('',[Validators.required]),
    productImgURl:new FormControl('',[Validators.required,Validators.minLength(3)]),
    productsDetails:new FormControl('',[Validators.required,Validators.minLength(6)]),
    catatId:new FormControl('',[Validators.required])
  })

  }


  get  productNameMethod(){
    return  this.bookFormGroup.get('productName') // validation access
  }
   get  productImgURlMethod(){
    return  this.bookFormGroup.get('productImgURl') // validation access
  }

  get  productsDetailsMethod(){
    return  this.bookFormGroup.get('productsDetails') // validation access
  }
  get  productPriceMethod(){ 
    return  this.bookFormGroup.get('productPrice') // validation access
  }
  AddNewProduct(){
    this.productServ.AddNewProduct(this.bookFormGroup.value).subscribe((data)=>{console.log(data);}
    )
  }

}
