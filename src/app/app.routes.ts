import { Routes } from '@angular/router';
import { EmployeComponent } from '../Components/employe/employe.component';
import { AddupdateEmpsalaryComponent } from '../Components/addupdate-empsalary/addupdate-empsalary.component';
import { PayslipComponent } from '../Components/payslip/payslip.component';
import { EmpSalarySlipComponent } from '../Components/emp-salary-slip/emp-salary-slip.component';
import { PageNotFoundComponent } from '../Components/page-not-found/page-not-found.component';
import { MonthlySalarySlipComponent } from '../Components/monthly-salary-slip/monthly-salary-slip.component';
import { PayslipTemplatesComponent } from '../Components/payslip-templates/payslip-templates.component';
import { TimetoolsComponent } from '../Components/timetools/timetools.component';

export const routes: Routes = [
  { path: 'empsalary', component: AddupdateEmpsalaryComponent },
  { path: 'employe', component: EmployeComponent },
  { path: 'payslip', component: PayslipComponent },
  { path: 'emppaycycle', component: EmpSalarySlipComponent },
  { path: 'paysliptemplate', component: EmpSalarySlipComponent },
  { path: 'monthlyslip', component: MonthlySalarySlipComponent },
  { path: 'payslipform', component: PayslipTemplatesComponent },
  { path: 'timetools', component: TimetoolsComponent },
  { path: '**', component: PageNotFoundComponent },
];
