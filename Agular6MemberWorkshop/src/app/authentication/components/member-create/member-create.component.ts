import { Component, OnInit } from '@angular/core';
import { IMemberCreateComponent } from './member-create.interface';
import { IRoleAccount } from 'src/app/shareds/services/account.service';
import { SharedsService } from 'src/app/shareds/services/shareds.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from 'src/app/shareds/services/alert.service';
import { ValidatorsService } from 'src/app/shareds/services/validators.service';
import { MemberService } from '../../services/member.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AppURL } from 'src/app/app.url';
import { AuthURL } from '../../authentication.url';

@Component({
  selector: 'app-member-create',
  templateUrl: './member-create.component.html',
  styleUrls: ['./member-create.component.css'],
  providers: [MemberService]
})
export class MemberCreateComponent implements IMemberCreateComponent {

  constructor(
    private shareds: SharedsService,
    private builder: FormBuilder,
    private alert: AlertService,
    private validators: ValidatorsService,
    private member: MemberService,
    private router: Router,
    private activatedRouter: ActivatedRoute
  ) {
    this.activatedRouter.params.forEach(param => {
      this.memId = param.id;
    });
    this.positionItems = this.shareds.positionItem;
    this.initialCreateFormData();
    this.initailUpdateFormData();
   }

  memId: any;
  positionItems: string[] = [];
  roleItems: IRoleAccount[] = [IRoleAccount.Member, IRoleAccount.Employee, IRoleAccount.Admin];
  form: FormGroup;

  
  private initialCreateFormData(){
    this.form = this.builder.group({
      email: ['', [Validators.required, Validators.email]],
      firstname: ['', Validators.required],
      lastname: ['', Validators.required],
      password: ['', [Validators.required, this.validators.isPassword]],
      position: ['', Validators.required],
      role: ['', Validators.required],
      image: [null]
    })
  }

  onSubmit(): void {
    if(this.form.invalid)
      return this.alert.someting_wrong();

    if(!this.memId){
      this.member.createMember(this.form.value)
    .then(res => {
      console.log(res)
      this.alert.notify('สร้างบัญชีใหม่สำเร็จ', 'info');
      this.router.navigate(['/', AppURL.Authen, AuthURL.Members])
    })
    .catch(err => this.alert.notify(err.Message));
    }else {
      this.member.updateMember(this.memId, this.form.value)
      .then(() => {
        this.alert.notify('แก้ไขข้อมูลสำเร็จ', 'info');
        this.router.navigate(['/', AppURL.Authen, AuthURL.Members]);
      })
      .catch(err => this.alert.notify(err.Message));
    }
    
    console.log(this.form.invalid);
  }

  getMemberRolename(role: IRoleAccount): string {
    return IRoleAccount[role];
  }


  onConVertImage(input: HTMLInputElement): void {
    const imageControl = this.form.controls['image'];
    this.shareds.onConVertImage(input)
    .then(base64 => {
      imageControl.setValue(base64)
      console.log('Base64 Image Code:', base64);
    })
    .catch(err => {
      input.value = null;
      imageControl.setValue(null);
      this.alert.notify(err.Message);
    });
  }

  private initailUpdateFormData() {
    if(!this.memId) return;
    this.member.getMemberById(this.memId)
    .then(member => {
      const form = this.form;
      form.controls['image'].setValue(member.image);
      form.controls['email'].setValue(member.email);
      form.controls['firstname'].setValue(member.firstname);
      form.controls['lastname'].setValue(member.lastname);
      form.controls['position'].setValue(member.position);
      form.controls['role'].setValue(member.role);
      const passwordControl = form.controls['password'];
      passwordControl.setValidators(this.validators.isPassword);
      passwordControl.updateValueAndValidity();
    })
    .catch(err => { 
      this.alert.notify(err.Message);
      this.router.navigate(['/', AppURL.Authen, AuthURL.Members])
    })
  }
}
