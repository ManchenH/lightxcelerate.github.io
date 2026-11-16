import { BrowserRouter, Routes, Route } from "react-router";
import { Layout } from "./site/Layout";

import Home from "./pages/Home";
import OurVision from "./pages/vision/OurVision";
import Challenge from "./pages/vision/Challenge";
import Roadmap from "./pages/vision/Roadmap";
import About from "./pages/About";
import News from "./pages/News";
import Differentiation from "./pages/technology/Differentiation";
import Product from "./pages/technology/Product";
import Applications from "./pages/technology/Applications";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import { PrivacyPolicy, TermsOfUse } from "./pages/Legal";

// Each page of the site and its web address.
// To add a page: create it in ./pages, add a <Route> here, and add it to NAV in ./site/content.ts.
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />

          <Route path="vision" element={<OurVision />} />
          <Route path="vision/challenge" element={<Challenge />} />
          <Route path="vision/roadmap" element={<Roadmap />} />

          <Route path="technology" element={<Differentiation />} />
          <Route path="technology/product" element={<Product />} />
          <Route path="technology/applications" element={<Applications />} />

          <Route path="careers" element={<Careers />} />
          <Route path="about" element={<About />} />
          <Route path="news" element={<News />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<PrivacyPolicy />} />
          <Route path="terms" element={<TermsOfUse />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
