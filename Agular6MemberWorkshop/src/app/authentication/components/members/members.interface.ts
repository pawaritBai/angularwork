import { PageChangedEvent } from "ngx-bootstrap";
import { IAccount, IRoleAccount } from "src/app/shareds/services/account.service";

export interface IMembersComponent {
    items: IMember;
    searchText: string;
    searchType: IMemberSearchKey;
    searchTypeItems: IMemberSearchKey[];
    onSearchItems(): void;
    startPage:number;
    limitPage: number;
    Userlogin: IAccount;
    Role: typeof IRoleAccount;
    action: string;
    onPageChanged(event: PageChangedEvent);
    getRoleName(role: IRoleAccount): string;
    onDeleteMember(item: IAccount): void;
    onUpdateMember(item: IAccount): void;
}

export interface IMemberSearchKey {
    key: string;
    value: string;
}

export interface IMemberSearch {
    searchText?: string;
    searchType?: string;
    startPage: number;
    limitPage: number;
}

export interface IMember {
    items: IAccount[];
    totalItems: number;
}