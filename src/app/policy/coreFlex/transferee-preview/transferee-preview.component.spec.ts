import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransfereePreviewComponent } from './transferee-preview.component';

describe('TransfereePreviewComponent', () => {
  let component: TransfereePreviewComponent;
  let fixture: ComponentFixture<TransfereePreviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TransfereePreviewComponent]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfereePreviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
