import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-nav-sidebar',
  imports: [CommonModule, RouterModule],
  templateUrl: './nav-sidebar.component.html',
  styleUrl: './nav-sidebar.component.css'
})
export class NavSidebarComponent {

  constructor(private router: Router) { }
  TabNo: number = 2;
  navtoEmploye() {
    this.TabNo = 2;
    this.router.navigate(['/employe']);
  }

  navtoPayslip() {
    this.TabNo = 3;
    this.router.navigate(['/payslip']);
  }
  navtoTimeTools() {
    this.TabNo = 4;
    this.router.navigate(['/timetools']);
  }
  navtoDashboard() {
    this.TabNo = 1;
    this.router.navigate(['/']);
  }
}
