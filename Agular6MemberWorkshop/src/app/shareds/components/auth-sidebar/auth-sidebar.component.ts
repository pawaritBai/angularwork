import { Component, OnInit } from '@angular/core';
import { AppURL } from 'src/app/app.url';
import { AuthURL } from 'src/app/authentication/authentication.url';
import { IAuthSidebarComponent } from './auth.sidebar.interface';
import { AccountService, IAccount, IRoleAccount } from '../../services/account.service';
import { AuthenService } from 'src/app/services/authen.service';
import { AlertService } from '../../services/alert.service';
import { Router } from '@angular/router';
declare const App;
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
  Role = IRoleAccount;

  //โหลดข้อมูล user ที่ login จาก token 
  private initailLoadUserLogin(){
    this.Userlogin = this.account.UserLogin;
    if(this.Userlogin.id) return setTimeout(() => { App.initialLoadPage(); }, 100);
   
    this.account.getUserLogin(this.authen.getAuthenticated())
    .then(userlogin => {
      this.Userlogin = userlogin;
      setTimeout(() => {
        App.initialLoadPage();
      }, 100)
    })
    .catch(err => {
      this.alert.notify(err.Message);
      // this.authen.clearAuthenticaed();
      // this.router.navigate(['/', AppURL.Login]);
    });
    
  }
}
