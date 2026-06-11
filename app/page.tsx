import type { Metadata } from "next";
import HeroLuxury from "@/components/home/HeroLuxury";
import LuxurySearch from "@/components/home/LuxurySearch";
import FeaturedLux from "@/components/home/FeaturedLux";
import BodyTypeShowcase from "@/components/home/BodyTypeShowcase";
import WhyFinStore from "@/components/home/WhyFinStore";
import BudgetLux from "@/components/home/BudgetLux";
import DealersLux from "@/components/home/DealersLux";
import FinancingLux from "@/components/home/FinancingLux";
import BrandsLux from "@/components/home/BrandsLux";
import RecentlyAddedLux from "@/components/home/RecentlyAddedLux";
import FinalCTALux from "@/components/home/FinalCTALux";

export const metadata: Metadata = {
  title: "FinStore AutoMarket — Premium Vehicles in Nigeria",
};

export default function HomePage() {
  return (
    <div className="lux-bg">
      <HeroLuxury />
      <LuxurySearch />
      <FeaturedLux />
      <BodyTypeShowcase />
      <WhyFinStore />
      <BudgetLux />
      <DealersLux />
      <FinancingLux />
      <BrandsLux />
      <RecentlyAddedLux />
      <FinalCTALux />
    </div>
  );
}
