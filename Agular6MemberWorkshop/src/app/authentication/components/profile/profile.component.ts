import { Component, OnInit, TemplateRef } from '@angular/core';
import { IProfileComponent } from './profile.interface';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AccountService } from 'src/app/shareds/services/account.service';
import { AuthenService } from 'src/app/services/authen.service';
import { AlertService } from 'src/app/shareds/services/alert.service';
import { BsModalRef, BsModalService } from 'ngx-bootstrap';
import { SharedsService } from 'src/app/shareds/services/shareds.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements IProfileComponent {

  constructor(
    private builder: FormBuilder,
    private account: AccountService,
    private authen: AuthenService,
    private alert: AlertService,
    private modalService: BsModalService,
    private shareds: SharedsService
  ) { 
    this.initailCreateForData();
    this.initialLoadUpdateFormData();
    this.positionItem = this.shareds.positionItem
  }
  form: FormGroup;
  modalRef: BsModalRef;
  positionItem: any[] = [];

   onSubmit(): void {
    if(this.form.invalid)
      return this.alert.someting_wrong();
    this.account.onUpdateProfile(this.authen.getAuthenticated(), this.form.value)
    .then(() => this.alert.notify('อัพเดตโปรไฟล์สำเร็จ', 'info'))
    .catch(err => this.alert.notify(err.Message));
     console.log(this.form.value);
   }

   private initailCreateForData(){
      this.form = this.builder.group({
        email: [''],
        firstName: ['', Validators.required],
        lastName: ['', Validators.required],
        position: ['', Validators.required],
        image: [null]
      });
      this.form.get('email').disable();
   }

   private initialLoadUpdateFormData() {
    this.account.getUserLogin(this.authen.getAuthenticated())
    .then(user => {
      this.form.controls['email'].setValue(user.email);
      this.form.controls['firstName'].setValue(user.firstName);
      this.form.controls['lastName'].setValue(user.lastName);
      this.form.controls['position'].setValue(user.position);
      this.form.controls['image'].setValue(user.image);
    })
    .catch(err => this.alert.notify(err.Message));
   }

   onConVertImage(input: HTMLInputElement): void {
    const imageControl = this.form.controls['image'];
    this.shareds.onConVertImage(input)
    .then(base64 => imageControl.setValue(base64))
    .catch(err => {
      input.value = null;
      imageControl.setValue(null);
      this.alert.notify(err.Message);
    });
   }

   openModal(template: TemplateRef<any>) {
     this.modalRef = this.modalService.show(template);
   }

}
