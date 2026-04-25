import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicEmailForm } from './dynamic-email-form';

describe('DynamicEmailForm', () => {
  let component: DynamicEmailForm;
  let fixture: ComponentFixture<DynamicEmailForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DynamicEmailForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DynamicEmailForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
