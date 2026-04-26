import Hero from "@/components/Hero";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      {/* Additional sections like Features, Testimonials, etc. can be added here as separate components */}
    </div>
  );
}
