import { Canvas } from "@react-three/fiber"
import './App.css'
import './components/Experience'
import Experience from './components/Experience';
import Configurator from "./components/Configurator";
import { CustomizationProvider } from "./contexts/Customization";

function App() {
  return (
    <>
      <CustomizationProvider>
        <div className='App'>
        <Canvas>
          <color attach="background" args={["#213547"]}/>
          <Experience/>
        </Canvas>
        <Configurator/>
        </div>
      </CustomizationProvider>
    </>
  );
}

export default App;
