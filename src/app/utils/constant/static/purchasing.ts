


export enum StatusRequestInvoice {
    create = "0",
    waiting = "1",
    approved = "2",
    reject = "3",
    done = "5"
}

export const ColorStatusRequestInvoice = [
    "alert-light border bg-light",
    "alert-primary",
    "alert-info",
    "alert-danger",
    "alert-warning",
    "alert-success",
    "success-order",
    "alert-secondary",
];

export enum StatusRequestWarehouse {
    waiting_warehouse = "0", //chờ nhập kho
    waitingQC = "1", //chờ QC
    done = "2", //đã nhập kho
}

