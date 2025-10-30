export interface IHrmSalaryHistory {
    lastId?: number;
    id: number;
    hrm_staff_id: number;
    hrm_staff_name: string;
    hrm_staff_mail: string;
    hrm_staff_phone: string;
    department_code: string;
    department_name: string;
    position_code: string;
    position_name: string;
    salary_circle_start: string;
    salary_circle_end: string;
    base_salary: string;
    bonus: number;
    deduction: number;
    net_salary: string;
    payment_status: string;
    payment_note: string;
    invoice_code: string;
    payment_date: string;
    note: string;
    createdBy: number;
    createdAt: string;
}