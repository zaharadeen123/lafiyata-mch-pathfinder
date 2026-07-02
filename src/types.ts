export interface Patient {
  id: string;
  name: string;
  age: number;
  phone: string;
  husband_phone?: string;
  village: string;
  ward: string;
  lga: string;
  address: string;
  gps: string;
  occupation: string;
  education: string;
  parity: number;
  gravidity: number;
  lmp: string;
  edd: string;
  blood_group: string;
  genotype: string;
  risk_category: 'low' | 'high';
  insurance: string;
  emergency_contact: string;
  registration_date: string;
}
