import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemTdComponent } from './item-td.component';

describe('ItemTdComponent', () => {
  let component: ItemTdComponent;
  let fixture: ComponentFixture<ItemTdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ItemTdComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ItemTdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
