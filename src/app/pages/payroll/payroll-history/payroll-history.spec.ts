import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayrollHistory } from './payroll-history';

describe('PayrollHistory', () => {
  let component: PayrollHistory;
  let fixture: ComponentFixture<PayrollHistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayrollHistory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayrollHistory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
