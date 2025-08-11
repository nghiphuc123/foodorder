import { Component, Input, OnInit } from '@angular/core';
import { Tag } from '../shared/models/Tag';
import { FoodService } from '../services/food/food.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-tags',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './tags.component.html',
  styleUrls: ['./tags.component.css'] // Sửa lại 'styleUrl' thành 'styleUrls'
})
export class TagsComponent implements OnInit{
  @Input()
  foodPageTags?:string[];
  @Input()
  justifyContent:string = 'center'

  tags?:Tag[] = []
  constructor(private fs:FoodService){}

  ngOnInit(): void{
    if(!this.foodPageTags)
    this.tags = this.fs.getAllTag();
  }
}
