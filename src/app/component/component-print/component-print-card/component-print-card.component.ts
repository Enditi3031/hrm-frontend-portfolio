import { Component, OnInit } from '@angular/core';
import { ComponentPrintComponent } from '../component-print.component';

@Component({
  selector: 'app-component-print-card',
  templateUrl: './component-print-card.component.html',
  styleUrls: ['./component-print-card.component.scss']
})
export class ComponentPrintCardComponent extends ComponentPrintComponent implements OnInit {

}
