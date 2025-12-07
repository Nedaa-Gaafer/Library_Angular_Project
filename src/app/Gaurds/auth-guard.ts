import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserAuth } from '../Services/user-auth';

export const authGuard: CanActivateFn = (route, state) => {
  let userService=inject(UserAuth) // dependency injection
  let router=inject(Router)
  if(userService.loginAuth==true){

  return true;
} else{
    alert('you must login')
    router.navigate(['/signup'])
    return false
  }
};
