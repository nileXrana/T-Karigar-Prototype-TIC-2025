export interface Karigar {
  id: string;
  name: string;
  skill: string;
  rating: number;
  completedJobs: number;
  location: string;
  distance: number;
  certificationDate: string;
  avatar: string;
  hourlyRate: number;
  availability: 'available' | 'busy' | 'offline';
  specializations: string[];
  verified: boolean;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  skill: string;
  location: string;
  estimatedPrice: number;
  estimatedDuration: string;
  status: 'pending' | 'matched' | 'in-progress' | 'completed' | 'cancelled';
  customerId: string;
  karigarId?: string;
  createdAt: string;
  completedAt?: string;
}

export interface Transaction {
  id: string;
  jobId: string;
  amount: number;
  status: 'pending' | 'held' | 'released' | 'refunded';
  timestamp: string;
}

export interface Review {
  id: string;
  jobId: string;
  rating: number;
  comment: string;
  timestamp: string;
}
