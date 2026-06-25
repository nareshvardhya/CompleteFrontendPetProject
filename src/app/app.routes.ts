import { Routes } from '@angular/router';
// import { EmployeeForm } from './components/employee-Addform/employee-form';
import { EmployeeList } from './components/employee-list/employee-list';
import { EmployeeAddform } from './components/employee-addform/employee-addform';
import { EmployeeEditform } from './components/employee-editform/employee-editform';

export const routes: Routes = [
    {path:"", component:EmployeeList},
    {path:"add", component:EmployeeAddform},
    {path:"edit/:id", component:EmployeeEditform}
];
