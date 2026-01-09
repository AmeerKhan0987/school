import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CustomValidators {
  // Phone number validator for 10-digit numbers
  static phoneNumber(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) return null;
      
      const phoneRegex = /^[0-9]{10}$/;
      return phoneRegex.test(value) ? null : { phoneNumber: true };
    };
  }

  // Date validator (must be in the past)
  static pastDate(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) return null;
      
      const date = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      return date < today ? null : { pastDate: true };
    };
  }

  // Date validator (must be in the future)
  static futureDate(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) return null;
      
      const date = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      return date > today ? null : { futureDate: true };
    };
  }

  // Password strength validator
  static passwordStrength(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) return null;

      const hasUpperCase = /[A-Z]/.test(value);
      const hasLowerCase = /[a-z]/.test(value);
      const hasNumbers = /\d/.test(value);
      const hasSpecialChars = /[!@#$%^&*(),.?":{}|<>]/.test(value);

      const valid = hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChars;
      
      return valid ? null : { passwordStrength: true };
    };
  }

  // Match two fields validator
  static match(controlName: string, matchingControlName: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const controlValue = control.get(controlName)?.value;
      const matchingControlValue = control.get(matchingControlName)?.value;

      if (controlValue !== matchingControlValue) {
        control.get(matchingControlName)?.setErrors({ match: true });
        return { match: true };
      } else {
        control.get(matchingControlName)?.setErrors(null);
        return null;
      }
    };
  }

  // File size validator (in bytes)
  static maxFileSize(maxSize: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const files = control.value;
      if (!files || files.length === 0) return null;

      for (let i = 0; i < files.length; i++) {
        if (files[i].size > maxSize) {
          return { maxFileSize: { maxSize: maxSize, actualSize: files[i].size } };
        }
      }
      return null;
    };
  }

  // File type validator
  static fileType(allowedTypes: string[]): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const files = control.value;
      if (!files || files.length === 0) return null;

      for (let i = 0; i < files.length; i++) {
        const fileType = files[i].type;
        if (!allowedTypes.some(type => fileType.includes(type))) {
          return { fileType: { allowedTypes: allowedTypes, actualType: fileType } };
        }
      }
      return null;
    };
  }
}