import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BaselineFormComponent } from './baseline-form.component';

describe('BaselineFormComponent', () => {
  let component: BaselineFormComponent;
  let fixture: ComponentFixture<BaselineFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BaselineFormComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BaselineFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
