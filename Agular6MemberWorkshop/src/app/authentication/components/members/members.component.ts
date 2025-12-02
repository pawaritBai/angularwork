import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MemberService } from '../../services/member.service';
import { IMember, IMembersComponent, IMemberSearch, IMemberSearchKey } from './members.interface';
import { AccountService, IAccount, IRoleAccount } from 'src/app/shareds/services/account.service';
import { AlertService } from 'src/app/shareds/services/alert.service';
import { BsLocaleService, PageChangedEvent } from 'ngx-bootstrap';
import { ActivatedRoute, Router } from '@angular/router';
import { AppURL } from 'src/app/app.url';
import { AuthURL } from '../../authentication.url';
import { AuthenService } from 'src/app/services/authen.service';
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
    private detect: ChangeDetectorRef,
    private router: Router,
    private localeService: BsLocaleService,
    private authen: AuthenService,
    private account: AccountService,
    private activatedRouter: ActivatedRoute
  ) { 
    this.activatedRouter.params.forEach(param => {
      this.action = param.onAssign
    });
    this.localeService.use('th');
    this.initialLoadMembers({
      startPage: this.startPage,
      limitPage: this.limitPage
    });
    this.searchType = this.searchTypeItems[0];
    this.initialLoadUserlogin();
  }

  action: string;
  items: IMember;
  searchText: string = '';
  searchType: IMemberSearchKey;
  Userlogin: IAccount;
  Role = IRoleAccount;
  searchTypeItems: IMemberSearchKey[] = [
    {key: 'email', value: 'ค้นหาจากอีเมล'},
    {key: 'firstname', value: 'ค้นหาจากชื่อ'},
    {key: 'lastname', value: 'ค้นหาจากนามสกุล'},
    {key: 'position', value: 'ค้นหาจากตำแหน่ง'},
    {key: 'role', value: 'ค้าหาจากสิทธิ์ผู้ใช้'},
    {key: 'updated', value: 'ค้าหาจากวันที่'}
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
    //console.log(this.getSearchText)
    this.startPage = 1;
    this.initialLoadMembers({
      searchText: this.getSearchText,
      searchType: this.searchType.key,
      startPage: this.startPage,
      limitPage: this.limitPage
    });

    this.detect.detectChanges();
    //console.log(this.getSearchText);
  }

  onPageChanged(event: PageChangedEvent) {
    this.initialLoadMembers({
      searchText: this.getSearchText,
      searchType: this.searchType.key,
      startPage: event.page,
      limitPage: event.itemsPerPage
    });
  }

  onUpdateMember(item: IAccount): void {
    //this.alert.notify(item.id);
    this.router.navigate(['', AppURL.Authen, 
                            AuthURL.MemberCreate, 
                            item.id 
                          ]);
  }


  onDeleteMember(item: IAccount): void {
    const messageAlert = 'คุณต้องการที่จะลบข้อมูลผู้ใช้นี้หรือไม่?';
    this.alert.confirm(messageAlert).
    then(status => {
      if(!status) return;
      this.member.deleteMember(item.id)
      .then(() => {
      this.initialLoadMembers({
        searchText: this.getSearchText,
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
    let responseSearchText = null;
    switch(this.searchType.key){
      case 'role': 
            responseSearchText = IRoleAccount[this.searchText] || '';
            break;
      case 'updated':
            try {
              const searchDate: {from: Date, to: Date} = {from: this.searchText[0], to: this.searchText[1]} as any;
                if(searchDate.from == undefined || searchDate.to == undefined)
                return this.alert.notify('กรุณาเลือกวันที่')
              searchDate.from.setHours(0);
              searchDate.from.setMinutes(0);
              searchDate.from.setSeconds(0);
              searchDate.to.setHours(23);
              searchDate.to.setMinutes(59);
              searchDate.to.setSeconds(59);
              responseSearchText = searchDate;
            } catch (error) {
              return this.alert.notify('กรุณาเลือกวันที่')
            }
            break;
      default:
            responseSearchText = this.searchText
            break;
    }
    return responseSearchText;
   // return this.searchType.key == 'role' ? IRoleAccount[this.search] || '' : this.search;
  }


  private initialLoadUserlogin() {
    this.Userlogin = this.account.UserLogin;
    this.account.getUserLogin(this.authen.getAuthenticated())
    .then(userLogin => this.Userlogin = userLogin)
    .catch(err => this.alert.notify(err.Message))
  }
}
