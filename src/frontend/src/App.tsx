import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import HistoryPage from "./pages/HistoryPage";
import HomePage from "./pages/HomePage";
import PredictPage from "./pages/PredictPage";
import ResultPage from "./pages/ResultPage";
import TechnologiesPage from "./pages/TechnologiesPage";

type Page =
  | "home"
  | "predict"
  | "result"
  | "about"
  | "technologies"
  | "contact"
  | "history";

interface ResultData {
  studentName: string;
  studyHours: number;
  attendance: number;
  assignmentMarks: number;
  internalMarks: number;
  previousMarks: number;
  score: number;
  level: string;
  color: string;
  emoji: string;
  description: string;
}

const queryClient = new QueryClient();

function AppContent() {
  const [page, setPage] = useState<Page>("home");
  const [resultData, setResultData] = useState<ResultData | null>(null);

  const navigate = (p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleResult = (data: ResultData) => {
    setResultData(data);
    navigate("result");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPage={page} onNavigate={navigate} />

      {page === "home" && <HomePage onNavigate={navigate} />}
      {page === "predict" && (
        <PredictPage onResult={handleResult} onNavigate={navigate} />
      )}
      {page === "result" && resultData && (
        <ResultPage data={resultData} onNavigate={navigate} />
      )}
      {page === "result" && !resultData && <HomePage onNavigate={navigate} />}
      {page === "about" && <AboutPage />}
      {page === "technologies" && <TechnologiesPage />}
      {page === "contact" && <ContactPage />}
      {page === "history" && <HistoryPage onNavigate={navigate} />}

      <Footer />
      <Toaster richColors position="top-right" />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
