import TopStage from "@/components/TopStage";
import InfoSections from "@/components/InfoSections";
import RequestForm from "@/components/RequestForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <TopStage />
      <div className="pcb-line" />
      <InfoSections />
      <div className="pcb-line" />
      <RequestForm />
      <Footer />
    </main>
  );
}
