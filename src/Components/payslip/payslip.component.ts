import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DialogModule } from 'primeng/dialog';
import { MonthlySalarySlipComponent } from '../monthly-salary-slip/monthly-salary-slip.component';
import { EmpService } from '../../Services/emp.service';
import { EmployeeModel } from '../../Model/EmpModels';
import { FormsModule } from '@angular/forms';
import { CalendarModule } from 'primeng/calendar';
import { PayslipTemplatesComponent } from '../payslip-templates/payslip-templates.component';


@Component({
  selector: 'app-payslip',
  imports: [CommonModule,FormsModule, DialogModule, MonthlySalarySlipComponent,CalendarModule,PayslipTemplatesComponent],
  templateUrl: './payslip.component.html',
  styleUrl: './payslip.component.css'
})
export class PayslipComponent implements OnInit{

  EmpMonthlyPayslipList: EmployeeModel[] = [];
  PayMonth: string ='';
  selectedDateTime: Date = new Date();
  constructor(private router: Router, private empService: EmpService) { }
  Navtoempsalry(payitem:any) {
    this.router.navigate(['/emppaycycle'],{ queryParams: { employeItem: JSON.stringify(payitem.EMP_No) } });
  }
  NavtoempMonthlyslip() {
    this.router.navigate(['/monthlyslip']);
  }
  showMonthlySlip = false;
  showPaySlipFrom = false;
  selectedEmpId = 101; // Example — this could come from a table or selection
  selectedEmpId1=11;
  ngOnInit(): void {
    this.PayMonth = new Date().toISOString().slice(0, 7); // "yyyy-MM"
    this.getemployePayListByMonth();
  }
  openPayslip() {
    this.showMonthlySlip = true;
  }
  closePopup() {
    this.showMonthlySlip = false;
  }
  openPayslipFrom(){
   this.showPaySlipFrom=true;
  }
  closepayslipForm(){
   this.showPaySlipFrom = false;
  }
  ngAfterViewInit() {
    const today = new Date().toISOString().split('T')[0]; // Format: yyyy-mm-dd
    const input = document.getElementById('PayMonth') as HTMLInputElement;
    if (input) {
      input.value = today;
    }
  }

  getemployePayListByMonth() {
    let reqobj = {
      "PaymentMonth": this.PayMonth
    }
    this.empService.getemployePayListByMonth(reqobj).subscribe({
      next: data => {
        if (data.Status == "Success") {
          this.EmpMonthlyPayslipList = data.rows || [];
        }
      },
      error: err => {

      }
    })
  }
}
