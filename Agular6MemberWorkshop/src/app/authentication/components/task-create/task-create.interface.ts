import { FormGroup } from "@angular/forms";

export interface ITaskCreateComponent {
    onSubmit(): void;
    form: FormGroup;
    onAssign(): void;
}