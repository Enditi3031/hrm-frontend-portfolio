import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-print-dialog',
  templateUrl: './print-dialog.component.html',
})
export class PrintDialogComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<PrintDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {
      code: string,
      title: string;
      data: any,
      no: string,
      isPaddingArray?: boolean
    }
  ) { }

  ngOnInit(): void { }

}