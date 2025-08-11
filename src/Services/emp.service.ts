import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { EmployeeKycDetails, EmployeeModel } from '../Model/EmpModels';
import { catchError, Observable } from 'rxjs';
import { environment } from '../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class EmpService {


  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  // GET all employees
  getEmployees(employee: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + "EmpRegistration/GetAllEmployes", employee);;
  }

  // GET employee by ID
  getEmployeeById(employee: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + "EmpRegistration/GetEmployeById", employee);
  }
  // GET employee by ID
  getEmployeeKycDetailsById(employee: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + "EmpRegistration/GetEmployeKycDetailsById", employee);
  }
  // GET employee by ID
  getEmployeePayslipDetailsById(employee: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + "EmpRegistration/GetEmployeePayslipDetailsById", employee);
  }
  // ADD new employee
  addEmployee(employee: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + "EmpRegistration/AddUpdateEmploye", employee);
  }

  // UPDATE employee by ID
  updateEmployee(id: number, employee: EmployeeModel): Observable<EmployeeModel> {
    return this.http.put<EmployeeModel>(`${this.apiUrl}/${id}`, employee);
  }
  addEmployeKycDetails(employee: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + "EmpRegistration/AddUpdateEmployeKycDetais", employee)
  }
  addUpdateEmployePayslipDetails(employee: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + "EmpRegistration/AddUpdateEmployePayslipDetais", employee)
  }

  getemployePayListByMonth(employee: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + "EmpRegistration/GetemployePayListByMonth", employee)
  }
  deleteEmployeById(employe: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + "EmpRegistration/DeleteEmployeById", employe)
  }
  getemployepayslipInfoById(employe: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + "EmpRegistration/GetemployepayslipInfoById", employe)
  }
  getPayslipDetailsForEmployeeByMonth(employe: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + "EmpRegistration/GetPayslipDetailsForEmployeeByMonth", employe)
  }
  AddupdateEmployeAttendance(employe: any):Observable<any>{
    return this.http.post<any>(this.apiUrl + "EmpRegistration/AddupdateEmployeAttendance", employe)
  }
}
