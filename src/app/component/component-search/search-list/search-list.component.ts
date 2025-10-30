import { Subject, Subscription, of } from 'rxjs';
import { Component, Input, OnInit, OnDestroy, Output, EventEmitter } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-search-list',
  templateUrl: './search-list.component.html'
})
export class SearchListComponent implements OnInit, OnDestroy {

  constructor() { }


  @Input() label = 'search';
  @Input("input") object = new FormControl("");
  @Input() search = "";
  @Output() e_output = new EventEmitter<string>();

  key_search = new FormControl('');
  private subs = new Subscription();

  
  $keySearch = new Subject<string>();
  $closeLoading = new Subject<boolean>();

  isFocus = false;


  ngOnInit(): void {
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  
  onChangeValueSearch(keySearch:string): void {
    this.object.setValue((keySearch || '').trim());
    this.e_output.emit((keySearch || '').trim());
  }

}
