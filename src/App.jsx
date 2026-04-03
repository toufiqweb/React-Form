import "./App.css";
import ActionForm from "./components/ActionForm/ActionForm";
import ControlledForm from "./components/ControlledForm/ControlledForm";
import HookForm from "./components/HookForm/HookForm";
import SimpleForm from "./components/SimpleForm/SimpleForm";
import UncontrolledForm from "./components/UncontrolledForm/UncontrolledForm";

function App() {
  return (
    <>
      <h1>Explore React Form</h1>
      {/* <SimpleForm/> */}
      {/* <ActionForm/> */}
      {/* <ControlledForm/> */}
      {/* <UncontrolledForm/> */}

      <HookForm />
    </>
  );
}

export default App;
