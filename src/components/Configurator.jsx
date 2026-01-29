import { useCustomization } from "../contexts/Customization";

const Configurator = () => {
    const {material,setMaterial, legs, setLegs} = useCustomization();
    console.log('material', material);
    return (<div className="config">
       <div className="config_section">
         <div className="config_section_title">
            Chair Material
         </div>
         <div className="config_section_values">
            <div className={'item ${material === "leather" ? "item--active" : ""}'} onClick={() => setMaterial('leather')}>
                <div className="item_label">Leather</div>
            </div>
            <div className={'item ${material === "leather" ? "item--active" : ""}'} onClick={() => setMaterial('fabric')}>
                <div className="item_label">Fabric</div>
            </div>
         </div>
       </div>

        <div className="config_section">
         <div className="config_section_title">
           Legs
         </div>
         <div className="config_section_values">
            <div className={'item ${legs === 1 ? "item--active" : ""}'} onClick={() => setLegs(1)}>
                <div className="item_label">Design</div>
            </div>
            <div className={'item ${legs === 2 ? "item--active" : ""}'} onClick={() => setLegs(2)}>
                <div className="item_label">Classic</div>
            </div>
         </div>
       </div>
    </div>);
}

export default Configurator;