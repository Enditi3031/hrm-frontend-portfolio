
import * as moment from "moment";

export class DateUtils {

    static formatDate(data: { date: string, formatIn?: string, formatOut?: string, invalidDateReturn?: string }): string {
        if (!this.isValidDate(data)) return data.invalidDateReturn || '';
        return moment(data.date, data.formatIn || 'YYYYMMDD').format(data.formatOut || 'DD/MM/YYYY');
    }

    static isAfterDate(data: { date: string, formatIn?: string }, dataCompare: { date: string, formatIn?: string }): boolean {
        if (!this.isValidDate(data)) return true;
        if (!this.isValidDate(dataCompare)) return true;
        return moment(data.date, data.formatIn || 'YYYYMMDD').startOf('day').isAfter(moment(dataCompare.date, dataCompare.formatIn || 'YYYYMMDD').startOf('day'));
    }

    static isAfterToDay(data: { date: string, formatIn?: string }): boolean {
        if (!this.isValidDate(data)) return true;
        return moment(data.date, data.formatIn || 'YYYYMMDD').startOf('day').isAfter(moment().startOf('day'));
    }

    static isBeforeDate(data: { date: string, formatIn?: string }, dataCompare: { date: string, formatIn?: string }): boolean {
        if (!this.isValidDate(data)) return true;
        if (!this.isValidDate(dataCompare)) return true;
        return moment(data.date, data.formatIn || 'YYYYMMDD').startOf('day').isBefore(moment(dataCompare.date, dataCompare.formatIn || 'YYYYMMDD').startOf('day'));
    }

    static isBeforeToDay(data: { date: string, formatIn?: string }): boolean {
        if (!this.isValidDate(data)) return true;
        return moment(data.date, data.formatIn || 'YYYYMMDD').startOf('day').isBefore(moment().startOf('day'));
    }

    static isValidDate(data: { date: string, formatIn?: string }): boolean {
        if (!data.date) return false;
        return moment(data.date, data.formatIn || 'YYYYMMDD').isValid();
    }

    static getCurrentTimeFormat(format?: string): string {
        return moment().format(format || 'DD/MM/YYYY');
    }

    static getCurrentTime(format?: string): Date {
        return moment().toDate();
    }

    static noOfDate(data: {
        start: string,
        end: string,
        add?: number //NỀu tính luôn nagyf abwts đầu thì truyền 1
    }): number {
        return moment(data.end, 'YYYYMMDD').diff(moment(data.start, 'YYYYMMDD'), 'days') + (data.add || 0);
    }

    static calculatorDateReceiveMoney(
        data: {
            dateInvoice: string, //Ngày hóa đơn
            startDate: string, //Ngày BD chu kỳ
            datePayment: string, //Ngày thanh tonas
            cycle: number, //Chu kỳ trong tháng
            numberDatePayment: number //Số ngày công nợ
        }
    ): string {

        console.log('daata',data);
        
// cycle: 2
// dateInvoice: "20250513"
// datePayment: "16"
// numberDatePayment: 31
// startDate: "15"

        if (!data.dateInvoice || (data.cycle == 0 && !data.numberDatePayment)) return '';
        if (data.cycle == 0) return moment(data.dateInvoice, "YYYYMMDD").add(data.numberDatePayment, 'days').format('YYYYMMDD');
        if (!data.startDate || !data.datePayment) return "";
        const dateInvoiceMoment = moment(data.dateInvoice, "YYYYMMDD");
        if (data.cycle > 0) {
            const monthYearCurrent = dateInvoiceMoment.format("YYYYMM"); // Tháng hiện tại
            const dayInvoice = dateInvoiceMoment.format("DD"); //Ngày hóa đơn theo format DD
            let dayStartCycle = data.startDate;
            let monthStartCycle = monthYearCurrent;
            // lấy ngày bắt đầu chu kỳ
            if (+dayInvoice < +data.startDate) {
                const monthYearPrev = dateInvoiceMoment.subtract(1, "months").format("YYYYMM"); // Tháng trước đó

                const maxDay = moment(monthYearPrev, 'YYYYMM').endOf('month').date();
                // Nếu ngày bắt đầu lớn hơn ngày lớn nhất trong tháng trước thì lấy ngày 01 của tháng hiện tại ngược lại lấy ngày start cộng với tháng trước đó
                if (+maxDay < +data.startDate) {
                    dayStartCycle = "01";
                } else {
                    monthStartCycle = monthYearPrev;
                }
            }
            // Lấy ngày kết thúc chu kỳ
            let endDateCycle = moment(monthStartCycle + dayStartCycle, "YYYYMMDD").add(data.cycle, "months").format("YYYYMMDD");
            if (endDateCycle === "Invalid date") {
                endDateCycle = moment(monthStartCycle + "01", "YYYYMMDD").add(1, "months").format("YYYYMMDD");
            }
            let monthEnd = endDateCycle.slice(0, 6);

            
            const maxDayEnd = moment(monthEnd, 'YYYYMM').endOf('month').date();
            let DATE_PAYMENT =
                +maxDayEnd < +data.datePayment
                    ? moment(monthEnd + "01", "YYYYMMDD").add(1, "months").format("YYYYMMDD")
                    : moment(monthEnd + data.datePayment, "YYYYMMDD").format("YYYYMMDD");
            // Kiểm tra nếu ngày kết thúc chu kỳ lớn hơn ngày thanh toán => Date = ngày thanh toán  + 1 tháng
            if (+endDateCycle > +DATE_PAYMENT) {
                return moment(DATE_PAYMENT, "YYYYMMDD").add(1, "months").format("YYYYMMDD");
            }
            return DATE_PAYMENT;
        }
        return '';
    }
}

/* Công thức tính ngày nhận tiền dự tính
---------------------------------------------
Với: 
    1. Date: Ngày nhận tiền dự tính
    2. cycle: số chu kỳ (Lấy từ cấu hình, đơn vị tháng)
    3. Number date: Số ngày công nợ (Lấy từ cấu hình)
    4. start date: Ngày bắt đầu chu kỳ (Lấy từ cấu hình)
    5. end date: Ngày kết thúc chu kỳ hoặc ngày thanh toán (Lấy từ cấu hình)
    6. date invoice: Ngày hóa đơn/hải quan (Lấy từ kế hoạch xuất hàng)
    7. time cycle: Khoảng thời gian chu kỳ (
    7.1: Ngày bắt đầu chu kỳ trở về sau gần nhất dựa vào ngày hóa đơn 
    7.2: Ngày kết thúc chu kỳ = Ngày bắt đầu + số chu kỳ theo tháng
    )
---------------------------------------------
TH 1: Nếu chu kỳ của khách hàng trong tháng
- Date = date invoice + Number date
- Ví dụ: 
    + cycle = 0
    + date invoice = 01/10/2024 
    + Number date = 7
    => Date = 01/10/2024  + 7 date = 08/10/2024
    _________________________________________

TH 2: Nếu chu kỳ từ 1 tháng trở lên
    * Nếu ngày kết thúc chu kỳ lớn hơn ngày thanh toán
    => Date = ngày thanh toán + (tháng kết thúc chu kỳ + 1 tháng)
    Ví dụ: ngày kết thúc chu kỳ: 18/10/2024 và ngày thanh toán là ngày 17 => Date = 17 + (10/2024 + 1 tháng) => Date = 17/11/2024

    * Nếu ngày kết thúc chu kỳ nhỏ hơn ngày thanh toán
    => Date = ngày thanh toán + tháng kết thúc chu kỳ 
    Ví dụ: ngày kết thúc chu kỳ: 16/10/2024 và ngày thanh toán là ngày 17 => Date = 17 + 10/2024 => Date = 17/10/2024

    * Nếu ngày kết thúc chu kỳ bằng ngày thanh toán
    => Date = ngày kết thúc chu kỳ 
    Ví dụ: ngày kết thúc chu kỳ: 17/10/2024 và ngày thanh toán là ngày 17 => Date = 17/10/2024

------------------------------------------------------------------------
*** LƯU Ý: NẾU NGÀY THANH TOÁN VƯỢT QUÁ NGÀY TỐI ĐA CỦA THÁNG KẾT THÚC CHU KỲ THÌ SẼ TÍNH VÀO NGÀY 1 THÁNG SAU
    > Ví dụ: theo công thức tính ra được ngày 31/10 là ngày thanh toán nhưng trong khi đó tháng 10 chỉ có 30 ngày => ngày thanh toán = 01/11
------------------------------------------------------------------------
*/