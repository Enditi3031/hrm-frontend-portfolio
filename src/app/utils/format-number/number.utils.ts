
import { B, CurrencyCode } from "../constant";
export class NumberUtils {
  static formatPrice(data: {
    price: any,
    maximumFractionDigits?: number,
    code?: string,
  }): string {
    let local = 'ja-JP';
    if (data.code && data.code == CurrencyCode.vnd) {
      local = 'vi-VN';
    }
    if(!data.maximumFractionDigits && data.maximumFractionDigits!=0) data.maximumFractionDigits =4;
    const num = "1" + "0".repeat(data.maximumFractionDigits);
    const price_temp = isNaN(Number(data.price)) ? 0 : Math.round(Number(data.price) * Number(num)) / Number(num);
    return Number(price_temp).toLocaleString(local);
  }

 static round(data:{num: number, maximumFractionDigits?: number, currencyCode?: CurrencyCode}): number {
  if(!data.num) return 0;
  if(data.currencyCode){
    data.maximumFractionDigits = data.currencyCode==CurrencyCode.usd?2:0;
  }else{
       if(!data.maximumFractionDigits && data.maximumFractionDigits!=0) data.maximumFractionDigits =4;
  }
  const factor = Math.pow(10, data.maximumFractionDigits);
  return Math.round(data.num * factor) / factor;
}

  static formatQuantity(
    quantity: number,
    maximumFractionDigits?: number,
  ): string {
    if (!quantity) return '0';
    return quantity.toLocaleString('ja-JP', { maximumFractionDigits: !maximumFractionDigits && maximumFractionDigits != 0 ? 4 : maximumFractionDigits });
  }

  static randomColor(colors: string[], amount_text?: number): string {
    const randomHex = Math.floor(Math.random() * 16777215).toString(16);
    const color = `#${randomHex.padStart(amount_text || 6, '0')}`;
    if (colors.includes(color)) return this.randomColor(colors);
    return color;
  }

  static totalAmountMaterial(data: {
    amount_tp: number;
    ti_le_phoi: number;
    ti_le_tp: number;
  }): number {
    if (!data.ti_le_phoi || !data.ti_le_tp) return 0;
    return Math.ceil((data.amount_tp * data.ti_le_phoi) / (data.ti_le_tp));
  }

  static moneyMaximumFractionDigits(code:CurrencyCode):number{
    return code==CurrencyCode.usd?2:0;
  }

  static convertTypeBoolean(data: boolean): B {
    if (!data) return '0';
    return '1';
  }

  static convertMoneyToWords(
    value: number,
    currency: string = 'VND',
    maximumFractionDigits: number = 2
  ): string {
    if (isNaN(value)) return '';

    // Làm tròn theo số chữ số thập phân mong muốn
    const factor = Math.pow(10, maximumFractionDigits);
    value = Math.round(value * factor) / factor;

    const intPart = Math.floor(value);
    const decimalPart = Math.round((value - intPart) * factor);
    const capitalizeFirst = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

    switch (currency.toUpperCase()) {
    case 'VND':
    case 'JPY':
      return capitalizeFirst(
        this.convertNumberToVietnameseWords(intPart) + (currency === 'VND' ? ' đồng' : ' yên')
      );

    case 'USD':
      let result = this.convertNumberToEnglishWords(intPart) + ' dollars';
      if (maximumFractionDigits > 0 && decimalPart > 0) {
        result += ' and ' + this.convertNumberToEnglishWords(decimalPart) + (maximumFractionDigits === 2 ? ' cents' : '');
      }
      return capitalizeFirst(result);

    default:
      return capitalizeFirst(value.toString());
    }
  }

  private static convertNumberToVietnameseWords(value: number): string {
    const ChuSo = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
    const DonVi = ['', 'nghìn', 'triệu', 'tỷ'];

    let result = '';
    let numStr = value.toString();
    let i = 0;

    while (numStr.length > 0) {
      let group = numStr.slice(-3);
      numStr = numStr.slice(0, -3);

      if (+group > 0) {
        result = this.readGroup(group, ChuSo) + ' ' + DonVi[i] + ' ' + result;
      }
      i++;
    }

    return result.trim().replace(/\s+/g, ' ');
  }

  private static readGroup(group: string, ChuSo: string[]): string {
    while (group.length < 3) group = '0' + group;
    const [hundreds, tens, units] = group.split('').map(Number);

    let result = '';
    if (hundreds > 0) result += ChuSo[hundreds] + ' trăm ';
    if (tens > 0) {
      if (tens === 1) result += 'mười ';
      else result += ChuSo[tens] + ' mươi ';
    } else if (units > 0 && hundreds > 0) {
      result += 'lẻ ';
    }

    if (units > 0) {
      if (tens > 1 && units === 1) result += 'mốt';
      else if (units === 5 && tens > 0) result += 'lăm';
      else result += ChuSo[units];
    }

    return result.trim();
  }

  private static convertNumberToEnglishWords(value: number): string {
    if (value === 0) return 'zero';

    const belowTwenty = [
      '', 'one', 'two', 'three', 'four', 'five', 'six',
      'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
      'thirteen', 'fourteen', 'fifteen', 'sixteen',
      'seventeen', 'eighteen', 'nineteen'
    ];

    const tens = [
      '', '', 'twenty', 'thirty', 'forty', 'fifty',
      'sixty', 'seventy', 'eighty', 'ninety'
    ];

    const thousands = ['', 'thousand', 'million', 'billion'];

    let result = '';
    let i = 0;

    while (value > 0) {
      const chunk = value % 1000;
      if (chunk !== 0) {
        const chunkWords = this.convertChunk(chunk, belowTwenty, tens);
        result = chunkWords + (thousands[i] ? ' ' + thousands[i] : '') + ' ' + result;
      }
      value = Math.floor(value / 1000);
      i++;
    }

    return result.trim();
  }

  private static convertChunk(num: number, belowTwenty: string[], tens: string[]): string {
    let str = '';

    if (num >= 100) {
      str += belowTwenty[Math.floor(num / 100)] + ' hundred ';
      num %= 100;
    }

    if (num >= 20) {
      str += tens[Math.floor(num / 10)] + ' ';
      num %= 10;
    }

    if (num > 0) {
      str += belowTwenty[num] + ' ';
    }

    return str.trim();
  }

}

