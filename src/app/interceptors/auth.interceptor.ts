import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  console.log("🔥 INTERCEPTOR TRIGGERED:", req.url);

  if (
    req.url.includes('/auth/login') ||
    req.url.includes('/auth/register')
  ) {
    console.log("🚫 SKIP AUTH HEADER FOR:", req.url);
    return next(req);
  }

  const token = localStorage.getItem('token');

  console.log("🔐 TOKEN =", token);

  if (!token) {
    console.log("❌ NO TOKEN → request without auth");
    return next(req);
  }

  const cloned = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  console.log("🚀 AUTH HEADER ADDED");
  return next(cloned);
};