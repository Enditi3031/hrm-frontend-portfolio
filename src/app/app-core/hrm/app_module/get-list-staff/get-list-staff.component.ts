import { AlertActionService } from '~/component/alert/alert-action/alert-action.service';
import { Hrm_StaffService } from './../../../../services/api/hrm/staff.service';
import { Component, OnDestroy, OnInit, Input, SimpleChanges, OnChanges } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { Subscription } from "rxjs";
import { debounceTime, finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { Table } from "~/utils/models/table.interface";
import { IParamGetListStaff, IStaff } from '~/services/api/hrm/hrm.interface';
@Component({
    selector: "app-get-list-staff",
    templateUrl: "./get-list-staff.component.html",
})
export class GetListStaffComponent implements OnInit, OnDestroy, OnChanges {
    constructor(
        public router: Router,
        public globals: globals,
        private activatedRoute: ActivatedRoute,
        private alertActionService: AlertActionService
    ) { }

    @Input() departmentId: number = 0
    @Input() positionId: number = 0
    @Input() teamId: number = 0
    private subs = new Subscription();
    table: Table<IStaff, IParamGetListStaff> = {
        cols: [
            { title: "stt", field: "index", show: true, sort: false },
            { title: "staffCode", field: 'code', type: "QR", qr_id: 'id', qr_name: 'name', show: true, sort: true, },
            { title: "fullName", field: 'name', show: true, sort: true },
            { title: "phone", field: 'phone', show: true, sort: true },
            { title: "email", field: 'email', show: true, sort: true },
            { title: "department", field: 'departmentName', show: true, sort: true, },
            { title: "position", field: 'positionName', show: true, sort: true },
            { title: "startWorkingDate", field: 'startWorkingDate', type: "date", show: true, sort: true, },
            { title: "createDate", field: 'updateDate', type: 'date', show: true, sort: true },
            { title: "action", field: "action", type: "action", show: false, sort: true, },
        ],
        data: [],
        total: 0,
        lastId: 99999999999999999,
        valueSearch: "",
    };

    loading: boolean = true;
    ngOnInit(): void { }
    ngOnDestroy(): void {
        this.subs.unsubscribe();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (
            (changes['departmentId'] && !changes['departmentId'].firstChange)
            || (changes['positionId'] && !changes['positionId'].firstChange)
            || (changes['teamId'] && !changes['teamId'].firstChange)
        ) {
            this.subs.add(
                this.activatedRoute.url
                    .pipe(debounceTime(500))
                    .subscribe((params: any) => {
                        this.getList({});
                    })
            );
        }
    }
    //========================== GET LIST ACCOUNT ==========================
    getList = (sendParams: Partial<IParamGetListStaff>) => {
        this.table.params = {
            lastId: sendParams.lastId || 999999999999999999,
            keySearch: sendParams.keySearch,
            departmentId: this.departmentId,
            positionId: this.positionId,
            teamId: this.teamId
        };

        Hrm_StaffService.get_list$(this.table.params, this.alertActionService).pipe(take(1), finalize(()=>{
            this.loading =false;
        })).subscribe((data)=>{
            this.table.data = data.data;
            this.table.total = data.rowTotal;
            this.table.lastId = data.lastId;
        })
    };

}