import { Component } from '@angular/core';
import { Employee } from '../../services/employee';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ageValidator } from '../../validators/age.validator';

@Component({
  selector: 'app-employee-addform',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './employee-addform.html',
  styleUrl: './employee-addform.css',
}) 
export class EmployeeAddform { 



  constructor(
    private employeeService: Employee,private router: Router,private route: ActivatedRoute) { }

  employeeForm = new FormGroup({

    name: new FormControl('', [Validators.required,Validators.maxLength(25),Validators.minLength(3), Validators.pattern('^[a-zA-Z ]+$')]),

    email: new FormControl('', [Validators.required,Validators.email]),

    phone: new FormControl('', [Validators.required,Validators.pattern('^[0-9]{10}$')]),

    dob: new FormControl('', [Validators.required,ageValidator]),
    gender: new FormControl('', [Validators.required])

  })

allowOnlyNumbers(event: KeyboardEvent) {
  if (!/[0-9]/.test(event.key)) {
    event.preventDefault();
  }
}




  onSubmit() {

    const date =
      new Date(this.employeeForm.value.dob!)

    const day =
      String(date.getDate()).padStart(2, '0')

    const month =
      String(date.getMonth() + 1) 
        .padStart(2, '0')

    const year = date.getFullYear()

    
    const payload = {

      Name: this.employeeForm.value.name,

    
      DOB:`${day}/${month}/${year}`,

      Phone: this.employeeForm.value.phone,

      Email: this.employeeForm.value.email,
      Gender: this.employeeForm.value.gender

    }

    console.log(payload)


      this.employeeService
        .createEmployee(payload)
        .subscribe({

          next: (res) => {

            alert("Employee Added Successfully")

            this.router.navigate(['/'])

          },

          error: (err) => {

            console.log(err)

          }

        })

    }

  }








