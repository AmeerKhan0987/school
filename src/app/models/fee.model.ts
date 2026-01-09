export interface Fee {
  id: string;
  studentId: string;
  classId: string;
  feeType: 'tuition' | 'exam' | 'library' | 'transport' | 'other';
  amount: number;
  dueDate: Date;
  paidDate?: Date;
  status: 'paid' | 'pending' | 'overdue';
  paymentMethod?: string;
  transactionId?: string;
}

export interface FeeSummary {
  totalFees: number;
  paidFees: number;
  pendingFees: number;
  overdueFees: number;
}