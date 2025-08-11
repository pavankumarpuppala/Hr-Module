import { CommonModule, DatePipe } from '@angular/common';
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { EmpService } from '../../Services/emp.service';
import { EmployeeKycDetails, EmployeeModel, EmployePayslipDetails, } from '../../Model/EmpModels';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CalendarModule } from 'primeng/calendar';


declare var $: any;


@Component({
  selector: 'app-addupdate-empsalary',
  imports: [
    CommonModule
    , ReactiveFormsModule
    , FormsModule, CalendarModule
  ],
  templateUrl: './addupdate-empsalary.component.html',
  styleUrl: './addupdate-empsalary.component.css',
  providers: [DatePipe]
})
export class AddupdateEmpsalaryComponent implements AfterViewInit, OnInit {

  employeeForm!: FormGroup;
  employeeKycForm!: FormGroup;
  employeePaySlipForm!: FormGroup;
  isempsalaryInd: boolean = true;
  isempInd: boolean = false;
  selectedEmpObj = {
    "EMP_Id": "",
    "EMP_No": 0,
    "EmployeeKYCID": 0,
    "EmployeePayslipID": 0
  };
  selectedEmpNo: number | undefined;
  departmentsList = [
    { label: 'Select Department', value: '' },
    { label: 'HR', value: 'HR' },
    { label: 'IT', value: 'IT' },
    { label: 'Finance', value: 'Finance' },
    { label: 'Marketing', value: 'Marketing' }
  ];
  genderList = [
    { label: 'Select Gender', value: '' },
    { label: 'Male', value: 'Male' },
    { label: 'Female', value: 'Female' }
  ];

  constructor(private fb: FormBuilder, private router: Router, private _empservice: EmpService, private datePipe: DatePipe, private route: ActivatedRoute) {
    this.initform();
  }
  getEmptyEmployee(): EmployeeModel {
    return {
      EMP_Id: '',
      EMP_No: null,
      EMP_Name: '',
      EMP_LastName: '',
      EMP_EmailID: '',
      EMP_MobileNo: '',
      EMP_DOB: null,
      EMP_Gender: '',
      EMP_Department: '',
      EMP_Designation: '',
      EMP_JoiningDate: null,
      Emp_CreatedDt: null,
      EMP_ModifiedDt: null,
      EMP_CreateBy: 0,
      EMP_ModifiedBy: 0,
      EMP_DeleteInd: false,
      Org_Id: 1
    };
  }
  getEmptyEmployeeKyc(): EmployeeKycDetails {
    return {
      EmployeeKYCID: 0,
      EMP_No: 0,
      EMP_Id: '',
      PANNumber: '',
      AadhaarNumber: '',
      BankAccountNumber: '',
      IFSCCode: '',
      UAN: '',
      CTC: '',
      CreatedDate: '',
      UpdatedDate: ''
    };
  }
  getEmptyEmpolyePayslip(): EmployePayslipDetails {
    return {
      EmployeePayslipID: 0,
      EMP_No: 0,
      EMP_Id: '',
      BasicSalary: '',
      HRA: '',
      TotalDeductions: '',
      Bonus: '',
      OvertimeRatePerHour: '',
      NetPay: '',
      PayRollCompany: '',
    };
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const empNo = params['employeItem'];
      if (empNo) {
        const empObj = JSON.parse(empNo);
        console.log('Received employee object:', empObj);
        this.selectedEmpObj.EMP_No = empObj;
        this.getEmployeById(empObj);
        this.getEmployeKycDeatils(empObj);
        this.getEmployePayslipDeatils(empObj)
        this.router.navigate([], {
          relativeTo: this.route,
          queryParams: {},
          replaceUrl: true
        });
      }
    });
  }

  ngAfterViewInit() {
    ($('#EMP_DOB') as any).datepicker({
      autoclose: true,
      format: 'yyyy-mm-dd',
      todayHighlight: true
    }).on('changeDate', (e: any) => {
      const selectedDate = ($('#EMP_DOB') as any).datepicker('getFormattedDate');
      this.employeeForm.get('EMP_DOB')?.setValue(selectedDate); // Update reactive form
    });

    // Optionally set today's date as default
    ($('#EMP_DOB') as any).datepicker('setDate', new Date());
    this.employeeForm.get('EMP_DOB')?.setValue(
      ($('#EMP_DOB') as any).datepicker('getFormattedDate')
    );

    ($('#EMP_JoiningDate') as any).datepicker({
      autoclose: true,
      format: 'yyyy-mm-dd',
      todayHighlight: true
    }).on('changeDate', (e: any) => {
      const selectedDate = ($('#EMP_JoiningDate') as any).datepicker('getFormattedDate');
      this.employeeForm.get('EMP_JoiningDate')?.setValue(selectedDate); // Update reactive form
    });

    // Optionally set today's date as default
    ($('#EMP_JoiningDate') as any).datepicker('setDate', new Date());
    this.employeeForm.get('EMP_DOB')?.setValue(
      ($('#EMP_JoiningDate') as any).datepicker('getFormattedDate')
    );
  }

  initform(): void {
    const defaultEmployee = this.getEmptyEmployee();
    this.employeeForm = this.fb.group({
      EMP_Id: [defaultEmployee.EMP_Id, Validators.required],
      EMP_No: [defaultEmployee.EMP_No],
      EMP_Name: [defaultEmployee.EMP_Name, Validators.required],
      EMP_LastName: [defaultEmployee.EMP_LastName, Validators.required],
      EMP_EmailID: [defaultEmployee.EMP_EmailID, Validators.required],
      EMP_MobileNo: [defaultEmployee.EMP_MobileNo, Validators.required],
      EMP_DOB: [defaultEmployee.EMP_Designation, Validators.required],
      EMP_Gender: [defaultEmployee.EMP_Gender, Validators.required],
      EMP_Department: [defaultEmployee.EMP_Department, Validators.required],
      EMP_Designation: [defaultEmployee.EMP_Designation, Validators.required],
      EMP_JoiningDate: [defaultEmployee.EMP_JoiningDate],
      Emp_CreatedDt: [defaultEmployee.Emp_CreatedDt],
      EMP_ModifiedDt: [defaultEmployee.EMP_ModifiedDt],
      EMP_CreateBy: [defaultEmployee.EMP_CreateBy],
      EMP_ModifiedBy: [defaultEmployee.EMP_ModifiedBy],
      EMP_DeleteInd: [defaultEmployee.EMP_DeleteInd],
      Org_Id: [defaultEmployee.Org_Id]
    });
    const defacultemployeeKycForm = this.getEmptyEmployeeKyc();
    this.employeeKycForm = this.fb.group({
      EMP_Id: [defacultemployeeKycForm.EMP_Id, Validators.required],
      PANNumber: [defacultemployeeKycForm.PANNumber, Validators.required],
      AadhaarNumber: [defacultemployeeKycForm.AadhaarNumber, Validators.required],
      BankAccountNumber: [defacultemployeeKycForm.BankAccountNumber, Validators.required],
      IFSCCode: [defacultemployeeKycForm.IFSCCode, Validators.required],
      UAN: [defacultemployeeKycForm.UAN, Validators.required],
      CTC: [defacultemployeeKycForm.CTC, Validators.required],
    });
    const defacultemployeePayslipForm = this.getEmptyEmpolyePayslip();
    this.employeePaySlipForm = this.fb.group({
      EmployeePayslipID: [defacultemployeePayslipForm.EmployeePayslipID, Validators.required],
      PANNumber: [defacultemployeePayslipForm.EMP_No, Validators.required],
      EMP_Id: [defacultemployeePayslipForm.EMP_Id, Validators.required],
      BasicSalary: [defacultemployeePayslipForm.BasicSalary, Validators.required],
      HRA: [defacultemployeePayslipForm.HRA, Validators.required],
      TotalDeductions: [defacultemployeePayslipForm.TotalDeductions, Validators.required],
      Bonus: [defacultemployeePayslipForm.Bonus, Validators.required],
      OvertimeRatePerHour: [defacultemployeePayslipForm.OvertimeRatePerHour, Validators.required],
      NetPay: [defacultemployeePayslipForm.NetPay, Validators.required],
      PayRollCompany: [defacultemployeePayslipForm.PayRollCompany, Validators.required],
    });
  }

  onSubmitEmploye() {
    let employee: EmployeeModel = this.getEmptyEmployee();
    employee.EMP_Id = this.employeeForm.controls['EMP_Id'].value || null;
    employee.EMP_Name = this.employeeForm.controls['EMP_Name'].value || null;
    employee.EMP_LastName = this.employeeForm.controls['EMP_LastName'].value || "";
    employee.EMP_EmailID = this.employeeForm.controls['EMP_EmailID'].value || "";
    employee.EMP_DOB = this.employeeForm.controls['EMP_DOB'].value;
    employee.EMP_Gender = this.employeeForm.controls['EMP_Gender'].value || "";
    employee.EMP_JoiningDate = this.employeeForm.controls['EMP_JoiningDate'].value || "";
    employee.EMP_MobileNo = this.employeeForm.controls['EMP_MobileNo'].value || "";
    employee.EMP_Department = this.employeeForm.controls['EMP_Department'].value || "";
    employee.EMP_Designation = this.employeeForm.controls['EMP_Designation'].value || "";
    employee.EMP_CreateBy = 0;
    employee.Emp_CreatedDt = new Date();
    employee.EMP_ModifiedBy = 0;
    employee.EMP_ModifiedDt = new Date();
    employee.EMP_No = this.selectedEmpObj.EMP_No || 0;
    if (employee.EMP_Id && employee.EMP_Id != '') {
      this._empservice.addEmployee(employee).subscribe({
        next: data => {
          if (data.Status == "Success") {
            alert('Employe Added Succesfully');
            let empoye = data.rows || [];
            if (empoye && Object.keys(empoye).length > 0) {
              let empObj = empoye.EMP_No || 0;
              this.selectedEmpObj.EMP_No = empObj;
              this.selectedEmpObj.EMP_Id = empoye.EMP_Id || 0;
              this.employeeKycForm.get('EMP_No')?.setValue(this.selectedEmpObj.EMP_No);
              this.employeeKycForm.get('EMP_Id')?.setValue(this.selectedEmpObj.EMP_Id);
              this.getEmployeKycDeatils(empObj);
              this.navtosalrydetails();
            }
          }
        },
        error: err => {
          console.error(err);
          alert('Something went wrong!');
        }
      });
    } else {
      console.log('Adding new employee:', employee);
    }
  }
  onSubmitkycform() {
    let employeekyc: EmployeeKycDetails = this.getEmptyEmployeeKyc();
    employeekyc.EMP_Id = this.employeeKycForm.controls['EMP_Id'].value || '';
    employeekyc.EMP_No = this.selectedEmpObj.EMP_No || 0;
    employeekyc.EmployeeKYCID = this.selectedEmpObj.EmployeeKYCID || 0;
    employeekyc.PANNumber = this.employeeKycForm.controls['PANNumber'].value || '';
    employeekyc.AadhaarNumber = this.employeeKycForm.controls['AadhaarNumber'].value || '';
    employeekyc.BankAccountNumber = this.employeeKycForm.controls['BankAccountNumber'].value || '';
    employeekyc.IFSCCode = this.employeeKycForm.controls['IFSCCode'].value || '';
    employeekyc.UAN = this.employeeKycForm.controls['UAN'].value || '';
    employeekyc.CTC = this.employeeKycForm.controls['CTC'].value || '';
    this._empservice.addEmployeKycDetails(employeekyc).subscribe({
      next: data => {
        if (data.Status = "Success") {
          console.log(data);
          let empoye = data.rows || [];
          if (empoye && Object.keys(empoye).length > 0) {
            let empObj = empoye.EMP_No || 0;
            this.selectedEmpObj.EMP_No = empObj;
            this.selectedEmpObj.EmployeeKYCID = empoye.EmployeeKYCID || 0;
            this.employeePaySlipForm.get('EMP_No')?.setValue(this.selectedEmpObj.EMP_No);
            this.employeePaySlipForm.get('EMP_Id')?.setValue(this.selectedEmpObj.EMP_Id);
            this.getEmployePayslipDeatils(empObj);
            this.NavtoPayslip();
          }
        }
      },
      error: data => {

      }
    })
  }
  onSubmitPayslipfrom() {
    let employeePayslip: EmployePayslipDetails = this.getEmptyEmpolyePayslip();
    employeePayslip.EMP_Id = this.employeePaySlipForm.controls['EMP_Id'].value || '';
    employeePayslip.EMP_No = this.selectedEmpObj.EMP_No || 0;
    employeePayslip.EmployeePayslipID = this.selectedEmpObj.EmployeePayslipID || 0;
    employeePayslip.BasicSalary = this.employeePaySlipForm.controls['BasicSalary'].value || '';
    employeePayslip.HRA = this.employeePaySlipForm.controls['HRA'].value || '';
    employeePayslip.TotalDeductions = this.employeePaySlipForm.controls['TotalDeductions'].value || '';
    employeePayslip.Bonus = this.employeePaySlipForm.controls['Bonus'].value || '';
    employeePayslip.OvertimeRatePerHour = this.employeePaySlipForm.controls['OvertimeRatePerHour'].value || '';
    employeePayslip.NetPay = this.employeePaySlipForm.controls['NetPay'].value || '';
    employeePayslip.PayRollCompany = this.employeePaySlipForm.controls['PayRollCompany'].value || '';
    this._empservice.addUpdateEmployePayslipDetails(employeePayslip).subscribe({
      next: data => {
        if (data.Status = "Success") {
          console.log(data);
          this.router.navigate(['/employe']);
        }
      },
      error: data => {

      }
    })
  }
  navtosalrydetails() {
    this.isempsalaryInd = false;
  }
  Backtoemp() {
    this.isempsalaryInd = true;
  }
  NavtoPayslip() {
    this.isempInd = true;
    this.isempsalaryInd = false;
  }
  getEmployeById(EMP_No: any) {
    let reqObj = {
      "EMP_No": EMP_No || 0
    }
    this._empservice.getEmployeeById(reqObj).subscribe({
      next: data => {
        if (data.Status == "Success") {
          let employeObj: EmployeeModel = data.rows || {};
          if (employeObj && Object.keys(employeObj).length > 0) {
            this.selectedEmpObj.EMP_No = employeObj.EMP_No || 0;
            this.selectedEmpObj.EMP_Id = employeObj.EMP_Id || '';
            this.employeeForm.get('EMP_Name')?.setValue(employeObj.EMP_Name);
            this.employeeForm.get('EMP_LastName')?.setValue(employeObj.EMP_LastName);
            this.employeeForm.get('EMP_DOB')?.setValue(employeObj.EMP_DOB);
            this.employeeForm.get('EMP_Gender')?.setValue(employeObj.EMP_Gender);
            this.employeeForm.get('EMP_JoiningDate')?.setValue(employeObj.EMP_JoiningDate);
            this.employeeForm.get('EMP_Department')?.setValue(employeObj.EMP_Department);
            this.employeeForm.get('EMP_Designation')?.setValue(employeObj.EMP_Designation);
            this.employeeForm.get('EMP_EmailID')?.setValue(employeObj.EMP_EmailID);
            this.employeeForm.get('EMP_Id')?.setValue(employeObj.EMP_Id);
            this.employeeForm.get('EMP_MobileNo')?.setValue(employeObj.EMP_MobileNo);
          }
        }
      },
      error: err => {

      }
    })
  }

  getEmployeKycDeatils(EMP_No: any) {
    let reqObj = {
      "EMP_No": EMP_No || 0
    }
    this._empservice.getEmployeeKycDetailsById(reqObj).subscribe({
      next: data => {
        if (data.Status == "Success") {
          let employeKycObj: EmployeeKycDetails = data.rows || {};
          if (employeKycObj && Object.keys(employeKycObj).length > 0) {
            this.selectedEmpObj.EMP_No == employeKycObj.EMP_No || 0;
            this.selectedEmpObj.EmployeeKYCID = employeKycObj.EmployeeKYCID || 0
            this.employeeKycForm.get('EmployeeKYCID')?.setValue(employeKycObj.EmployeeKYCID);
            this.employeeKycForm.get('EMP_No')?.setValue(employeKycObj.EMP_No);
            this.employeeKycForm.get('EMP_Id')?.setValue(this.selectedEmpObj.EMP_Id);
            this.employeeKycForm.get('PANNumber')?.setValue(employeKycObj.PANNumber);
            this.employeeKycForm.get('AadhaarNumber')?.setValue(employeKycObj.AadhaarNumber);
            this.employeeKycForm.get('BankAccountNumber')?.setValue(employeKycObj.BankAccountNumber);
            this.employeeKycForm.get('IFSCCode')?.setValue(employeKycObj.IFSCCode);
            this.employeeKycForm.get('UAN')?.setValue(employeKycObj.UAN);
            this.employeeKycForm.get('CTC')?.setValue(employeKycObj.CTC);
          }
        }
      },
      error: err => {

      }
    })
  }
  getEmployePayslipDeatils(EMP_No: any) {
    let reqObj = {
      "EMP_No": EMP_No || 0
    }
    this._empservice.getEmployeePayslipDetailsById(reqObj).subscribe({
      next: data => {
        if (data.Status == "Success") {
          let employePayslipObj: EmployePayslipDetails = data.rows || {};
          if (employePayslipObj && Object.keys(employePayslipObj).length > 0) {
            this.selectedEmpObj.EMP_No == employePayslipObj.EMP_No || 0;
            this.selectedEmpObj.EmployeePayslipID = employePayslipObj.EmployeePayslipID || 0
            this.employeePaySlipForm.get('EmployeePayslipID')?.setValue(employePayslipObj.EmployeePayslipID);
            this.employeePaySlipForm.get('EMP_No')?.setValue(employePayslipObj.EMP_No);
            this.employeePaySlipForm.get('EMP_Id')?.setValue(this.selectedEmpObj.EMP_Id);
            this.employeePaySlipForm.get('BasicSalary')?.setValue(employePayslipObj.BasicSalary);
            this.employeePaySlipForm.get('HRA')?.setValue(employePayslipObj.HRA);
            this.employeePaySlipForm.get('TotalDeductions')?.setValue(employePayslipObj.TotalDeductions);
            this.employeePaySlipForm.get('Bonus')?.setValue(employePayslipObj.Bonus);
            this.employeePaySlipForm.get('OvertimeRatePerHour')?.setValue(employePayslipObj.OvertimeRatePerHour);
            this.employeePaySlipForm.get('NetPay')?.setValue(employePayslipObj.NetPay);
            this.employeePaySlipForm.get('PayRollCompany')?.setValue(employePayslipObj.PayRollCompany);
          }
        }
      },
      error: err => {

      }
    })
  }
}
