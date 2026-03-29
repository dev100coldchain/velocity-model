import { ConversationForm } from "./components/ConversationForm";
import { DualTrack } from "./components/DualTrack";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Transparency } from "./components/Transparency";
import { UrgencyBar } from "./components/UrgencyBar";
import { Wave } from "./components/Wave";
import { LocaleProvider } from "./context/LocaleContext";

export default function App() {
  return (
    <LocaleProvider>
      <div className="min-h-screen">
        <UrgencyBar />
        <main>
          <Hero />
          <Transparency />
          <DualTrack />
          <Wave />
          <ConversationForm />
        </main>
        <Footer />
      </div>
    </LocaleProvider>
  );
}
