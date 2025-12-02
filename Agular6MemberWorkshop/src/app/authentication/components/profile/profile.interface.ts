import { TemplateRef } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { BsModalRef } from "ngx-bootstrap";

export interface IProfileComponent {
    positionItem: any[];
    form: FormGroup;
    onSubmit(): void;
    onConVertImage(inputFile: HTMLInputElement): void;
    openModal(template: TemplateRef<any>);
    modalRef: BsModalRef;
}

export interface IProfile {
    email: string;
    firstname: string;
    lastname: string;
    position: string;
    image: string;
}