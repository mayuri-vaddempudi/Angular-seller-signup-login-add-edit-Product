import { Component } from '@angular/core';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Product } from '../services/product';
import { product } from '../data-type';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  menuType: string = 'default';
  sellerName: string = '';
  searchResult:undefined |product[];

  constructor(private route: Router, private product:Product) {}

  ngOnInit(): void {

    this.route.events.subscribe((event) => {

      if (event instanceof NavigationEnd) {

        const url = event.url;

        if (
          localStorage.getItem('seller') &&
          url.includes('seller')
        ) {

          this.menuType = 'seller';

          const sellerStore = localStorage.getItem('seller');

          if (sellerStore) {
            const sellerData = JSON.parse(sellerStore);
            this.sellerName = sellerData[0]?.name;
          }

        } else {

          this.menuType = 'default';

        }

      }

    });

  }

  logout() {

    localStorage.removeItem('seller');

    this.menuType = 'default';

    this.route.navigate(['/']);

  }
  searchProduct(event: KeyboardEvent) {
    const input = event.target as HTMLInputElement;
    const value = input.value.trim();
  
    if (!value) {
      this.searchResult = [];
      return;
    }
  
    this.product.searchProduct(value).subscribe((result) => {
      this.searchResult = result;
    });
  }
}