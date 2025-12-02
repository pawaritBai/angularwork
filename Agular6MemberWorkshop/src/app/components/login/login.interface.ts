import { FormGroup } from "@angular/forms";

export interface ILoginComponent {
    Url: any;
    form: FormGroup;
    onSubmit(): void;
    returnURL: string;
}

export interface ILogin {
    email: string;
    password: string;
    remember: boolean;
}