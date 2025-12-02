import { Routes, RouterModule } from '@angular/router';
import { AuthURL } from './authentication.url';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { SettingComponent } from './components/setting/setting.component';
import { ProfileComponent } from './components/profile/profile.component';
import { BootstrapElementsComponent } from './components/bootstrap-elements/bootstrap-elements.component';
import { CardsComponent } from './components/cards/cards.component';
import { WidgetsComponent } from './components/widgets/widgets.component';
import { MembersComponent } from './components/members/members.component';
import { MemberCreateComponent } from './components/member-create/member-create.component';
import { UserRoleGuard } from '../guards/user-role.guard';
import { IRoleAccount } from '../shareds/services/account.service';
import { TaskCreateComponent } from './components/task-create/task-create.component';


const RouteLists: Routes = [
    {path: '', redirectTo: AuthURL.Profile, pathMatch: 'full'},
    {path: AuthURL.Dashboard, component: DashboardComponent,
        canActivate: [UserRoleGuard],
        data: {roles: [IRoleAccount.Admin, IRoleAccount.Employee]}
    },
    {path: AuthURL.Setting, component: SettingComponent},
    {path: AuthURL.Profile, component: ProfileComponent},
    {path: AuthURL.Element, component: BootstrapElementsComponent},
    {path: AuthURL.Cards, component: CardsComponent},
    {path: AuthURL.Widgets, component: WidgetsComponent},
    {
        path: AuthURL.Members, 
        canActivate: [UserRoleGuard],
        data: { roles: [IRoleAccount.Admin, IRoleAccount.Employee],},
        children: [
            {path: '', component: MembersComponent},
            {path: ':onAssign', component: MembersComponent}
        ]
    },
    {path: AuthURL.MemberCreate, 
        canActivate: [UserRoleGuard],
        data: { roles: [IRoleAccount.Admin,]},
        children: [
        {path: '', component: MemberCreateComponent},
        {path: ':id', component: MemberCreateComponent}
    ]},
    {
        path: AuthURL.TaskCreate,
        component: TaskCreateComponent
    }
];

export const AuthenticationRouting = RouterModule.forChild(RouteLists);