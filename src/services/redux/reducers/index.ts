import { combineReducers } from "redux";
import auth from "./auth/reducer";
import manageTeam from "./manageTeam/reducer";
import manageCompaings from "./manageCompaings/reducer";
import manageOrganization from "./manageOrganization/reducer";
import user from "./user/reducer";
import brokers from "./brokers/reducer";
import usersPools from "./usersPools/reducer";
import transactions from "./transactions/reducer";
import rewards from "./rewards/reducer";
import tiers from "./tiers/reducer";

export const rootReducer = combineReducers({
  auth,
  manageTeam,
  manageCompaings,
  manageOrganization,
  user,
  brokers,
  usersPools,
  transactions,
  rewards,
  tiers
});
