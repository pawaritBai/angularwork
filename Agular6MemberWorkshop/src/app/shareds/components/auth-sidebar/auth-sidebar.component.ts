import { Component, OnInit } from '@angular/core';
import { AppURL } from 'src/app/app.url';
import { AuthURL } from 'src/app/authentication/authentication.url';
import { IAuthSidebarComponent } from './auth.sidebar.interface';
import { AccountService, IAccount } from '../../services/account.service';
import { AuthenService } from 'src/app/services/authen.service';
import { AlertService } from '../../services/alert.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth-sidebar',
  templateUrl: './auth-sidebar.component.html',
  styleUrls: ['./auth-sidebar.component.css']
})
export class AuthSidebarComponent implements IAuthSidebarComponent {

  constructor(
    private account: AccountService,
    private authen: AuthenService,
    private alert: AlertService,
    private router: Router
  ) { 
    this.initailLoadUserLogin();
  }

  ngOnInit() {
  }

  AppUrl = AppURL;
  AuthUrl = AuthURL;
  Userlogin: IAccount;

  //โหลดข้อมูล user ที่ login จาก token 
  private initailLoadUserLogin(){
    this.account.getUserLogin(this.authen.getAuthenticated())
    .then(userlogin => this.Userlogin = userlogin)
    .catch(err => {
      this.alert.notify(err.Message);
      this.authen.clearAuthenticaed();
      this.router.navigate(['/', AppURL.Login]);
    });
    
  }
}
