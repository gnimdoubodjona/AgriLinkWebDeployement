
import { HttpInterceptorFn } from '@angular/common/http';
import {HttpInterceptor, HttpRequest, HttpHandler, HttpEvent} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import { isBrowser } from '../../utils/plateform.utils';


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

@Injectable()
export class TokenInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    console.log('[Interceptor] Processing request to:', req.url); // Debug
    
    // Vérifie si on est bien dans un contexte navigateur
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      console.log('[Interceptor] Token found:', token ? 'yes' : 'no'); // Debug
      
      // Ne pas ajouter le token pour les routes publiques
      if (req.url.includes('/auth/')) {
        return next.handle(req);
      }

      if (token) {
        console.log('[Interceptor] Adding token to headers'); // Debug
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