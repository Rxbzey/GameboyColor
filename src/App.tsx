import Hero from "./components/Hero";
import ImmersiveScene from "./components/ImmersiveScene";
import JourneySection from "./components/JourneySection";
import SmoothScroll from "./components/SmoothScroll";
import SceneLoader from "./components/SceneLoader";

export default function App() {
  return (
    <>
      <SceneLoader />
      <SmoothScroll>
        <main className="site-shell">
          <ImmersiveScene />
          <Hero />
          <JourneySection />
        </main>
      </SmoothScroll>
    </>
  );
}
