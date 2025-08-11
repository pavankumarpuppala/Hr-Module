export interface EmployeeModel {
  EMP_Id:string;
  EMP_No:number|null;
  EMP_Name: string;
  EMP_LastName: string;
  EMP_EmailID: string;
  EMP_MobileNo: string;
  EMP_DOB:Date|null;
  EMP_Gender:string|null;
  EMP_Department: string;
  EMP_Designation: string;
  EMP_JoiningDate?: Date|null;
  Emp_CreatedDt?: Date|null;
  EMP_ModifiedDt?: Date|null;
  EMP_CreateBy: number;
  EMP_ModifiedBy: number;
  EMP_DeleteInd: boolean;
  Org_Id:number
}


export interface EmployeeKycDetails {
  EmployeeKYCID:number;
  EMP_No: number;
  EMP_Id:string;
  PANNumber: string;
  AadhaarNumber: string;
  BankAccountNumber: string;
  IFSCCode: string;
  UAN: string;
  CTC: string;
  CreatedDate: string; 
  UpdatedDate: string;  
}
export interface EmployePayslipDetails{
  EmployeePayslipID:number;
  EMP_No: number;
  EMP_Id:string; 
  BasicSalary: string;
  HRA: string;
  TotalDeductions: string;
  Bonus?: string;
  OvertimeRatePerHour?: string;
  NetPay?: string;
  PayRollCompany?:string;
}