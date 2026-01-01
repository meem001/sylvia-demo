import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayrollHeadList } from './payroll-head-list';

describe('PayrollHeadList', () => {
  let component: PayrollHeadList;
  let fixture: ComponentFixture<PayrollHeadList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayrollHeadList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayrollHeadList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
