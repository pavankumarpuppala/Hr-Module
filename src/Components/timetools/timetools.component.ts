import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmpService } from '../../Services/emp.service';

@Component({
  selector: 'app-timetools',
  imports: [CommonModule,FormsModule],
  templateUrl: './timetools.component.html',
  styleUrl: './timetools.component.css'
})
export class TimetoolsComponent implements OnInit{

constructor(private _empService:EmpService){}
   selectedMonth: string = ''; // format: YYYY-MM
  totalWorkingDays: number = 0;
PayMonth:any;
EmpMonthlyPayslipList:any[]=[];
  employeeList = [
    { EMP_No: 1, EMP_Name: 'John Doe', presentDays: 0,LeaveDays:0, remarks: '' },
    { EMP_No: 2, EMP_Name: 'Priya Sharma', presentDays: 0, LeaveDays:0,remarks: '' },
    { EMP_No: 3, EMP_Name: 'Amit Patel', presentDays: 0,LeaveDays:0, remarks: '' }
    // load from API
  ];
  ngOnInit(): void {
    this.getemployePayListByMonth();
  }
 getemployePayListByMonth() {
    let reqobj = {
      "PaymentMonth": "2025-06"
    }
    this._empService.getemployePayListByMonth(reqobj).subscribe({
      next: data => {
        if (data.Status == "Success") {
          this.EmpMonthlyPayslipList = data.rows || [];
          this.employeeList = data.rows || [];
        }
      },
      error: err => {

      }
    })
  }
  loadEmployeeData(){}
  saveAttendance() {
     const formattedDate = this.selectedMonth + '-01';
    const attendanceData = this.employeeList.map(emp => ({
      EMP_No: emp.EMP_No,
      PresentDays: emp.presentDays,
      Remarks: emp.remarks,
      LeaveDays:emp.LeaveDays
    }));

    const payload = {
      PayMonth: formattedDate,
      CreatedBy: 'admin',
      AttendanceData: JSON.stringify(attendanceData),
      TotalWorkingDays:this.totalWorkingDays
    };

    this._empService.AddupdateEmployeAttendance(payload).subscribe({
      next:data=>{
      console.log(data);
      },
      error:err=>{
        console.log("error");
      }
    });
  }

  cancel() {
    // Optional: Reset or navigate away
  }
}
