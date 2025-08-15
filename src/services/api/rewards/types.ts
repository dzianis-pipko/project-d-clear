export interface Reward {
  id: number;
  action_args: string[] | [];
  name: string;
  description: string;
  func: string;
  price: number;
  has_input: boolean;
  image: string | null;
}

export interface RewardsResponse {
  count: number;
  next: number | null;
  previous: number | null;
  results: Reward[];
}

export interface CreateRewardRequest {
  id: number,
  request?: {
    [key: string]: string
  }
}