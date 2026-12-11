import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";

export default function App() {
  return (
    <div className="landing-root font-inter min-h-screen relative overflow-x-clip">
      <Navbar />
      <Hero />
    </div>
  );
}
