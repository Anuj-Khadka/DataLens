import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import LabIndex from '../pages/LabIndex';
import ModulePage from '../pages/ModulePage';
import Placeholder from '../pages/Placeholder';
import NotFound from '../pages/NotFound';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/detective" element={<LabIndex environment="detective" />} />
      <Route path="/statplay" element={<LabIndex environment="statplay" />} />
      <Route path="/causation" element={<LabIndex environment="causation" />} />
      <Route path="/modules/:slug" element={<ModulePage />} />
      <Route
        path="/journeys/:slug"
        element={
          <Placeholder
            eyebrow="Guided journey"
            title="Journeys"
            description="Cross-environment learning journeys link Detective, StatPlay and Causation Lab around one question. This guided sequence is being built."
          />
        }
      />
      <Route
        path="/datajam"
        element={
          <Placeholder
            eyebrow="For DataJam teams"
            title="Research Companion"
            description="A map from each stage of a DataJam project to the exhibits that help with it, plus a research-quality checklist. Coming in a later step."
          />
        }
      />
      <Route
        path="/glossary"
        element={
          <Placeholder
            eyebrow="Reference"
            title="Glossary"
            description="Plain-language definitions of every statistical term used across the exhibits, each linking back to where it appears. Coming soon."
          />
        }
      />
      <Route
        path="/about"
        element={
          <Placeholder
            eyebrow="About"
            title="About & methodology"
            description="The mission, how the data is sourced and labeled, the limitations of each model, and project credits. Coming soon."
          />
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
