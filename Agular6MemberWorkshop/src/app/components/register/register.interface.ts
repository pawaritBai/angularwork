import { FormGroup } from "@angular/forms";

export interface IRegisterComponent {
    form: FormGroup;
    Url: any;
    onSubmit();
}


export interface IRegister {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}