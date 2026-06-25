import { AbstractControl, ValidationErrors } from '@angular/forms';

// export function ageValidator(
//   control: AbstractControl
// ): ValidationErrors | null {

//   if (!control.value) {
//     return null;
//   }

//   const dob = new Date(control.value);
//   const today = new Date();

//   if (dob > today) {
//     return { futureDate: true };
//   }

//   let age = today.getFullYear() - dob.getFullYear();

//   const monthDiff =
//     today.getMonth() - dob.getMonth();

//   if (
//     monthDiff < 0 ||
//     (monthDiff === 0 &&
//       today.getDate() < dob.getDate())
//   ) {
//     age--;
//   }

//   if (age < 21) {
//     return { minAge: true };
//   }

//   return null;
// } 




export function ageValidator(
  control: AbstractControl
): ValidationErrors | null {

  if (!control.value) {
    return null;
  }

  const dob = new Date(control.value);
  const today = new Date();

  // ❌ Future date check
  if (dob > today) {
    return { futureDate: true };
  }

  let age = today.getFullYear() - dob.getFullYear();

  const monthDiff = today.getMonth() - dob.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < dob.getDate())
  ) {
    age--;
  }

  // ❌ Minimum age check (21)
  if (age < 21) {
    return { minAge: true };
  }

  // ❌ Maximum age check (60)
  if (age > 60) {
    return { maxAge: true };
  }

  return null;
}