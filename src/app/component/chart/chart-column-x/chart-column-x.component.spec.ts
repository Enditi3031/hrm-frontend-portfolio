import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChartColumnXComponent } from './chart-column-x.component';

describe('ChartColumnXComponent', () => {
  let component: ChartColumnXComponent;
  let fixture: ComponentFixture<ChartColumnXComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChartColumnXComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChartColumnXComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
