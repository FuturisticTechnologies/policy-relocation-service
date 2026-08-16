import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoreflexTabComponent } from './coreflex-tab.component';

describe('CoreflexTabComponent', () => {
  let component: CoreflexTabComponent;
  let fixture: ComponentFixture<CoreflexTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CoreflexTabComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CoreflexTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
