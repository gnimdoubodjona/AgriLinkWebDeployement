// import { HttpInterceptorFn } from '@angular/common/http';
// import {HttpInterceptor, HttpRequest, HttpHandler, HttpEvent} from '@angular/common/http';
// import {Injectable} from '@angular/core';
// import {Observable} from 'rxjs';
// import { isBrowser } from '../../utils/plateform.utils';

// @Injectable()
// export class TokenInterceptor implements HttpInterceptor {
//   intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
//     if (isBrowser()) {
//       const token = localStorage.getItem('token');
//       console.log('Token:', token); // Debug
//       if (req.url.includes('/login') || req.url.includes('/register')) {
//         return next.handle(req); // Ignore token for public routes
//       }

//       if (token) {
//         const cloned = req.clone({
//           setHeaders: {
//             Authorization: `Bearer ${token}`
//           }
//         });
//         return next.handle(cloned);
//       }
//     }

//     return next.handle(req);
//   }
// }


import { HttpInterceptorFn } from '@angular/common/http';
import {HttpInterceptor, HttpRequest, HttpHandler, HttpEvent} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import { isBrowser } from '../../utils/plateform.utils';

@Injectable()
export class TokenInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (isBrowser()) {
      const token = localStorage.getItem('token');
      console.log('Token:', token); // Debug
      if (req.url.includes('/login') || req.url.includes('/register')) {
        return next.handle(req); // Ignore token for public routes
      }

      if (token) {
        const cloned = req.clone({
          setHeaders: {
            Authorization: `Bearer ${token}`
          }
        });
        return next.handle(cloned);
      }
    }

    return next.handle(req);
  }
}