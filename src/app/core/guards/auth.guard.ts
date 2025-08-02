import { CanActivate } from '@angular/router';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
//import { isBrowser } from '../../utils/platform.utils';
import { isBrowser } from '../../utils/plateform.utils';

@Injectable({
  providedIn: 'root'
})

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    if (isBrowser()) {
      const token = localStorage.getItem('token');
      if (token) {
        return true;
      }
    }
    this.router.navigate(['/login']);
    return false;
  }
}









// import { CanActivate } from '@angular/router';
// import { Injectable } from '@angular/core';
// import { Router } from '@angular/router';
// import { isBrowser } from '../../utils/plateform.utils';


// @Injectable({
//   providedIn: 'root'
// })

// @Injectable()
// export class AuthGuard implements CanActivate {
//   constructor(private router: Router) {}

//   canActivate(): boolean {
//     if (isBrowser()) {
//       const token = localStorage.getItem('token');
//       if (token) {
//         return true;
//       }
//     }
//     this.router.navigate(['/login']);
//     return false;
//   }
// }

