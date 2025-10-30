import { globals } from '~/common-globals';
import { Component, ElementRef, Inject, OnInit, ViewChild } from '@angular/core';
import { AlertActionService } from '~/component/alert/alert-action/alert-action.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
@Component({
  selector: 'app-print',
  templateUrl: './print.component.html',
})
export class PrintComponent implements OnInit {

  constructor(
    public globals: globals,
    public alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: any[],
    public dialogRef: MatDialogRef<PrintComponent>,
  ) { }

  @ViewChild('template_element', { static: true }) template_element: ElementRef;

  data_print: any[] = [];

  loading = true;

  ngOnInit(): void {
    this.data_print = this.data.map((item: any) => {
      return {
        // code:item[Keys.code] || '',
        // name:item[Keys.name] || '',
        // email:item[Keys.email] || '',
        // department:item[Keys.departmentName] || '',
        // position:item[Keys.positionName] || '',
        // phone:item[Keys.phone] || '',
        // birthday:!item[Keys.birthday]?'__/__/____':moment(item[Keys.birthday],'YYYYMMDD').format('DD/MM/YYYY'),
        // avatar:item[Keys.avatar] || '',
        // address:item[Keys.address] || '',
        // startWorkingDate: !item[Keys.startWorkingDate]?'__/__/____':moment(item[Keys.startWorkingDate],'YYYYMMDD').format('DD/MM/YYYY'),
        // actualWorkingDate: !item[Keys.actualWorkingDate]?'__/__/____':moment(item[Keys.actualWorkingDate],'YYYYMMDD').format('DD/MM/YYYY'),
        // securityCode:item[Keys.securityCode] || '',
        // qr_code:item[Keys.code] || ''
      }
    })

    this.loading = false;
  }
}
