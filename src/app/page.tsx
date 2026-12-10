import { FadeController } from "@/components/FadeController";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CtaBand } from "@/components/sections/CtaBand";
import { Footer } from "@/components/sections/Footer";
import { HomeFaq } from "@/components/sections/HomeFaq";
import { GuestStories } from "@/components/sections/GuestStories";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Navbar } from "@/components/sections/Navbar";
import { Occasions } from "@/components/sections/Occasions";
import { Reviews } from "@/components/sections/Reviews";
import { Showcase } from "@/components/sections/Showcase";
import { Stays } from "@/components/sections/Stays";
import { WhatsAppFloat } from "@/components/sections/WhatsAppFloat";
import { WhyStay } from "@/components/sections/WhyStay";
import { BookingPlatforms } from "@/components/sections/BookingPlatforms";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Showcase />
        <Stays />
        <WhyStay />
        <Occasions />
        <Reviews />
        <GuestStories />
        <HomeFaq />
        <BookingPlatforms />
        <CtaBand />
      </main>
      <Footer />
      <WhatsAppFloat />
      <FadeController />
      <ScrollProgress />
    </>
  );
}
