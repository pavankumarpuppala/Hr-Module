import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { NavTopbarComponent } from '../Components/nav-topbar/nav-topbar.component';
import { NavSidebarComponent } from '../Components/nav-sidebar/nav-sidebar.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,HttpClientModule,RouterModule,NavTopbarComponent,NavSidebarComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'PayslipGenerator';
}
