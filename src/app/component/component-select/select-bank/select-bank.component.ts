import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, SimpleChanges } from "@angular/core";
import { FormControl, Validators } from "@angular/forms";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { IBank } from "~/services/api/config";
import { Config_ConfigBankService } from "~/services/api/config/config_bank.service";


@Component({
    selector:"component-select-bank",
    templateUrl:"./select-bank.component.html",
})
export class SelectBankComponent implements OnInit{
    constructor(
            private globals: globals
        ) { }
    
        @Input("input") object: FormControl;
        @Input() label = '';
        @Input() disabled = false;
        @Input() isAddNull = false;
        @Output() e_output = new EventEmitter<IBank>();
        public dataList: IBank[] = [];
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
            Config_ConfigBankService.get_list$({
                lastId: this.globals.lastIdDefault,
                keySearch: "",
                start_date:"",
                end_date:""
            }).pipe(take(1), finalize(() => {
    
            })).subscribe((res) => {
                this.dataList = res.data;
                if (this.isAddNull) {
                    this.dataList = [ ...this.dataList]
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