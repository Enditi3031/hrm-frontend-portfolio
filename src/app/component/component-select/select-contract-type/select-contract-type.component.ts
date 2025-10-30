import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormControl, Validators } from "@angular/forms";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { IContract, ISalary } from "~/services/api/config";
import { Config_ContractService } from "~/services/api/config/config_contract.service";
import { Config_ScaleSalaryService } from "~/services/api/config/config_salary.service";

@Component({
    selector:'app-select-contract-type',
    templateUrl:'./select-contract-type.component.html'
})
export class SelectContractTypeComponent{
    constructor(
            private globals: globals
        ) { }
    
        @Input("input") object: FormControl;
        @Input() label = '';
        @Input() disabled = false;
        @Input() isAddNull = false;
        @Output() e_output = new EventEmitter<IContract>();
        public dataList: IContract[] = [];
        validator: any = {};
    
        ngOnInit(): void {
            this.send();
            this.validator = {
                required: this.object?.hasValidator(Validators.required) || false,
            };
        }
    
        send = () => {
            Config_ContractService.get_list$({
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