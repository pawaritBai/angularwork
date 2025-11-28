import { Injectable } from "@angular/core";

@Injectable()
export class SharedsService {


    positionItem: any[] = ['ผลเอก', 'นายร้อย', 'พันเอก', 'พันโท'];

    onConVertImage(input: HTMLInputElement)  {
        return new Promise((resolve, reject) => {
            const imageTypes = ['image/jpeg', 'image/png'];
            const imgeSize = 300;
            if(input.files.length == 0) return resolve(null);
        
            if(imageTypes.indexOf(input.files[0].type) < 0) {
            return reject({Message: 'กรุณาอัพโหลดรูปภาพเท่านั้น'});
            }

            if(input.files[0].size / 1024 > imgeSize){
                return reject({Message: `กรุณาอัพโหลดภาพไม่เกิน ${imgeSize} KB`})
            }
        
            const reader = new FileReader();
            reader.readAsDataURL(input.files[0]);
            reader.addEventListener('load', () => {
                resolve(reader.result);
            })
        });
    }
}