import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Cart } from '../shared/models/Cart';
import { Foods } from '../shared/models/food';
import { CartItem } from '../shared/models/CartItem';
import { CartService } from '../services/cart.service';
import { RouterModule } from '@angular/router';
import { FoodService } from '../services/food/food.service';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.css'
})
export class CartPageComponent {

  constructor(private cartService: CartService, private foodService: FoodService) {
    let foods = foodService.getAll();
    cartService.addToCart(foods[1]);
    cartService.addToCart(foods[3]);
    cartService.addToCart(foods[5]);
      this.setCart();
   }

  public cart:Cart = new Cart();
  ngOnInit(): void{

  }
  setCart() {
    this.cart = this.cartService.getCart();
  }

  // addToCart(food:Foods) : void{
  //   let cartItem = this.cart.items.find(item => item.food.id === food.id)
  //   if(cartItem){
  //     this.changeQuantity(food.id, cartItem.quantity + 1);
  //     return;
  //   }
  //   this.cart.items.push(new CartItem(food));
  // }

  removeFromCart(cartItem: CartItem){
    this.cartService.removeFromCart(cartItem.food.id);
    this.setCart();
  }

  changeQuantity(cartItem:CartItem, quantityInString:string){
      const quantity = parseInt(quantityInString);
      this.cartService.changeQuantity(cartItem.food.id, quantity);
      this.setCart();
  }

  getCart():Cart{
    return this.cart;
  }
}
