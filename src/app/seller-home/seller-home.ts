import { Component } from '@angular/core';
import { Product } from '../services/product';
import { product } from '../data-type';
import { CommonModule } from '@angular/common'; 
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTrash, faEdit } from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-seller-home',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule,RouterLink],
  templateUrl: './seller-home.html',
  styleUrl: './seller-home.css',
})
export class SellerHome {
  faTrash = faTrash;
  faEdit = faEdit;
  productList: product[]=[];
  productMessage : undefined | string;
  constructor(private product:Product){}
  ngOnInit():void{
    this.list()
  }
  deleteProduct(id:string){
    this.product.deleteProduct(id).subscribe((result)=>{
if(result){
  this.productMessage="Product is deleted";
  this.list()
}
    })
    setTimeout(()=>{
this.productMessage=undefined
    },3000)
  }
  list(){
    this.product.productList().subscribe((result)=>{
      if(result){
        this.productList=result;
      }
          })
  }
}
