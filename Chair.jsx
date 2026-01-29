import React from 'react'
import { useGLTF, useTexture } from '@react-three/drei'
import * as THREE from "three";
import { useCustomization } from './src/contexts/Customization';

const Chair = (props) => {

  const {material, legs} = useCustomization();
  const { nodes, materials } = useGLTF('./models/chair.gltf')
  const leatherTextureProps = useTexture({
  map: './textures/leather/Leather_009_basecolor.jpg',
  normalMap: './textures/leather/Leather_009_normal.jpg',
  roughnessMap: './textures/leather/Leather_009_roughness.jpg',
  aoMap: './textures/leather/Leather_009_ambientOcclusion.jpg',
});

  leatherTextureProps.map.repeat.set(3,3);
  leatherTextureProps.normalMap.repeat.set(3,3);
  leatherTextureProps.roughnessMap.repeat.set(3,3);
  leatherTextureProps.aoMap.repeat.set(3,3);

  leatherTextureProps.map.wrapS = leatherTextureProps.map.wrapT = 
  leatherTextureProps.normalMap.wrapS = leatherTextureProps.map.wrapT = 
  leatherTextureProps.roughnessMap.wrapS = leatherTextureProps.map.wrapT = 
  leatherTextureProps.aoMap.wrapS = leatherTextureProps.map.wrapT = 
    THREE.RepeatWrapping;

     const fabricTextureProps = useTexture({
      map: './textures/fabric/Fabric_Lace_042_basecolor.png',
      normalMap: './textures/fabric/Fabric_Lace_042_normal.png',
      roughnessMap: './textures/fabric/Fabric_Lace_042_roughness.png',
      aoMap: './textures/fabric/Fabric_Lace_042_ambientOcclusion.png',
    });

    fabricTextureProps.map.wrapS = fabricTextureProps.map.wrapT = 
    fabricTextureProps.normalMap.wrapS = fabricTextureProps.map.wrapT = 
    fabricTextureProps.roughnessMap.wrapS = fabricTextureProps.map.wrapT = 
    fabricTextureProps.aoMap.wrapS = fabricTextureProps.map.wrapT = 
      THREE.RepeatWrapping;

  return (
    <group {...props} dispose={null}>
      <mesh geometry={nodes.Chair.geometry}>
         <meshStandardMaterial {...(material === "leather" ? leatherTextureProps : fabricTextureProps)}/>
      </mesh>
       
      <mesh geometry={nodes.Cushion.geometry} position={[0, 0.064, 0.045]}>
        <meshStandardMaterial {...fabricTextureProps}/>
      </mesh>
      <mesh geometry={nodes.Legs1.geometry} material={materials.Legs} visible={legs ===1}/>
      <mesh geometry={
        nodes.Legs2.geometry} 
        material={materials.Legs}  
        visible={legs === 2}/>
    </group>
  )
}

useGLTF.preload('./models/chair.gltf')

export default Chair;