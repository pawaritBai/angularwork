import { Component, OnInit } from '@angular/core';
import { AppURL } from 'src/app/app.url';
import { IRegisterComponent } from './register.interface';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from 'src/app/shareds/services/alert.service';
import { AccountService } from 'src/app/shareds/services/account.service';
import { Router } from '@angular/router';
import { ValidatorsService } from 'src/app/shareds/services/validators.service';
declare const $;
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements IRegisterComponent {
  constructor(
    private builder: FormBuilder,
    private alert: AlertService,
    private account: AccountService,
    private router: Router,
    private validators: ValidatorsService
  ) {
    this.initailCreateFormData();
   }

  Url = AppURL;

  form: FormGroup;
  onSubmit(): void{
    if(this.form.invalid)
      // return alert('ข้อมูลบ้างอย่างไม่ถูกต้องลองอีกครั้ง');
      return this.alert.someting_wrong();
    this.account.onRegister(this.form.value)
    .then(res => {
      this.alert.notify('สมัครสมาชิกสำเร็จ', 'info');
      console.log(res)
      this.router.navigate(['/', AppURL.Login])
    })
    .catch(err => this.alert.notify(err.Message));
  }

  private initailCreateFormData(){
    this.form = this.builder.group({
      firstname: ['', [Validators.required]],
      lastname: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, this.validators.isPassword]],
      cpassword: ['', [Validators.required, this.validators.comparePassword('password')]]
    });
  }



}
