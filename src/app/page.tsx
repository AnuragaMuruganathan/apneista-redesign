import { PageMotion } from "@/components/layout/PageMotion";
import { HomeHero } from "@/components/home/HomeHero";
import { Pillars } from "@/components/home/Pillars";
import { CoursesDescent } from "@/components/home/CoursesDescent";
import { TrainBay, BreatheShala } from "@/components/home/MindBody";
import { TripsReel } from "@/components/home/TripsReel";
import { EventsAmed } from "@/components/home/EventsAmed";

export default function HomePage() {
  return (
    <PageMotion>
      <HomeHero />
      <Pillars />
      <CoursesDescent />
      <TrainBay />
      <BreatheShala />
      <TripsReel />
      <EventsAmed />
    </PageMotion>
  );
}
