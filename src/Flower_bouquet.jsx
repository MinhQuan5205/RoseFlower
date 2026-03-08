import React from "react";
import { useGraph } from "@react-three/fiber";
import { useGLTF, OrthographicCamera } from "@react-three/drei";
import { SkeletonUtils } from "three-stdlib";

export function Model(props) {
  const { scene } = useGLTF("/flower_bouquet.glb");
  const clone = React.useMemo(() => SkeletonUtils.clone(scene), [scene]);
  const { nodes } = useGraph(clone);

  return (
    <group {...props} dispose={null}>
      <group scale={0.01}>
        {/* NHÓM HOA 1: Thay đổi màu ĐỎ rực rỡ */}
        <group position={[-21.033, 29.063, 0]} scale={[-39.347, 43.683, 32.87]}>
          <mesh geometry={nodes.group1261789050.geometry}>
            <meshStandardMaterial
              color="#ff0000"
              emissive="#ff0000"
              emissiveIntensity={0.5}
            />
          </mesh>
          <mesh geometry={nodes.group1582780586.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group166780739.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group1263284255.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group98118492.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group1821226913.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group2001887823.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group116388723.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group1745025426.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh1342536564.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh1342536564_1.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh1646369301.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh1646369301_1.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh442505152.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh442505152_1.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh442505152_1.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>

          <mesh geometry={nodes.mesh442505152_1_1.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh442505152_2.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh1646369301_1_1.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh1646369301_2.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh1342536564_1_1.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh1342536564_2.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group1745025426_1.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group116388723_1.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group2001887823_1.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group1821226913_1.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group98118492_1.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group1263284255_1.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group166780739_1.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group1582780586_1.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group1261789050_1.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>

          <mesh geometry={nodes.mesh442505152_1_2.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh442505152_3.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh1646369301_1_2.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh1646369301_3.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh1342536564_1_2.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh1342536564_3.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group1745025426_2.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group116388723_2.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group2001887823_2.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group1821226913_2.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group98118492_2.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group1263284255_2.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group166780739_2.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group1582780586_2.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group1261789050_2.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>

          <mesh geometry={nodes.mesh442505152_1_3.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh442505152_1_3.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh1646369301_1_3.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh1342536564_1_3.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.mesh1342536564_1_3.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group1745025426_3.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group116388723_3.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group2001887823_3.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group1821226913_3.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
          <mesh geometry={nodes.group98118492_3.geometry}>
            <meshStandardMaterial color="#e63946" />
          </mesh>
        </group>

        {/* LÁ HOA (IVY): Đổi sang màu xanh lá cây đậm */}
        <mesh
          geometry={nodes.ivy.geometry}
          position={[-27, -51, 36]}
          rotation={[-Math.PI, 0, -Math.PI]}
          scale={[-43.077, 23.297, 139.654]}
        >
          <meshStandardMaterial color="#2d6a4f" />
        </mesh>

        {/* BÌNH HOA (TROPHY): Đổi sang màu trắng gốm sứ hoặc bạc */}
        <mesh
          geometry={nodes.Trophy.geometry}
          position={[-26, -66, 5]}
          scale={153.544}
        >
          <meshStandardMaterial
            color="#f0f0f0"
            roughness={0.1}
            metalness={0.5}
          />
        </mesh>
      </group>
    </group>
  );
}

useGLTF.preload("/flower_bouquet.glb");
