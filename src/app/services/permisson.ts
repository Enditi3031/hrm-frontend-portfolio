import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable()
export class PermissionRoute implements CanActivate {
    constructor(private router: Router) { }

    canActivate(): boolean {
        const hasAccess = true; // Kiểm tra quyền truy cập ở đây

        if (hasAccess) {
            return true; // Cho phép truy cập vào route "quotation"
        } else {
            this.router.navigate(['customer-order']);
            // Chuyển hướng đến route "customer-order" và truyền tham số queryParams
            return false; // Ngăn chặn truy cập vào route "quotation"
        }
    }
}