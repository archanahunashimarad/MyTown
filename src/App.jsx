import RoleSelection from "./components/RoleSelection";
import RegistrationForm from "./components/RegistrationForm";

function App() {
  return (
    <>
      {/* Role Selection stays at top */}
      <RoleSelection />

      {/* Form appears below */}
      <div style={{ marginTop: "40px" }}>
        <RegistrationForm />
      </div>
    </>
  );
}

export default App;
