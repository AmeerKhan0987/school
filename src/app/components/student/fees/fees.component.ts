import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MockDataService } from '../../../services/mock-data.service';

interface Fee {
  id: string;
  feeType: string;
  amount: number;
  dueDate: Date;
  paidDate?: Date;
  status: 'paid' | 'pending' | 'overdue';
}

@Component({
  selector: 'app-fees',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatChipsModule,
    MatProgressBarModule
  ],
  templateUrl: './fees.component.html',
  styleUrls: ['./fees.component.scss']
})
export class FeesComponent implements OnInit {
  student: any = {};
  fees: Fee[] = [];
  feeSummary: any = {};

  constructor(private mockDataService: MockDataService) {}

  ngOnInit(): void {
    const currentUser = this.mockDataService.getCurrentUser();
    if (currentUser) {
      this.student = this.mockDataService.getStudentById(currentUser.id);
      this.loadFees();
    }
  }

  private loadFees(): void {
    this.fees = this.mockDataService.getFees(this.student.id);
    
    // Calculate summary
    const totalFees = this.fees.reduce((sum, fee) => sum + fee.amount, 0);
    const paidFees = this.fees.filter(f => f.status === 'paid').reduce((sum, fee) => sum + fee.amount, 0);
    const pendingFees = this.fees.filter(f => f.status === 'pending').reduce((sum, fee) => sum + fee.amount, 0);
    const overdueFees = this.fees.filter(f => f.status === 'overdue').reduce((sum, fee) => sum + fee.amount, 0);
    
    this.feeSummary = {
      totalFees,
      paidFees,
      pendingFees,
      overdueFees,
      paidPercentage: totalFees > 0 ? Math.round((paidFees / totalFees) * 100) : 0
    };
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'paid': return 'primary';
      case 'pending': return 'accent';
      case 'overdue': return 'warn';
      default: return 'default';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'paid': return 'check_circle';
      case 'pending': return 'schedule';
      case 'overdue': return 'warning';
      default: return 'help_outline';
    }
  }

  payFee(fee: Fee): void {
    if (confirm(`Pay $${fee.amount} for ${fee.feeType}?`)) {
      // Simulate payment
      this.mockDataService.updateFeeStatus(fee.id, 'paid', {
        paymentMethod: 'Online',
        transactionId: 'TXN' + Date.now()
      });
      this.loadFees();
      alert('Payment successful!');
    }
  }
}
