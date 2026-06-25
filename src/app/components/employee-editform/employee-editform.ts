import { Component } from '@angular/core';
import { Employee } from '../../services/employee';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ageValidator } from '../../validators/age.validator';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-editform',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './employee-editform.html',
  styleUrl: './employee-editform.css',
})
export class EmployeeEditform {
  
  employeeId: any;

  constructor(
    private employeeService: Employee,
    private router: Router,
    private route: ActivatedRoute
  ) {}
 
  employeeForm = new FormGroup({

        name: new FormControl('', [Validators.required,Validators.minLength(3),Validators.maxLength(25), Validators.pattern('^[a-zA-Z ]+$')]),
    
        email: new FormControl('', [Validators.required,Validators.email]),
    
        phone: new FormControl('', [Validators.required,Validators.pattern('^[0-9]{10}$')]),
    
        dob: new FormControl('', [Validators.required,ageValidator]),
        gender: new FormControl('', [Validators.required])

  });


allowOnlyNumbers(event: KeyboardEvent) {
  if (!/[0-9]/.test(event.key)) {
    event.preventDefault();
  }
}


  ngOnInit() {

    this.employeeId =
      this.route.snapshot.paramMap.get('id');

    this.employeeService
      .getEmployeeById(this.employeeId)
      .subscribe({

        next: (data: any) => {

          const emp = data;

          const parts =
            emp.DOB.split('/');

          const dob =
            `${parts[2]}-${parts[1]}-${parts[0]}`;

          this.employeeForm.patchValue({

            name: emp.Name,

            email: emp.Email,

            phone: emp.Phone,

            dob: dob,
            gender: emp.Gender


          });

        }

      });

  }

  updateEmployee() {

    const date =
      new Date(this.employeeForm.value.dob!);

    const day =
      String(date.getDate()).padStart(2, '0');

    const month =
      String(date.getMonth() + 1)
      .padStart(2, '0');

    const year =
      date.getFullYear();

    const payload = {

      Name: this.employeeForm.value.name,

      Email: this.employeeForm.value.email,

      Phone: this.employeeForm.value.phone,

      DOB: `${day}/${month}/${year}`,
      Gender: this.employeeForm.value.gender

    };

    this.employeeService
      .updateEmployee(
        this.employeeId,
        payload
      )
      .subscribe({

        next: () => {

          alert(
            'Employee Updated Successfully'
          );

          this.router.navigate(['/']);

        }

      });

  }

}
