import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {Seller} from "../services/seller"
import { signUp } from '../data-type';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-seller-auth',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './seller-auth.html',
  styleUrl: './seller-auth.css',
})
export class SellerAuth {
  showLogin=false
  authError:String="";
  constructor(private seller: Seller){}
  ngOnInit():void{
    this.seller.reloadSeller()
  }
  signUp(data:signUp):void{
    console.warn(data)
    this.seller.userSignUp(data)
  }
  login(data:signUp):void{
    this.seller.userLogin(data)
    this.seller.isLoginError.subscribe((isError)=>{
if(isError){
  this.authError="email or password is not correct"
}
    })
  }
  openLogin(){
    this.showLogin=true
  }
  openSignUp(){
    this.showLogin=false
  }
}
