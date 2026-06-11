import VehicleCardLux from "@/components/vehicles/VehicleCardLux";
import SectionHeading from "./SectionHeading";
import { getRecentVehicles } from "@/lib/mock-data";

export default function RecentlyAddedLux() {
  const vehicles = getRecentVehicles().slice(0, 3);

  return (
    <section className="lux-secondary py-24 border-y lux-border">
      <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
        <SectionHeading
          eyebrow="Just Arrived"
          title="Recently Added"
          description="The latest vehicles to join the marketplace, refreshed daily."
          link={{ label: "See newest listings", href: "/cars?sort=newest" }}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {vehicles.map((v) => (
            <VehicleCardLux key={v.id} vehicle={v} />
          ))}
        </div>
      </div>
    </section>
  );
}
