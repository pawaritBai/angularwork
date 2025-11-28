import { Injectable } from "@angular/core";
import { AccountService, IAccount, IRoleAccount } from "src/app/shareds/services/account.service";
import { IMember, IMemberSearch } from "../components/members/members.interface";

@Injectable()
export class MemberService {
    constructor(
        private account: AccountService
    ){
        if(this.account.mocksUserItems.length <= 2)
            this.generateMembers();
    }

    getMembers(options?: IMemberSearch) {
        return new Promise<IMember>((resolve, reject) => {

            let items = this.account.mocksUserItems.sort((a1, a2) => {
                return Date.parse(a2.updated.toString()) - Date.parse(a1.updated.toString());
            });

            const startItem = (options.startPage - 1) * options.limitPage;
            const endItem = options.startPage * options.limitPage;

            if(options && options.search && options.searchType) 
                items = this.account.mocksUserItems
                    .filter(item => 
                        item[options.searchType].toString().toLowerCase()
                            .indexOf(options.search.toString().toLowerCase()) >= 0
                        );
            resolve({ items: items.slice(startItem, endItem), totalItems: items.length});
        });
    }

    createMember(model: IAccount){
        return new Promise((resolve, reject) => {
            if(this.account.mocksUserItems.find(item => item.email == model.email))
                return reject({Message: 'บัญชีนี้ถูกใช้ไปแล้ว'});
            model.id = Math.random();
            model.created = new Date();
            model.updated = new Date();
            this.account.mocksUserItems.push(model);
            resolve(model);
        });
    }

    deleteMember(id: any){
        return new Promise((resolve, reject) => {
           const findIndex = this.account.mocksUserItems.findIndex(item => item.id == id);
           if(findIndex < 0) return reject({Message: 'บัญชีนี้ถูกลบไปแล้ว'});
            resolve(this.account.mocksUserItems.splice(findIndex, 1));
        })
    }


    private generateMembers() {
        const position = ['ผลเอก', 'นายร้อย', 'พันเอก', 'พันโท'];
        const role = [IRoleAccount.Member, IRoleAccount.Employee, IRoleAccount.Admin];
        //this.account.mocksUserItems.splice(2);
        for(let i = 3; i <= 100; i++){
            this.account.mocksUserItems.push({
                id: i.toString(),
                firstName: `Firstname ${i}`,
                lastName: `Lastname ${i}`,
                password: `123456`,
                email: `email-${i}`,
                position: position[Math.round(Math.random() * 3)],
                role: role[Math.round(Math.random() * 2)],
                created: new Date(),
                updated: new Date()
            });
        }
    }
}

