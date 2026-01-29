export enum DealStage {
  LEAD = 'Lead',
  NEGOTIATION = 'Negotiation',
  CLOSED_WON = 'Closed Won',
  CLOSED_LOST = 'Closed Lost'
}

export interface Deal {
  id: string;
  clientName: string;
  projectValue: number; // In USD
  stage: DealStage;
  productType: 'Paint' | 'Construction Material' | 'Mixed';
  probability: number;
}

export interface SalesMetric {
  month: string;
  revenue: number;
  target: number;
}

export interface CategoryData {
  name: string;
  value: number;
}
