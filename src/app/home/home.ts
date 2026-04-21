import { Component, OnInit, signal } from '@angular/core';
import { Product } from '../services/product';
import { product } from '../data-type';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  popularProducts = signal<product[]>([]);
trendyProducts = signal<product[]>([]);

  constructor(private product: Product) {}

  ngOnInit(): void {
    this.product.popularProducts().subscribe({
      next: (data) => {
        this.popularProducts.set(data);
      },
      error: (err) => {
        console.error('API ERROR:', err);
      },
    });
    this.product.trendyProducts().subscribe((data)=>{
      this.trendyProducts.set(data);
    })
  }

}