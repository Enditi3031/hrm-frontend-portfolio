import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormControl, Validators } from "@angular/forms";
import { globals } from "~/common-globals";
import { typeContract } from "~/utils";

@Component({
    selector:'app-select-type-contract',
    templateUrl:"./select-type-contract.component.html"
})
export class SelectTypeContract{
    constructor(private globals: globals) {}
    
    //   @Input() dataList: any[] = [];
    
      @Input("input") object: FormControl;
      @Input() label = "";
      @Input() disabled = false;
      @Input() isAddNull = false;
    
      @Input() validator: { required?: boolean } = {};
    
      @Output() e_output = new EventEmitter<any>();
      dataList: any[] = [];
      ngOnInit(): void {
       this.loadData()
         this.validator = {
                required: this.object?.hasValidator(Validators.required) || false,
            };
      }
     private loadData(){
        this.dataList= typeContract
        if (this.isAddNull) {
      this.dataList = [...this.dataList];
    }
      }
}