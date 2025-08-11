import { Component, OnInit } from '@angular/core';
import { Foods } from '../shared/models/food';
import { ActivatedRoute, Route } from '@angular/router';
import { FoodService } from '../services/food/food.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TagsComponent } from '../tags/tags.component';
import { CartService } from '../services/cart.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-foodpage',
  standalone: true,
  imports: [FormsModule, CommonModule, TagsComponent],
  templateUrl: './foodpage.component.html',
  styleUrl: './foodpage.component.css'
})
export class FoodpageComponent implements OnInit{
  food!: Foods;
  constructor(private activedRoute: ActivatedRoute, private foodService: FoodService,
      private cartService: CartService, private router: Router
  ) {
      activedRoute.params.subscribe((params) => {
        if(params['id'])
          this.food = foodService.getFoodById(params['id']);
      })
   }

  ngOnInit(): void {

  }
  addToCart(){
    this.cartService.addToCart(this.food);
    this.router.navigateByUrl('/cart-page')
  }
}
