import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MultipleAddressesForm } from './multiple-addresses-form';

describe('MultipleAddressesForm', () => {
  let component: MultipleAddressesForm;
  let fixture: ComponentFixture<MultipleAddressesForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MultipleAddressesForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MultipleAddressesForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
