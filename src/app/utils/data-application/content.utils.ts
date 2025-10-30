
export class ContentUtils {
    static colorButtonDoing(data: {
        amount: number,
        amount_doing: number,
        amount_complete: number
    }): string {
        if (!data.amount_doing && !data.amount_complete) return '';
        if ((data.amount_doing + data.amount_complete) < data.amount) return 'warning';
        if (data.amount_doing) return 'info';
        return 'green';
    }
    static keySearch(key:string):string{
        return `%${( key || '').trim()}%`
    }
}
