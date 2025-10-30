import { globals } from '~/common-globals';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Lang, Lang_Select } from './select-language.enum';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'component-select-language',
  templateUrl: './select-language.component.html'
})
export class SelectLanguageComponent implements OnInit {

  constructor(private globals:globals) { }
  @Input("input") object = new FormControl();
  @Output() e_output = new EventEmitter<any>();
  @Input() isLocal = false;
 
  public dataList = Lang_Select;

  readonly Lang = Lang;

  ngOnInit(): void {
    if(!this.object.value) this.object.setValue(this.dataList[0].value);

    if(this.isLocal){
        this.object.setValue(this.globals.getLanguage());
    }
  }
 
  select(item:any): void{
    this.object.setValue(item.value);
    this.e_output.emit(item);
  }

}
