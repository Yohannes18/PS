import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Engineering from "./pages/Engineering";
import ApplicationSecurity from "./pages/ApplicationSecurity";
import SecurityAutomation from "./pages/SecurityAutomation";
import Experience from "./pages/Experience";
import Certifications from "./pages/Certifications";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/engineering" element={<Engineering />} />
        <Route path="/research/application-security" element={<ApplicationSecurity />} />
        <Route path="/research/security-automation" element={<SecurityAutomation />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/certifications" element={<Certifications />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
