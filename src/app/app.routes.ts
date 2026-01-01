import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Layout } from './pages/layout/layout';
import { Dashboard } from './pages/dashboard/dashboard';

import { EmployeeListComponent } from './pages/employee/employee-list/employee-list.component';
import { EmployeeFormComponent } from './pages/employee/employee-form/employee-form.component';

import { PayrollHeadListComponent } from './pages/payroll/payroll-head/payroll-head-list/payroll-head-list';
import { PayrollHeadFormComponent } from './pages/payroll/payroll-head/payroll-head-form/payroll-head-form';

import { GradePayrollConfigListComponent } from './pages/payroll/grade-payroll-config/grade-payroll-config-list/grade-payroll-config-list';
import { GradePayrollConfigFormComponent } from './pages/payroll/grade-payroll-config/grade-payroll-config-form/grade-payroll-config-form';

import { PayrollHistoryComponent } from './pages/payroll/payroll-history/payroll-history';
import { PayrollResultsComponent } from './pages/payroll/payroll-results/payroll-results';
import { ProcessPayrollComponent } from './pages/payroll/process-payroll/process-payroll';

import { EmployeePayrollOverrideComponent } from './pages/payroll/employee-payroll-override/employee-payroll-override';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },

  {
    path: '',
    component: Layout,
    children: [

      { path: 'dashboard', component: Dashboard },

      // ✅ Employee
      { path: 'employee', component: EmployeeListComponent },
      { path: 'employee/add', component: EmployeeFormComponent },
      { path: 'employee/edit/:id', component: EmployeeFormComponent },


      {
    path: 'payroll-head',
    loadComponent: () =>
      import('./pages/payroll/payroll-head/payroll-head-list/payroll-head-list').then(m => m.PayrollHeadListComponent),
  },
      // ✅ Payroll Head
      // { path: 'payroll-head', component: PayrollHeadListComponent },
      { path: 'payroll-head/add', component: PayrollHeadFormComponent },
      { path: 'payroll-head/edit/:id', component: PayrollHeadFormComponent },

      // ✅ Grade Payroll Config
      { path: 'grade-payroll-config', component: GradePayrollConfigListComponent },
      { path: 'grade-payroll-config/add', component: GradePayrollConfigFormComponent },

      // ✅ Payroll
      { path: 'payroll/payroll-override', component: EmployeePayrollOverrideComponent },
      { path: 'payroll/process', component: ProcessPayrollComponent },
      { path: 'payroll/results', component: PayrollResultsComponent },
      { path: 'payroll/history', component: PayrollHistoryComponent }
    ]
  }
];
