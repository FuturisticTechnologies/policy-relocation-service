import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexPreAcceptanceComponent } from './flex-pre-acceptance.component';

describe('FlexPreAcceptanceComponent', () => {
  let component: FlexPreAcceptanceComponent;
  let fixture: ComponentFixture<FlexPreAcceptanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FlexPreAcceptanceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FlexPreAcceptanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
