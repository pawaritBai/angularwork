import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MemberService } from '../../services/member.service';
import { IMember, IMembersComponent, IMemberSearch, IMemberSearchKey } from './members.interface';
import { IAccount, IRoleAccount } from 'src/app/shareds/services/account.service';
import { AlertService } from 'src/app/shareds/services/alert.service';
import { PageChangedEvent } from 'ngx-bootstrap';
@Component({
  selector: 'app-members',
  templateUrl: './members.component.html',
  styleUrls: ['./members.component.css'],
  providers: [MemberService]
})
export class MembersComponent implements IMembersComponent {

  constructor(
    private member: MemberService,
    private alert: AlertService,
    private detect: ChangeDetectorRef
  ) { 
    this.initialLoadMembers({
      startPage: this.startPage,
      limitPage: this.limitPage
    });
    this.searchType = this.searchTypeItems[0];
  }

  items: IMember;
  search: string = '';
  searchType: IMemberSearchKey;
  searchTypeItems: IMemberSearchKey[] = [
    {key: 'email', value: 'ค้นหาจากอีเมล'},
    {key: 'firstName', value: 'ค้นหาจากชื่อ'},
    {key: 'lastName', value: 'ค้นหาจากนามสกุล'},
    {key: 'position', value: 'ค้นหาจากตำแหน่ง'},
    {key: 'role', value: 'ค้าหาจากสิทธิ์ผู้ใช้'},
  ];

  startPage: number = 1;
  limitPage: number = 5;

  private initialLoadMembers(options? : IMemberSearch){
    this.member.getMembers(options)
    .then(res => {
      this.items = res;
    })
    .catch(err => this.alert.notify(err.Message))
  }

  getRoleName(role: IRoleAccount): string {
    return IRoleAccount[role];
  }

  onSearchItems(): void {
    this.startPage = 1;
    this.initialLoadMembers({
      search: this.getSearchText,
      searchType: this.searchType.key,
      startPage: this.startPage,
      limitPage: this.limitPage
    });

    this.detect.detectChanges();
  }

  onPageChanged(event: PageChangedEvent) {
    this.initialLoadMembers({
      search: this.getSearchText,
      searchType: this.searchType.key,
      startPage: event.page,
      limitPage: event.itemsPerPage
    });
  }

  onDeleteMember(item: IAccount): void {
    const messageAlert = 'คุณต้องการที่จะลบข้อมูลผู้ใช้นี้หรือไม่?';
    this.alert.confirm(messageAlert).
    then(status => {
      if(!status) return;
      this.member.deleteMember(item.id)
      .then(() => {
      this.initialLoadMembers({
        search: this.getSearchText,
        searchType: this.searchType.key,
        startPage: this.startPage,
        limitPage: this.limitPage
      });
        this.alert.notify('ลบข้อมูลสำเร็จ', 'info')
    })
      .catch(err => this.alert.notify(err.Message));
    });
  }

  private get getSearchText(){
    return this.searchType.key == 'role' ? IRoleAccount[this.search] || '' : this.search;
  }
}
