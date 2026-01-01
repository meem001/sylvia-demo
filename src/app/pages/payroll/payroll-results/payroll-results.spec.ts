import { ComponentFixture, TestBed } from '@angular/core/testing';


 import { PayrollResultsComponent } from './payroll-results';



describe('PayrollResults', () => {
  let component: PayrollResultsComponent;
  let fixture: ComponentFixture<PayrollResultsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayrollResultsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayrollResultsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
