import { IUserApplication } from "~/services/api/admin";

export class CookieUtils {

    static getCookieToken(): IUserApplication {
        return JSON.parse(((document.cookie.split('info=')[1] || '').split(';')[0]) || '{}');
    }

    static setCookieToken(value: IUserApplication | {}, timeExpired: string): void {
        document.cookie = 'info' + '=' + JSON.stringify(value) + '; path=/' + '; expires=' + timeExpired + ";";
    }

    static getCookie(name: string): string {
        return (document.cookie.split(name + '=')[1] || '').split(';')[0];
    }

    static clear(): void {
        //CookieUtils.setCookieToken({}, new Date(1999, 0, 0).toUTCString());
    }
}
