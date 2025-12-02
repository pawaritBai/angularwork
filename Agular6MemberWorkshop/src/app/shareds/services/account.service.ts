import { Injectable } from "@angular/core";
import { IChangePasswprd } from "src/app/authentication/components/profile/change-password/change-password.tnterface";
import { IProfile } from "src/app/authentication/components/profile/profile.interface";
import { ILogin } from "src/app/components/login/login.interface";
import { IRegister } from "src/app/components/register/register.interface";
import { HttpService } from "src/app/services/http.service";

@Injectable({
    providedIn: 'root'
})
export class AccountService {

    constructor(
        private http: HttpService
    ){ }

    // store user user login ไว้
    public UserLogin: IAccount = {} as any;
    public setUserLogin(userLogin: IAccount) {
        this.UserLogin.id = userLogin.id;
        this.UserLogin.firstname = userLogin.firstname;
        this.UserLogin.lastname = userLogin.lastname;
        this.UserLogin.email = userLogin.email;
        this.UserLogin.role = userLogin.role;
        this.UserLogin.position = userLogin.position;
        this.UserLogin.password = userLogin.password;
        this.UserLogin.image = userLogin.image;
        this.UserLogin.updated = userLogin.updated;
        this.UserLogin.created = userLogin.created;
        return this.UserLogin;
    }


    // ดึงข้อมูลผู้ที่เข้าสู่ระบบจาก token 
    getUserLogin(accessToken: string){
        return (this.http.requestGet('api/member/data', accessToken)
            .toPromise() as Promise<IAccount>)
            .then(userLogin => this.setUserLogin(userLogin));
    }
    //เข้าสู่ระบบ
    onLogin(model: ILogin){
        return this.http.requestPost('api/account/login', model)
            .toPromise() as Promise<{accessToken: string}>
    }

    // ลงทะเบียน
    onRegister(model: IRegister) {
       return this.http.requestPost('api/account/register', model)
               .toPromise() as Promise<IAccount>;
    }

    onUpdateProfile(accessToken: string, model: IProfile) {
        return (this.http.requestPost('api/member/profile', model, accessToken)
                .toPromise() as Promise<IAccount>)
                .then(userLogin => this.setUserLogin(userLogin));
    }

    onChangePassword(accessToken: string, model: IChangePasswprd) {
        return (this.http.requestPost('api/member/change-password', model, accessToken)
                .toPromise() as Promise<IAccount>)
                .then(userLogin => this.setUserLogin(userLogin));
    }
}

export interface IAccount {
    firstname: string;
    lastname: string;
    email: string;
    password: string;

    id?: any,
    position?: string;
    image?: string;
    role?: IRoleAccount
    created?: Date;
    updated?: Date;
}

export enum IRoleAccount {
    Member = 1,
    Admin,
    Employee
}