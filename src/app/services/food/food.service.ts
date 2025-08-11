import { Injectable } from '@angular/core';
import { Foods } from '../../shared/models/food';
import { Tag } from '../../shared/models/Tag';

@Injectable({
  providedIn: 'root'
})
export class FoodService {

  constructor() { }

  getFoodById(id: number): Foods{
    return this.getAll().find(food => food.id == id)!;
  }

  getAllFoodByTag(tag:string) :Foods[]{
    return tag == "All"? this.getAll() : this.getAll().filter(food => food.tags?.includes(tag));
  }

  getAllTag():Tag[]{
    return [
      {name: 'All', count: 8},
      {name: 'FastFood', count: 0},
      {name: 'Pizza', count: 1},
      {name: 'Lunch', count: 5},
      {name: 'Breakfast', count: 3},
    ]
  }

  getAll():Foods[]{
    return[
      {
        id: 1,
        name: 'Pizza',
        cookTime:'10-20',
        price: 12,
        favorite: false,
        origins: ['italy'],
        star: 4.5,
        imageUrl :'assets/pizza.jpg',
        tags: ['Fastfood', 'Pizza', 'Lunch']
      },

      {
        id: 2,
        name: 'Taco',
        cookTime:'5-10',
        price: 5,
        favorite: false,
        origins: ['Mễ'],
        star: 4.5,
        imageUrl :'assets/taco.jpg',
        tags: ['Fastfood', 'Taco', 'Lunch']
      },

      {
        id: 3,
        name: 'Bánh mì',
        cookTime:'5-10',
        price: 30,
        favorite: false,
        origins: ['Việt Nam'],
        star: 4.5,
        imageUrl :'assets/banhmi.jpg',
        tags: ['Fastfood', 'Banh Mi', 'Breakfast']
      },

      {
        id: 4,
        name: 'Hamburger',
        cookTime:'15-20',
        price: 35,
        favorite: false,
        origins: ['Mẽo'],
        star: 4.5,
        imageUrl :'assets/burger.jpg',
        tags: ['Fastfood', 'Burger', 'Breakfast']
      },

      {
        id: 5,
        name: 'Gà rán',
        cookTime:'30',
        price: 22000,
        favorite: false,
        origins: ['Mẽo'],
        star: 4.6,
        imageUrl :'assets/friechicken.jpg',
        tags: ['Fastfood', 'Chicken', 'Lunch']
      },

      {
        id: 6,
        name: 'Khoai tây chiên',
        cookTime:'10-15',
        price: 20000,
        favorite: false,
        origins: ['Mẽo'],
        star: 4.5,
        imageUrl :'assets/khoaitaychien.jpg',
        tags: ['Fastfood', 'Khoai', 'Lunch']
      },

      {
        id: 7,
        name: 'Tokbokki',
        cookTime:'20-25',
        price: 35,
        favorite: false,
        origins: ['Hàn Cuốc'],
        star: 4.5,
        imageUrl :'assets/tokbokki.jpg',
        tags: ['Fastfood', 'Tokbokki', 'Breakfast']
      },

      {
        id: 8,
        name: 'Bánh trán trộn',
        cookTime:'10',
        price: 25000,
        favorite: false,
        origins: ['Việt Nam'],
        star: 4.5,
        imageUrl :'assets/banhtrang.jpg',
        tags: ['Fastfood', 'Bánh trán', 'Lunch']
      },

    ];
  }
}
