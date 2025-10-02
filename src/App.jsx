import { useState } from "react"
import './styles/App.css'
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

import GeneralInfoForm from "./components/GeneralInfoForm";
import EduExperience from "./components/EduExperience";
import PracticeExperience from "./components/PracticeExperience";
import CVForm from "./components/CVForm";


export default function App() {

  const [generalInfo, setGeneralInfo] = useState({
    name: "",
    email: "",
    github: "",
    linkedIn: "",
    phone: ""
  });

  const [eduExperience, setEduExperience] = useState([{
    school: "",
    title: "",
    from: null,
    graduted: null
  }]);

  const [pracExperience, setPracExperience] = useState ([{
    company: "",
    position: "",
    responsibility: "",
    from: null,
    until: null
  }])

  return (
    <div id="container">
      <div id="content">
        <GeneralInfoForm generalInfo={generalInfo} setGeneralInfo={setGeneralInfo}></GeneralInfoForm>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <EduExperience eduExperience={eduExperience} setEduExperience={setEduExperience}></EduExperience>
          <PracticeExperience pracExperience={pracExperience} setPracExperience={setPracExperience}></PracticeExperience>
        </LocalizationProvider>
      </div>
      <div id="displayCv">
        <CVForm generalInfo={generalInfo} eduExperience={eduExperience} pracExperience={pracExperience}></CVForm>
      </div>
    </div>
  )
}