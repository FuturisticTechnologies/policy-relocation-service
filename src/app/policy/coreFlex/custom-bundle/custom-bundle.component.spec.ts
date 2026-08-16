import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomBundleComponent } from './custom-bundle.component';

describe('CustomBundleComponent', () => {
  let component: CustomBundleComponent;
  let fixture: ComponentFixture<CustomBundleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CustomBundleComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomBundleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
