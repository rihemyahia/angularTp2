import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidationWithDirective } from './validation-with-directive';

describe('ValidationWithDirective', () => {
  let component: ValidationWithDirective;
  let fixture: ComponentFixture<ValidationWithDirective>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValidationWithDirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValidationWithDirective);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
