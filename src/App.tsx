import "./App.css";
import { ReactFlowProvider } from "reactflow";
import { FunnelBuilder } from "./pages/FunnelBuilder";

const App = () => (
  <ReactFlowProvider>
    <FunnelBuilder />
  </ReactFlowProvider>
);

export default App;
