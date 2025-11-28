import { Injectable } from "@angular/core";
import { AbstractControl } from "@angular/forms";

@Injectable()
export class ValidatorsService {


    comparePassword(passwd: string){
        return function (confirm_password: AbstractControl){
          if(!confirm_password.parent) return;
          const password = confirm_password.parent.get(passwd);
          const passwd_subscribe = password.valueChanges.subscribe(() => {
            confirm_password.updateValueAndValidity();
            passwd_subscribe.unsubscribe();
          });
          if(confirm_password.value === password.value)
            return;
    
          return {compare: true};
        }
      }

      isPassword(password: AbstractControl) {
        if(password.value == '') return;
        if(/^[A-z0-9]{6,15}$/.test(password.value)) return;
        return {password: true};
      }
}