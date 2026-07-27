import Hero from "@/components/Hero";
import ChapterTeasers from "@/components/ChapterTeasers";
import RealWeddings from "@/components/RealWeddings";
import InspirationGrid from "@/components/InspirationGrid";
import InfiniteMarquee from "@/components/InfiniteMarquee";
import Testimonials from "@/components/Testimonials";
import TrustBar from "@/components/TrustBar";
import InquiryForm from "@/components/InquiryForm";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <ChapterTeasers />
      <RealWeddings />
      <InspirationGrid />
      <InfiniteMarquee />
      <Testimonials />
      <TrustBar />
      <InquiryForm />
      <FAQ />
    </>
  );
}
