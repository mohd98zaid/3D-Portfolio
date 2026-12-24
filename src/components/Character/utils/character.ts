import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = async (): Promise<GLTF | null> => {
    const encryptedBlob = await decryptFile(
      "/models/character.enc?v=2",
      "MyCharacter12"
    );
    const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

    return new Promise<GLTF>((resolve, reject) => {
      loader.load(
        blobUrl,
        async (gltf) => {
          URL.revokeObjectURL(blobUrl);
          try {
            const character = gltf.scene;
            await renderer.compileAsync(character, camera, scene);
            character.traverse((child) => {
              if (child instanceof THREE.Mesh) {
                // Change clothing colors to match site theme
                if (child.material instanceof THREE.MeshStandardMaterial) {
                  if (child.name === "BODY.SHIRT") {
                    const newMat = child.material.clone();
                    newMat.color = new THREE.Color("#8B4513");
                    child.material = newMat;
                  } else if (child.name === "Pant") {
                    const newMat = child.material.clone();
                    newMat.color = new THREE.Color("#000000");
                    child.material = newMat;
                  }
                }

                child.castShadow = true;
                child.receiveShadow = true;
                child.frustumCulled = true;
              }
            });
            setCharTimeline(character, camera);
            setAllTimeline();
            const footR = character.getObjectByName("footR");
            const footL = character.getObjectByName("footL");
            if (footR) footR.position.y = 3.36;
            if (footL) footL.position.y = 3.36;
            dracoLoader.dispose();
            resolve(gltf);
          } catch (err) {
            dracoLoader.dispose();
            reject(err);
          }
        },
        undefined,
        (error) => {
          URL.revokeObjectURL(blobUrl);
          dracoLoader.dispose();
          console.error("Error loading GLTF model:", error);
          reject(error);
        }
      );
    });
  };

  return { loadCharacter };
};

export default setCharacter;
