import { PageChangedEvent } from "ngx-bootstrap";
import { IAccount, IRoleAccount } from "src/app/shareds/services/account.service";

export interface IMembersComponent {
    items: IMember;
    search: string;
    searchType: IMemberSearchKey;
    searchTypeItems: IMemberSearchKey[];
    onSearchItems(): void;
    startPage:number;
    limitPage: number;
    onPageChanged(event: PageChangedEvent);
    getRoleName(role: IRoleAccount): string;
    onDeleteMember(item: IAccount): void;
}

export interface IMemberSearchKey {
    key: string;
    value: string;
}

export interface IMemberSearch {
    search?: string;
    searchType?: string;
    startPage: number;
    limitPage: number;
}

export interface IMember {
    items: IAccount[];
    totalItems: number;
}