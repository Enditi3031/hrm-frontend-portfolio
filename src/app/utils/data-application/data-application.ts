export class DataApplication {
    public static UserApplication(): any {
        return JSON.parse(localStorage.getItem('localStorageUSER') || '');
    }
}

export enum KeyUser {
    name = 'name'
}