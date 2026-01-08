import SideBar from "./components/SideBar";
import AddExcelPage from "./pages/AddExcelPage";
import { Route, Routes } from "react-router-dom";
import ExamCalendarPage from "./pages/ExamCalendarPage";
import DocsPage from "./pages/DocsPage";

const App = () => {
  return (
    <div className="flex h-screen justify-between">
      <SideBar />

      <Routes>
        <Route path="/" element={<AddExcelPage />} />
        <Route path="/exam-calendar" element={<ExamCalendarPage />} />
        <Route path="/docs" element={<DocsPage />} />
      </Routes>
    </div>
  );
};

export default App;
