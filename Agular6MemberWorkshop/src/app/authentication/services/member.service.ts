import { Injectable } from "@angular/core";
import { AccountService, IAccount, IRoleAccount } from "src/app/shareds/services/account.service";
import { IMember, IMemberSearch } from "../components/members/members.interface";
import { HttpService } from "src/app/services/http.service";
import { AuthenService } from "src/app/services/authen.service";
declare let $;
@Injectable()
export class MemberService {
    constructor(
        private account: AccountService,
        private http: HttpService,
        private authen: AuthenService
    ){
        
    }

    getMembers(options?: IMemberSearch) {
        return this.http.requestGet(`api/member?${$.param(options)}`, this.authen.getAuthenticated()).toPromise() as Promise<IMember>
    }

    createMember(model: IAccount){
        return this.http.requestPost(`api/member`, model, this.authen.getAuthenticated())
                .toPromise() as Promise<IAccount>
    }

    deleteMember(id: any){
        return (this.http.requestDelete(`api/member/${id}`, this.authen.getAuthenticated())
            .toPromise() as Promise<number>)
            
    }

    getMemberById(id: any) {
        return this.http.requestGet(`api/member/${id}`, this.authen.getAuthenticated())
        .toPromise() as Promise<IAccount>
    }

    updateMember(id: any, model: IAccount) {
        return this.http.requestPut(`api/member/${id}`, model, this.authen.getAuthenticated())
        .toPromise() as Promise<IAccount>
    }

}

