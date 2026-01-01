import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayrollHeadForm } from './payroll-head-form';

describe('PayrollHeadForm', () => {
  let component: PayrollHeadForm;
  let fixture: ComponentFixture<PayrollHeadForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayrollHeadForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayrollHeadForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
