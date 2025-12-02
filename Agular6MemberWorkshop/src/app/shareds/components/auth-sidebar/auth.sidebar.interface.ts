import { IAccount, IRoleAccount } from "../../services/account.service";

export interface IAuthSidebarComponent {
    AppUrl: any;
    AuthUrl: any;
    Userlogin: IAccount;
    Role: typeof IRoleAccount;
}