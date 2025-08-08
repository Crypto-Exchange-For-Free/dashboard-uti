import { Reward } from '@/hooks/stake/types/rewards';
import { Moment } from 'moment';

export interface FormStakeField {
  staking_name: string;
  description?: string;
  currency_id: string;
  time: Moment[];
  active: boolean;
  ref_link?: string;
  total_amount: number;
  cap_amount: number;
  min_amount: number;
  cap_amount_per_user: number;
  rewards: Reward[];
}
