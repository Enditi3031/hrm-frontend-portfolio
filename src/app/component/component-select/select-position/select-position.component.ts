import { globals } from './../../../common-globals';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from "@angular/core";
import { FormControl, Validators } from "@angular/forms";
import { Hrm_PositionService } from "~/services/api/hrm/position.service";
import { finalize, take } from 'rxjs/operators';
import { IPosition } from '~/services/api/hrm';

@Component({
    selector: "component-select-position",
    templateUrl: "./select-position.component.html",
})
export class SelectPositionComponent implements OnInit, OnChanges {
    constructor(
        private globals: globals
    ) { }

    @Input("input") object: FormControl;
    @Input() label = '';
    @Input() disabled = false;
    @Input() isAddNull = false;
    @Output() e_output = new EventEmitter<IPosition>();
    public dataList: IPosition[] = [];
    validator: any = {};


    ngOnInit(): void {
        this.send();
        this.validator = {
            required: this.object?.hasValidator(Validators.required) || false,
        };
    }

    ngOnChanges(changes: SimpleChanges): void {

    }

    send = () => {
        Hrm_PositionService.get_list$({
            lastId: this.globals.lastIdDefault,
            keySearch: "",
            start_date:"",
            end_date:"",
        }).pipe(take(1), finalize(() => {

        })).subscribe((res) => {
            this.dataList = res.data;
            if (this.isAddNull) {
                this.dataList = [{
                    id: 0,
                    code: 'no_select',
                    name: 'no_select',
                  
                    parent_id: 0,
                    parent_name: '',
                    last_update_user: '',
                    update_time: '',
                    
                }, 
                ...this.dataList]
            }
            if (!this.dataList.length) return;

            if (this.object.value) {
                const select = this.dataList.find((item) => {
                    return item.id == this.object.value
                });
                this.e_output.emit(select);
            }
        })
    };

}
