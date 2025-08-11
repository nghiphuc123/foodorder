import { Component, OnInit } from '@angular/core';
import { FoodService } from '../services/food/food.service';
import { CommonModule } from '@angular/common'; // Import CommonModule
import { Foods } from '../shared/models/food';
import {ActivatedRoute, RouterModule} from '@angular/router'
import { TagsComponent } from '../tags/tags.component';
import { FormsModule } from '@angular/forms';
import { FoodpageComponent } from '../foodpage/foodpage.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, TagsComponent, RouterModule, FormsModule, FoodpageComponent], // Thêm CommonModule để sử dụng *ngFor, *ngIf
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'] // Sửa thành styleUrls
})
export class HomeComponent implements OnInit { // Thêm OnInit vào interface để sử dụng ngOnInit
  foods: Foods[] = [];

  constructor(private fs: FoodService, private route:ActivatedRoute) { }

  ngOnInit(): void { // Sửa lại ngOninit() thành ngOnInit()
    this.route.params.subscribe(params => {
      if(params['searchItem'])
        this.foods = this.fs.getAll().filter(food => food.name.toLowerCase().includes(params['searchItem'].toLowerCase()));
      else if(params['tag'])
        this.foods = this.fs.getAllFoodByTag(params['tag'])
      else
      this.foods = this.fs.getAll();
    })

  }
}
