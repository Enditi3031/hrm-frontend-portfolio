import { CODE_PRINTS } from '~/utils/constant/print.type';
import { globals } from '~/common-globals';
import { EventEmitter, OnChanges, SimpleChanges } from "@angular/core";
import { Output } from "@angular/core";
import { Component, Input, OnInit } from "@angular/core";
import { FormControl } from "@angular/forms";
import { ITemplatePrint } from '~/services/api/config';
import { Config_ConfigTemplateService } from '~/services/api/config/config_template.service';
import { finalize, take } from 'rxjs/operators';

@Component({
  selector: "component-select-template-print",
  templateUrl: "./select-template-print.component.html",
})
export class SelectTemplatePrintComponent implements OnInit, OnChanges {

  constructor(
    private globals: globals
  ) { }


  @Input("input") object: FormControl = new FormControl();
  @Output() e_output = new EventEmitter<ITemplatePrint>();
  @Input() dataList:ITemplatePrint[] = [];
  @Input() id = 0;
  @Input() disabled = false;
  @Input() validator: any = {}
  @Input() code:CODE_PRINTS = '' as CODE_PRINTS;
  @Input() group = '';
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['code']) {
      this.send();
    }
  }

  ngOnInit(): void {
    if (this.id && this.object) {
      this.object.setValue(this.id);
    }
  }

  clickSelect(item: ITemplatePrint): void {
    this.object.setValue(item.id)
    this.e_output.emit(item);
  }

  send = () => {
    Config_ConfigTemplateService.get_list$({
      lastId: this.globals.lastIdDefault,
      keySearch: this.code || '',
      group:this.group
    }).pipe(take(1), finalize(()=>{

    })).subscribe((res)=>{
      this.dataList = res.data;
      if (this.code && this.dataList.length) this.clickSelect(res.data[0])
    })
  };


}
