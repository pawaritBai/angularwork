import { Injectable } from "@angular/core";
declare const $: any;
declare const swal;
@Injectable()
export class AlertService {
    notify(message: string, type: string = 'warning') {
        $.notify({
      		title: "แจ้งเตือน : ",
      		message: message,
      		icon: 'fa fa-check' 
      	},{
      		type: type
      	});
    }

    someting_wrong(message:string = 'ข้อมูลบ้างอย่างไม่ถูกต้องลองอีกครั้ง'){
        this.notify(message);
    }

    confirm(message: string): Promise<any>{
        return swal(message, {
                        buttons: ["ยกเลิก", "ยืนยัน"],
                        dangerMode: true,
                });
    }
}