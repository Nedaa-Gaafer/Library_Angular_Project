import { Routes } from '@angular/router';
import { Home } from './Component/home/home';
import { BookComponentPerant } from './Component/book-component-perant/book-component-perant';
import { NotFound } from './Component/not-found/not-found';
import { BookDetails } from './Component/book-details/book-details';
import { TempateFormSignUp } from './Component/tempate-form-sign-up/tempate-form-sign-up';
import { ReactiveFormSignup } from './Component/reactive-form-signup/reactive-form-signup';
import { authGuard } from './Gaurds/auth-guard';
import { ReactiveFormAddProduct } from './Component/reactive-form-add-product/reactive-form-add-product';

export const routes: Routes = [


  {path:'',redirectTo:'home',pathMatch:'full'},


  {path:'home',component:Home,title:'home page'},
  {path:'book',component:BookComponentPerant,title:'products',canActivate:[authGuard]},
  {path:'books/:idFromDb',component:BookDetails}, //dynamic rout
  {path:'signup',component:TempateFormSignUp},
  {path:'addproduct',component:ReactiveFormAddProduct}
  // {path:'signup',component:ReactiveFormSignup}


  ,{
    path:'**',
    component:NotFound
  }

];
