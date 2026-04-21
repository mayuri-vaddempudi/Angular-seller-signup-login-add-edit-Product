import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../services/product';
import { product } from '../data-type';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-seller-update-product',
  imports: [FormsModule],
  templateUrl: './seller-update-product.html',
  styleUrl: './seller-update-product.css',
})
export class SellerUpdateProduct {
  productData: product = {} as product;
  productMessage : undefined | string

  constructor(private route:ActivatedRoute, private product:Product){

  }
  ngOnInit():void{
    let productId=this.route.snapshot.paramMap.get('id')
    console.warn(productId)
    productId && this.product.getProduct(productId).subscribe((data)=>{
      console.warn(data)
      this.productData=data;
    })
  }
  submit(data:any){
if(this.productData){
  data.id=this.productData.id
}
this.product.updateProduct(data).subscribe((result)=>{
  if(result){
this.productMessage="Product has updated"
  }
})
setTimeout(()=>{
  this.productMessage=undefined
})
console.warn(data)
  }
}
