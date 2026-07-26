import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({ selector: 'app-not-found', standalone: true, imports: [RouterLink], template: '<h2>Page not found</h2><a routerLink="/">Return home</a>' })
export class NotFound {}
