import { Component, signal } from '@angular/core';
import { Employee } from '../../services/employee';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { DeletePopup } from '../delete-popup/delete-popup';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule, RouterLink, DeletePopup],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
  // employees: any[] = []
  employees = signal<any[]>([]);

showDeletePopup = false;

employeeIdToDelete!: number;


  constructor(private employeeService: Employee, private router:Router) {
    //  console.log("constructor working")

  }

  ngOnInit() {

    this.getEmployees()

  }

  getEmployees() {

    this.employeeService.getEmployees().subscribe({
      next: (data: any) => {
        
        // this.employees=data
        this.employees.set(data);
        // console.log(data)
        console.log(this.employees())
        // this.router.navigate(['/'])
      },

      error: (err) => {
        console.log(err)

      }

    })

  }


  // deleteEmployee(id: number) {

  //   const isDelete = confirm("Are you sure you want to delete the record?")

  //   if (isDelete) {
  //     this.employeeService.deleteEmployee(id).subscribe({
  //       next: (res) => {
  //         alert("Employee Deleted")
  //         console.log("employee deleted")
  //         this.getEmployees()
  //       },

  //       error: (err) => {

  //         console.log(err)

  //       }

  //     })

  //   }

  // }


deleteEmployee(id: number) {

  this.employeeIdToDelete = id;

  this.showDeletePopup = true;

}

confirmDelete() {

  this.employeeService
    .deleteEmployee(this.employeeIdToDelete)
    .subscribe({

      next: () => {

        alert("Employee Deleted");

        this.showDeletePopup = false;

        this.getEmployees();

      },

      error: (err) => {

        console.log(err);

      }

    });

}
cancelDelete() {

  this.showDeletePopup = false;

}


}
