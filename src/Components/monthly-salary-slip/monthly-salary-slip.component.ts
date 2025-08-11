import { Component, Input } from '@angular/core';
import { EmpService } from '../../Services/emp.service';

@Component({
  selector: 'app-monthly-salary-slip',
  imports: [],
  templateUrl: './monthly-salary-slip.component.html',
  styleUrl: './monthly-salary-slip.component.css'
})
export class MonthlySalarySlipComponent {
  @Input() empId!: number;
  constructor(private _empservice: EmpService) { }
  employeInfo: any = {};
  ngOnInit() {
    console.log('Employee ID for payslip:', this.empId);
    // Fetch payslip data for empId here
    this.getPayslipDetailsForEmployeeByMonth();
  }
  getPayslipDetailsForEmployeeByMonth() {
    let reqobj = {
      "EMP_No": "16",
      "PayMonth": "2025-06-01",
      "WorkingDays": 28
    }
    this._empservice.getPayslipDetailsForEmployeeByMonth(reqobj).subscribe({
      next: data => {
        if (data.Status == "Success") {
          console.log(data);
          this.employeInfo = data.rows[0];
        }
      },
      error: err => {
        console.log("error");
      }
    })
  }
}
