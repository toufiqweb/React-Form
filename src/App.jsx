import "./App.css";
import ActionForm from "./components/ActionForm/ActionForm";
import ControlledForm from "./components/ControlledForm/ControlledForm";
import FamilyTree from "./components/FamilyTree/FamilyTree";
import HookForm from "./components/HookForm/HookForm";
import ProductManagement from "./components/ProductManagment/ProductManagement";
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

      {/* <HookForm /> */}
      {/* <ProductManagement/> */}
      <FamilyTree/>
    </>
  );
}

export default App;
