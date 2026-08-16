import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexFinalMoveComponent } from './flex-final-move.component';

describe('FlexFinalMoveComponent', () => {
  let component: FlexFinalMoveComponent;
  let fixture: ComponentFixture<FlexFinalMoveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FlexFinalMoveComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FlexFinalMoveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
