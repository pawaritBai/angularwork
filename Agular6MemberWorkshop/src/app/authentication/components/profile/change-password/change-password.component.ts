import { Component, Input, OnInit } from '@angular/core';
import { IChangePasswordComponent } from './change-password.tnterface';
import { BsModalRef } from 'ngx-bootstrap';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from 'src/app/shareds/services/alert.service';
import { ValidatorsService } from 'src/app/shareds/services/validators.service';
import { AccountService } from 'src/app/shareds/services/account.service';
import { AuthenService } from 'src/app/services/authen.service';


@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.css']
})
export class ChangePasswordComponent implements IChangePasswordComponent {

  constructor(
    private builder: FormBuilder,
    private alert: AlertService,
    private validators: ValidatorsService,
    private account: AccountService,
    private authen: AuthenService
  ) { 
    this.initialCreateFormData();
  }

  @Input('modalRef') modalRef: BsModalRef;
  form: FormGroup;

  onSubmit(): void {
    if(this.form.invalid)
      this.alert.someting_wrong();
    this.account.onChangePassword(this.authen.getAuthenticated(), this.form.value)
    .then(() => {
      this.alert.notify('เปลี่ยนรหัสผ่านสำเร็จ', 'info');
      this.modalRef.hide();
    })
    .catch(err => this.alert.notify(err.Message));
  }

  private initialCreateFormData() {
    this.form = this.builder.group({
      oldpasswd: ['', Validators.required],
      newpasswd: ['', [Validators.required, this.validators.isPassword]],
      cpasswd: ['', [Validators.required, this.validators.comparePassword('newpasswd')]]
    });
  }
}
