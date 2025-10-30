import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeenFileComponent } from './seen-file.component';

describe('SeenFileComponent', () => {
  let component: SeenFileComponent;
  let fixture: ComponentFixture<SeenFileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SeenFileComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SeenFileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
