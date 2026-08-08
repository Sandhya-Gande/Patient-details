import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import PatientProfile from "./components/PatientProfile";

import DiagnosisHistory from "./components/DiagnosisHistory";
import DiagnosticList from "./components/DiagnosticList";
import LabResults from "./components/LabResults";

import patient from "./data/patient.json";

import "./App.css";


function App(){

  const data = patient[0];

  return (
    <div className="app">

      <Sidebar />

      <main>

        <Header />

        <div className="dashboard">

          <div>

            <DiagnosisHistory
              history={data.diagnosis_history}
            />

            <DiagnosticList
              diagnostics={data.diagnostic_list}
            />

          </div>


          <div>

            <PatientProfile
              patient={data}
            />

            <LabResults
              results={data.lab_results}
            />

          </div>

        </div>

      </main>

    </div>
  );
}


export default App;