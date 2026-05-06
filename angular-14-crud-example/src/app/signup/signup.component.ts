import { FormGroup,FormControl,Validators, AbstractControl } from '@angular/forms';
import { Component, OnInit, HttpClientModule } from '@angular/core';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {

  constructor() { }
signupForm!:FormGroup;
  ngOnInit(): void {
     this.signupForm = new FormGroup({
      username: new FormControl('', Validators.required),

      email: new FormControl('', [
        Validators.required,
        this.gmailValidator
      ]),

      password: new FormControl('', [
        Validators.required,
        this.passwordValidator
      ]),

      ageConfirmed: new FormControl(false),
      termsAccepted: new FormControl(false)
    });
  }


  gmailValidator(control: AbstractControl) {
    const value = control.value;
    if (value && !value.endsWith('@gmail.com')) {
      return { gmailInvalid: true };
    }
    return null;
  }

  passwordValidator(control: AbstractControl) {
    const value = control.value;
    if (value && !/\d/.test(value)) {
      return { noNumber: true };
    }
    return null;
  }

 
  isDisabled(): boolean {
    return this.signupForm.invalid ||
           !this.signupForm.value.ageConfirmed ||
           !this.signupForm.value.termsAccepted;
  }
err:any=""
   onSubmit(): void {
    if (!this.isDisabled()) {
      this.http.post('https://api.test.com/signup', this.signupForm.value)
        .subscribe({
          next: (res) => {
            console.log('Signup success', res);
            this.signupForm.reset();
          },
          error: (err) => {
            console.error('Error:', err);
          }
        });
    }
  }

}
