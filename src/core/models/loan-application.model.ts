export interface LoanApplication {

  id: string;

  applicantName: string;

  loanType: 'Home' | 'Personal' | 'Business';

  amount: number;

  status: 'Pending' | 'Under Review' | 'Approved' | 'Rejected';

  appliedDate: string;

  creditScore: number;

  assignedTo: string;

  remarks: string;

}