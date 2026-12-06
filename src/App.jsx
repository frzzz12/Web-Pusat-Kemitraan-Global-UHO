import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Academics from './pages/Academics'
import Research from './pages/Research'
import StudentLife from './pages/StudentLife'
import Admission from './pages/Admission'
import Contact from './pages/Contact'
import NewsDetail from './pages/NewsDetail'
import Partnership from './pages/Partnership'
import International from './pages/International'
import AcademicMobility from './pages/AcademicMobility'
import Download from './pages/Download'
import FAQ from './pages/FAQ'
import CampusLife from './pages/info/CampusLife'
import StudyProgram from './pages/info/StudyProgram'
import StudentGuide from './pages/info/StudentGuide'
import VisaImmigration from './pages/info/VisaImmigration'
import CultureBIPA from './pages/info/CultureBIPA'
import GlobalLounge from './pages/info/GlobalLounge'
import Dormitory from './pages/info/Dormitory'
import HealthCare from './pages/info/HealthCare'
import ResearcherDatabase from './pages/info/ResearcherDatabase'
import ProgramDetail from './pages/ProgramDetail'
import StaffMobility from './pages/StaffMobility'
import './index.css'

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="academics" element={<Academics />} />
            <Route path="research" element={<Research />} />
            <Route path="student-life" element={<StudentLife />} />
            <Route path="admission" element={<Admission />} />
            <Route path="contact" element={<Contact />} />
            <Route path="news/:id" element={<NewsDetail />} />
            <Route path="partnership" element={<Partnership />} />
            <Route path="partnership/international" element={<Partnership />} />
            <Route path="partnership/national" element={<Partnership />} />
            <Route path="international" element={<International />} />
            <Route path="international/:slug" element={<ProgramDetail />} />
            <Route path="academic-mobility" element={<AcademicMobility />} />
            <Route path="academic-mobility/staff" element={<StaffMobility />} />
            <Route path="download" element={<Download />} />
            <Route path="faq" element={<FAQ />} />
            <Route path="information/campus-life" element={<CampusLife />} />
            <Route path="information/study-program" element={<StudyProgram />} />
            <Route path="information/student-guide" element={<StudentGuide />} />
            <Route path="information/visa-immigration" element={<VisaImmigration />} />
            <Route path="information/culture-bipa" element={<CultureBIPA />} />
            <Route path="information/global-lounge" element={<GlobalLounge />} />
            <Route path="information/dormitory" element={<Dormitory />} />
            <Route path="information/health-care" element={<HealthCare />} />
            <Route path="information/researcher-database" element={<ResearcherDatabase />} />
            <Route path="information/researcher-database/:id" element={<ResearcherDatabase />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  )
}

export default App
