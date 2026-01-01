import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

// import { PayrollHead } from '../../../Models/payroll-head.model';
// import { PayrollHeadService } from '../../../services/payroll-head.service';
// import { PayrollHeadFormComponent } from '../payroll-head-form/payroll-head-form.component';
import { PayrollHead } from '../../../../Models/payroll-head.model';
import { PayrollHeadService } from '../../../../services/payroll-head.service';
import { PayrollHeadFormComponent } from '../payroll-head-form/payroll-head-form';
@Component({
  selector: 'app-payroll-head-list',
  standalone: true,
  imports: [CommonModule, PayrollHeadFormComponent],
  templateUrl: './payroll-head-list.html',
  styleUrl: './payroll-head-list.css',
})
export class PayrollHeadListComponent implements OnInit {

  payrollHeads: PayrollHead[] = [];
 

  showDialog = false;
  selectedPayrollHead: PayrollHead | null = null;

  constructor(private payrollHeadService: PayrollHeadService) {
    console.log("Constructor is called");
    
  }

  ngOnInit(): void {
    console.log("payroll head list is called");
    this.load();
    
  }

  load() {
    console.log("Before  call", this.payrollHeads);
    
    this.payrollHeadService
      .getAll().subscribe((res) => {
        this.payrollHeads = res
      });
      
      // .subscribe({
      //   next: (res: PayrollHead[]) => {
      //     console.log("res", res);
          
      //     this.payrollHeads = res;
      //     console.log("After  call", this.payrollHeads);
         
      //   },
      //   error: (err) => {
      //     console.error('PayrollHeads getAll failed:', err);
      //   }
      // }
    // )


      console.log("After Assign",this.payrollHeads);

  }

  openAdd() {
    this.selectedPayrollHead = null;
    this.showDialog = true;
  }

  openEdit(head: PayrollHead) {
    this.selectedPayrollHead = head;
    this.showDialog = true;
  }

  closeDialog() {
    this.showDialog = false;
  }

  onSaved() {
    this.showDialog = false;
    this.load();
  }

  delete(id: number) {
    if (!confirm('Delete this payroll head?')) return;

    this.payrollHeadService
      .delete(id)
      .subscribe(() => this.load());
  }
}
