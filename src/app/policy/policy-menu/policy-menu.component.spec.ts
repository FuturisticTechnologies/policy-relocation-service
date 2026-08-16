import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMenuComponent } from './policy-menu.component';

describe('PolicyMenuComponent', () => {
  let component: PolicyMenuComponent;
  let fixture: ComponentFixture<PolicyMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMenuComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
