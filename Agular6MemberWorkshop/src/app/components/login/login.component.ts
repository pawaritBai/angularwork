import { Component, OnInit } from '@angular/core';
import { AppURL } from 'src/app/app.url';
import { ILoginComponent } from './login.interface';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from 'src/app/shareds/services/alert.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthURL } from 'src/app/authentication/authentication.url';
import { AccountService } from 'src/app/shareds/services/account.service';
import { AuthenService } from 'src/app/services/authen.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements ILoginComponent {

  constructor(
    private builder: FormBuilder,
    private alert: AlertService,
    private router: Router,
    private account: AccountService,
    private authen: AuthenService,
    private activateRoute: ActivatedRoute
  ) { 
    // เก็บค่า returnUrl หลังจาก login
    this.activateRoute.params.forEach(param => {
      this.returnURL = param.returnURL || `/${AppURL.Authen}`;
      //console.log(this.returnURL)
    })
    this.initailCreateFormData();
    //console.log(this.authen);
  }

  Url = AppURL;
  form: FormGroup;
  returnURL: string;

  onSubmit(): void {
    if(this.form.invalid)
      return this.alert.someting_wrong();
    this.account.onLogin(this.form.value)
    .then(res => {
      this.authen.setAuthenticated(res.accessToken);
      this.alert.notify('เข้าสู่ระบบสำเร็จ', 'info');
      this.router.navigateByUrl(this.returnURL);
    })
    .catch(err => this.alert.notify(err.Message));
   
  }

  //สร้าง form 
  private initailCreateFormData(){
    this.form = this.builder.group({
      email: ['', [Validators.required]],
      password: ['', Validators.required],
      remember: [true,]
    })
  }
}
