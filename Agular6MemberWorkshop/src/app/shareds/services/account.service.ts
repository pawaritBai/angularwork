import { Injectable } from "@angular/core";
import { IChangePasswprd } from "src/app/authentication/components/profile/change-password/change-password.tnterface";
import { IProfile } from "src/app/authentication/components/profile/profile.interface";
import { ILogin } from "src/app/components/login/login.interface";
import { IRegister } from "src/app/components/register/register.interface";

@Injectable({
    providedIn: 'root'
})
export class AccountService {

    mocksUserItems: IAccount[] = [
        {
            id: 1,
            firstName: 'Baimai',
            lastName: 'zaza',
            email: 'pa@wa.com',
            password: '123456',
            position: 'ผลเอก',
            role: IRoleAccount.Admin,
            image: 'data:image/jpeg;base64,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',
            created: new Date(),
            updated: new Date()
        },{
        
            id: 2,
            firstName: 'Baimai',
            lastName: 'zaza',
            email: 'wa@ri.com',
            password: '123456',
            position: 'นายร้อย',
            role: IRoleAccount.Employee,
            created: new Date(),
            updated: new Date()
        }
    ];


    // ดึงข้อมูลผู้ที่เข้าสู่ระบบจาก token 
    getUserLogin(accessToken: string){
        return new Promise<IAccount>((resolve, reject) => {
            const Userlogin = this.mocksUserItems.find(m => m.id == accessToken);
            if(!Userlogin){
                return reject({Message: 'acessToken ไม่ถูกต้อง'});
            }
            resolve(Userlogin);
        })
    }
    //เข้าสู่ระบบ
    onLogin(model: ILogin){
        return new Promise<{accessToken: string}>((resolve, reject) => {
          const userLogin =  this.mocksUserItems.find(item => item.email == model.email && item.password == model.password)
          if(!userLogin) return reject({Message: 'ข้อมูลไม่ถูกต้อง'});
            resolve({
                accessToken: userLogin.id
            });
        })
    }

    // ลงทะเบียน
    onRegister(model: IRegister) {
        return new Promise((resolve, reject) => {
            model['id'] = Math.random();
            this.mocksUserItems.push(model);
            resolve(model);
        });
    }

    onUpdateProfile(accessToken: string, model: IProfile) {
        return new Promise((resolve, reject) => {
            const userProfile = this.mocksUserItems.find(user => user.id == accessToken);
            if(!userProfile) return reject({Message: 'ไม่มีผู้ใช้อยู่ในระบบ'});
            userProfile.firstName = model.firstName;
            userProfile.lastName = model.lastName;
            userProfile.position = model.position;
            userProfile.image = model.image;
            userProfile.updated = new Date();
            resolve(userProfile);
        });
    }

    onChangePassword(accessToken: string, model: IChangePasswprd) {
        return new Promise((resolve, reject) => {
            const userAccount = this.mocksUserItems.find(user => user.id == accessToken);
            if(!userAccount) return reject({Message: 'ไม่มีข้อมูลผู้ใช้'});
            if(userAccount.password !== model.oldpasswd) reject({Message: 'รหัสผ่านเก่าไม่ถูกต้อง'})
            userAccount.password = model.newpasswd;
            userAccount.updated = new Date();
            resolve(userAccount)
        });
    }
}

export interface IAccount {
    firstName: string;
    lastName: string;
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