import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { WelcomeSection } from "@/components/dashboard/WelcomeSection";
import { JobDiscoveryV2 } from "@/components/jobs/JobDiscoveryV2";
import { ProfileSectionV2 } from "@/components/profile/ProfileSectionV2";
import { MatchesSectionV2 } from "@/components/matches/MatchesSectionV2";
import { ApplicationsSectionV2 } from "@/components/applications/ApplicationsSectionV2";

type TabId = "discover" | "profile" | "matches" | "applications" | "settings";

const Index = () => {
  const [activeTab, setActiveTab] = useState<TabId>("applications");

  const renderContent = () => {
    switch (activeTab) {
      case "discover":
        return (
          <>
            <WelcomeSection />
            <JobDiscoveryV2 />
          </>
        );
      case "profile":
        return <ProfileSectionV2 />;
      case "matches":
        return <MatchesSectionV2 />;
      case "applications":
        return <ApplicationsSectionV2 />;
      case "settings":
        return (
          <div className="p-6">
            <h1 className="font-display text-2xl font-semibold text-foreground mb-2">
              Settings
            </h1>
            <p className="text-muted-foreground">
              Manage your account settings and preferences.
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <AppLayout activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab as TabId)}>
      {renderContent()}
    </AppLayout>
  );
};

export default Index;
