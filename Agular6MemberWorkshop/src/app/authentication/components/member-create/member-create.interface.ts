import { FormGroup } from "@angular/forms";
import { IRoleAccount } from "src/app/shareds/services/account.service";

export interface IMemberCreateComponent{
    positionItems: string[];
    memId: any;
    roleItems: IRoleAccount[];
    form: FormGroup;
    getMemberRolename(role: IRoleAccount): string;
    onSubmit(): void;
    onConVertImage(input: HTMLInputElement): void;
}

