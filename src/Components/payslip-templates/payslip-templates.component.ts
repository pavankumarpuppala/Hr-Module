import { Component, Input, OnInit } from '@angular/core';
import { EmpService } from '../../Services/emp.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-payslip-templates',
  imports: [],
  templateUrl: './payslip-templates.component.html',
  styleUrl: './payslip-templates.component.css'
})
export class PayslipTemplatesComponent implements OnInit{

  @Input() empId!: number;
  employeInfo: any = {};
  constructor(private _empservice: EmpService) { }
  ngOnInit() {
    console.log('Employee ID for payslip:', this.empId);
    // Fetch payslip data for empId here
    this.getPayslipDetailsForEmployeeByMonth();
  }
  getPayslipDetailsForEmployeeByMonth() {
    let reqobj = {
      "EMP_No": "16",
      "PayMonth":"2025-06-01",
      "WorkingDays":28
    }
    this._empservice.getPayslipDetailsForEmployeeByMonth(reqobj).subscribe({
      next: data => {
        if(data.Status=="Success"){
           console.log(data);
           this.employeInfo=data.rows[0];
        }
      },
      error: err => {
        console.log("error");
      }
    })
  }
}
