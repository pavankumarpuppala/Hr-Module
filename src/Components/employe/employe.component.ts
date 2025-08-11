import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeModel } from '../../Model/EmpModels';
import { EmpService } from '../../Services/emp.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Init } from 'v8';


@Component({
  selector: 'app-employe',
  imports: [
    CommonModule, FormsModule
  ],
  templateUrl: './employe.component.html',
  styleUrl: './employe.component.css'
})
export class EmployeComponent implements OnInit {
  
  employeesList: EmployeeModel[] = []; 

  newEmployee: Partial<EmployeeModel> = {
    EMP_Name: '',
    EMP_Department: '',
    EMP_Designation: '',
    EMP_CreateBy: 1,
    EMP_ModifiedBy: 1,
    EMP_DeleteInd: false
  };
  updatedEmployee: Partial<EmployeeModel> = {
    EMP_Id: '',
    EMP_Name: '',
    EMP_Department: '',
    EMP_Designation: '',
    EMP_CreateBy: 1,
    EMP_ModifiedBy: 1,
    EMP_DeleteInd: false
  };
 ngOnInit():void{
    this.getemployeList();
 }
  constructor(private empService: EmpService, private router: Router) { }

  loadEmployees() {
    let reqobj = {
      "Org_Id": 1
    }
    this.empService.getEmployees(reqobj).subscribe({
      next: data => {
        if(data.Status=="Success"){
          this.employeesList=data.rows||[];
        }
        console.log("Response from API:", data);
      },
      error: err => {
        console.error("Error occurred:", err);
        // Optional: Show user-friendly message or retry
      }
    });
  }
  goToAddEmployee() {
    this.router.navigate(['/empsalary']);
  }
  getemployeList() {
    this.loadEmployees();
  }
  addNewEmployee() {
    
  }

  updateEmployee() {
   
  }
  EditEmployeById(item:any){
    console.log(item);
    this.router.navigate(['/empsalary'],{ queryParams: { employeItem: JSON.stringify(item.EMP_No) } });
  }
 
  DeleteEmployeId(item:any){
     let reqObj={
      "EMP_No":item.EMP_No
     }
     this.empService.deleteEmployeById(reqObj).subscribe({
      next:data=>{
       console.log(data);
       this.loadEmployees();
      },
      error:err=>{
        console.log(err);
      }
     })
  }
}
