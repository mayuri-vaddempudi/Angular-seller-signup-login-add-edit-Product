import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { product } from '../data-type';
import { Product } from '../services/product';

@Component({
  selector: 'app-seller-add-product',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './seller-add-product.html',
  styleUrl: './seller-add-product.css',
})
export class SellerAddProduct {
  addProductMessage:string|undefined;
  constructor(private product:Product){}
  submit(data:product){
    this.product.addProduct(data).subscribe((result)=>{
console.warn(result)
if(result){
  this.addProductMessage="product is added successfully";
}
    })
    setTimeout(()=>{
      this.addProductMessage=undefined
    },3000)

    }
  
}
