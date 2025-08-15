export const TIMEOUT = 30000;

export const API_URL = import.meta.env.VITE_BASE_URL;
export const API_MY = "api/users/my";
export const API_SIGN_UP = "api/users/auth/signup/";
export const API_LOGIN = "api/users/auth/login/";
export const API_LOG_OUT = "api/users/auth/logout/";
export const API_WAIT_LIST = "api/users/wait_list";
export const API_USER_UPDATE = "api/users/update";
export const API_CONTACT_US = "api/contact_us";

export const API_ORGANIZATION = "api/organization/user-organization/";
export const API_CREATE_ORGANIZATION = "api/users/organization/create";
export const API_ORGANIZATION_TEAM =
  "api/organization/many/organization-members/";
export const API_ADD_ORGANIZATION_TEAM_MEMBER =
  "api/organization/many/organization-members/add_member/";
export const API_REMOVE_ORGANIZATION_TEAM_MEMBER =
  "api/organization/many/organization-members/remove_member/";

export const API_GET_FASTLINK_DATA = "api/fastlink";
export const API_UPDATE_BROKER_DATA = "api/users/update_holdings";
export const API_GET_BROKERS_DATA = "api/users/organizations";

export const API_COMPAINGS = "api/organizer/polls/";
export const API_ADD_COMPAINGS = "api/organizer/polls/";
export const API_UPDATE_COMPAINGS = "api/organizer/polls/";
export const API_REMOVE_COMPAINGS = "api/organizer/polls/";

export const API_GET_USERS_POOLS = "api/users/polls/";
export const API_GET_USERS_VOTED_POOLS = (org_id: string) =>
  `api/users/polls/${org_id}/?voted_polls=true`;
export const API_SEND_USERS_POOL_RESPONSE = `api/users/polls/`;

export const API_GET_TRANSACTIONS = "api/users/transactions/";
export const API_GET_REWARDS = "api/users/rewards/";
export const API_CREATE_REWARD = (id: number) => `api/users/reward/${id}/`;
export const API_GET_REWARD_DETAILS = (id: number) => `api/users/reward/${id}/`;
export const API_GET_TIERS = "api/subscription/tiers";
export const API_CHOOSE_TIER = "api/subscription/get_checkout_url";

