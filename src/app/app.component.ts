import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { SearchComponent } from './search/search.component';
import { FooterComponent } from './footer/footer.component';
import { TagsComponent } from './tags/tags.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, SearchComponent, FooterComponent, TagsComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'], // Sửa từ styleUrl thành styleUrls
})
export class AppComponent {
  title = 'foodorder';
}
