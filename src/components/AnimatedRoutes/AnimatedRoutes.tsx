import React, { useMemo } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import Home from "../../pages/Home/Home.tsx";
import WhoWeAre from "../../pages/WhoWeAre/WhoWeAre.tsx";
import HowItWorks from "../../pages/HowItWorks/HowItWorks.tsx";

import ContactUs from "../../pages/ContactUs/ContactUs.tsx";
import EToroConnection from "../../pages/EToroConnection/EToroConnection.tsx";
import StockPortfolio from "../../pages/StockPortfolio/StockPortfolio.tsx";
import VoteForm from "../../pages/VoteForm/VoteForm.tsx";
import VoteConfirmation from "../../pages/VoteConfirmation/VoteConfirmation.tsx";
import Account from "../../pages/Account/Account.tsx";

import { AnimatePresence } from "framer-motion";
import VoteTime from "../../pages/VoteTime/VoteTime.tsx";
import OrganizersBoard from "../../pages/OrganizersBoard/OrganizersBoard.tsx";
import ManageOrganization from "../../pages/ManageOrganization/ManageOrganization.tsx";
import ManageTeam from "../../pages/ManageTeam/ManageTeam.tsx";
import ManageCampaigns from "../../pages/ManageCampaigns/ManageCampaigns.tsx";
import ManageTeamList from "../../pages/ManageTeamList/ManageTeamList.tsx";
import ManageCampaignsList from "../../pages/ManageCampaignsList/ManageCampaignsList.tsx";
import { useAppSelector } from "../../hooks/redux.ts";
import LoyaltyProgramm from "../../pages/LoyaltyProgramm/LoyaltyProgramm.tsx";
import Redeem from "../../pages/LoyaltyRedeem/Redeem.tsx";
import Prices from "../../pages/Prices/Prices.tsx";
import History from "../../pages/LoyaltyHistory/History.tsx";
import VoteCampaignsList from "../../pages/VoterCampaingsList/VoteCampaignsList.tsx";
import CreateOrganizer from "../../pages/CreateOrganizer/CreateOrganizer.tsx";
import RedeemDetail from "../../pages/RedeemDetail/RedeemDetail.tsx";
import CampaignIsStillOpen from "../../pages/CampaignIsStillOpen/CampaignIsStillOpen.tsx";
import CampaignIsStillOpenSecond from "../../pages/CampaignIsStillOpenSecond/CampaignIsStillOpenSecond.tsx";
import PerProposal from "../../pages/PerProposal/PerProposal.tsx";
import PrivacyPolicy from "../../pages/PrivacyPolicy/PrivacyPolicy.tsx";
import TermsConditions from "../../pages/TermsConditions/TermsConditions.tsx";

const AnimatedRoutes: React.FC = () => {
  const { data } = useAppSelector((state) => state.user);
  const location = useLocation();

  const isOrganizer = useMemo<boolean>(
    () => data.member_role === "owner",
    [data.member_role]
  );
  const isContributor = useMemo<boolean>(
    () => data.member_role === "contributor",
    [data.member_role]
  );

  return (
    <AnimatePresence initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route index element={<Home />} />
        <Route path=":my-account" element={<Account />} />


        {isOrganizer ? (
          <>
            <Route path=":board" element={<OrganizersBoard />} />
            <Route
              path=":manage-organization"
              element={<ManageOrganization />}
            />
            <Route path=":manage-team" element={<ManageTeamList />} />
            <Route path={":manage-team/create"} element={<ManageTeam />} />
            <Route path={":manage-team/:id"} element={<ManageTeam />} />
            <Route
              path=":manage-voting-campaigns"
              element={<ManageCampaignsList />}
            />
            <Route
              path=":manage-voting-campaigns/create"
              element={<ManageCampaigns />}
            />
            <Route
              path=":manage-voting-campaigns/:id"
              element={<ManageCampaigns />}
            />
          </>
        ) : isContributor ? (
          <>
            <Route path=":board" element={<OrganizersBoard />} />
            <Route
              path=":manage-voting-campaigns"
              element={<ManageCampaignsList />}
            />
            <Route
              path=":manage-voting-campaigns/create"
              element={<ManageCampaigns />}
            />
            <Route
              path=":manage-voting-campaigns/:id"
              element={<ManageCampaigns />}
            />
          </>
        ) : (
          <>
            <Route path=":broker-connection" element={<EToroConnection />} />
            <Route path=":stock-portfolio" element={<StockPortfolio />} />
            <Route
              path=":vote-campaigns/:org_id"
              element={<VoteCampaignsList />}
            />
            <Route path="/vote-time/:id" element={<VoteTime />} />
            <Route path="/vote-form/:id" element={<VoteForm />} />
            <Route
              path=":vote-confirmation/:id"
              element={<VoteConfirmation />}
            />
            <Route path="/loyalty-programm" element={<LoyaltyProgramm />} />
            <Route path="/loyalty-programm/history" element={<History />} />
            <Route path="/loyalty-programm/redeem" element={<Redeem />} />
            <Route
              path="/loyalty-programm/redeem/:id"
              element={<RedeemDetail />}
            />
            <Route path="/prices" element={<Prices />} />
            <Route
              path="/create-organizer-accounts"
              element={<CreateOrganizer />}
            />
          </>
        )}

        <Route path="/who-we-are" element={<WhoWeAre />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsConditions />} />

        {/* ===== Верстка страниц из ТЗ 18 и 12 */}
        <Route path="/first" element={<CampaignIsStillOpen />} />
        <Route path="/second" element={<CampaignIsStillOpenSecond />} />
        <Route path="/third" element={<PerProposal />} />
        {/* ===== Верстка страниц из ТЗ 18 и 12 */}
      </Routes>
    </AnimatePresence>
  );
};

export default AnimatedRoutes;
