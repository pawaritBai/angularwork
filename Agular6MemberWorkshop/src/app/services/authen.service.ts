import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class AuthenService{
    private accessKey = 'accessToken';

    //กำหนดค่า access token ไว้ใน browser
    setAuthenticated(accessToken: string): void {
        localStorage.setItem(this.accessKey, accessToken);
    }

    //เอาค่า access token ใน browser ออกมา
    getAuthenticated(): string {
        return localStorage.getItem(this.accessKey);
    }

    // ล้างค่า acess token ในความจำ browser ออก
    clearAuthenticaed(): void{
        localStorage.removeItem(this.accessKey);
    }

}