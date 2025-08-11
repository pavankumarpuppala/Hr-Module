import { Component, OnInit } from '@angular/core';
import { EmpService } from '../../Services/emp.service';
import { CommonModule } from '@angular/common';
import { EmployePayslipDetails } from '../../Model/EmpModels';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-emp-salary-slip',
  imports: [CommonModule],
  templateUrl: './emp-salary-slip.component.html',
  styleUrl: './emp-salary-slip.component.css'
})
export class EmpSalarySlipComponent implements OnInit {

  empNo: number = 0;
  selectEmployeData: any = {};
  constructor(private router: Router, private _empservice: EmpService, private route: ActivatedRoute) { }
  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.empNo = +params['employeItem']; // + converts string to number
      console.log('Received EMP_No:', this.empNo);
      this.getEmployePayslipDeatils(this.empNo);
    });
  }
  getEmployePayslipDeatils(EMP_No: any) {
    let reqObj = {
      "Org_Id": 1,
      "EMP_No": EMP_No || 0
    }
    this._empservice.getemployepayslipInfoById(reqObj).subscribe({
      next: data => {
        if (data.Status == "Success") {
          let employePayslipObj: EmployePayslipDetails = data.rows || {};
          if (employePayslipObj && Object.keys(employePayslipObj).length > 0) {
            this.selectEmployeData = employePayslipObj;
          }
        }
      },
      error: err => {

      }
    })
  }
}
