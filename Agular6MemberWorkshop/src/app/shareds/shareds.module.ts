import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BsDropdownModule, PaginationModule  } from 'ngx-bootstrap';
import { AuthNavbarComponent } from './components/auth-navbar/auth-navbar.component';
import { AuthSidebarComponent } from './components/auth-sidebar/auth-sidebar.component';
import { AuthContentComponent } from './components/auth-content/auth-content.component';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AlertService } from './services/alert.service';
import { AccountService } from './services/account.service';
import { ModalModule } from 'ngx-bootstrap';
import { ValidatorsService } from './services/validators.service';
import { SharedsService } from './services/shareds.service';

@NgModule({
  imports: [
    CommonModule,
    BsDropdownModule.forRoot(),
    RouterModule,
    ReactiveFormsModule,
    FormsModule,
    ModalModule.forRoot(),
    PaginationModule.forRoot()
  ],
  declarations: [AuthNavbarComponent, AuthSidebarComponent, AuthContentComponent],
  exports: [
    AuthNavbarComponent,
    BsDropdownModule,
    AuthSidebarComponent,
    AuthContentComponent,
    ReactiveFormsModule,
    FormsModule,
    ModalModule, 
    PaginationModule
  ], 
  providers: [
    AlertService,
    //AccountService,
    SharedsService,
    ValidatorsService
  ]
})
export class SharedsModule { }
