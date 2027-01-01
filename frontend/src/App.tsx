import { Routes, Route, Navigate } from "react-router-dom";

import AppLayout from "@/components/layout/AppLayout";

import DashboardPage from "@/pages/DashboardPage";
import ContactsPage from "@/pages/ContactsPage";
import EmailTemplatesPage from "@/pages/EmailTemplatesPage";
import WhatsappTemplatesPage from "@/pages/WhatsappTemplatesPage";
import CampaignsPage from "@/pages/CampaignsPage";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/contacts" element={<ContactsPage />} />
        <Route path="/email-templates" element={<EmailTemplatesPage />} />
        <Route path="/whatsapp-templates" element={<WhatsappTemplatesPage />} />
        <Route path="/campaigns" element={<CampaignsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;