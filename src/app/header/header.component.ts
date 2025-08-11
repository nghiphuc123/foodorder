import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [], // Nếu bạn có các module khác cần import, thêm vào đây
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'] // Đúng là styleUrls
})
export class HeaderComponent {
  // Logic của header component
}
