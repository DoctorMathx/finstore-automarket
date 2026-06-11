import VehicleCardLux from "@/components/vehicles/VehicleCardLux";
import SectionHeading from "./SectionHeading";
import { getFeaturedVehicles } from "@/lib/mock-data";

export default function FeaturedLux() {
  const vehicles = getFeaturedVehicles();

  return (
    <section className="lux-bg py-24">
      <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
        <SectionHeading
          eyebrow="Curated Selection"
          title="Featured Vehicles"
          description="Hand-picked, inspection-verified vehicles from our most trusted dealers."
          link={{ label: "View all inventory", href: "/cars?featured=1" }}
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
