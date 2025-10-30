import { TypeAttribute } from "~/utils";

export interface IDataAlertConfirm {
    message: string;
    sub_message: string;

    reject?: string;
    label_reject?: 'reason_',

    date?: string;
    label_date?: ''

    attribute_type?: TypeAttribute;
    attribute_label?: '';
    attribute?:any;

    btn_warn: '',
    btn_green: ''
}

export interface IResultAlertConfirm{
    btn:'btn_warn' | 'btn_green',
    reject:string;
    date:string;
    attribute_id:number;
}