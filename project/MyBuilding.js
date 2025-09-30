import { CGFobject, CGFtexture, CGFappearance, CGFshader } from '../lib/CGF.js';
import { MyQuad } from './myQuad.js';
import { MySphere } from './MySphere.js';
import { MyUnitCube } from './MyUnitCube.js';
import { MyWindow } from './MyWindow.js';

/**
 * MyBuilding
 * @constructor
 * @param scene - Referência ao objeto da cena
 * @param width - Largura total do edifício
 * @param floors - Número de andares dos módulos laterais
 * @param numberOfWindows - Número de janelas por andar
 * @param texture - Textura da janela
 * @param color - Cor do edifício
 */
export class MyBuilding extends CGFobject {
    constructor(scene, width, floors, numberOfWindows, texture, color) {
        super(scene);
        this.scale = 10;
        this.width = width / 2.5;
        this.floors = floors;
        this.numberOfWindows = numberOfWindows;
        this.texture = texture;
        this.color = color;
        this.initialTime = 0;
        this.sideWidth = this.width * 0.75;
        this.length = this.width * 0.75;
        this.sidelength = this.sideWidth * 0.75;
        this.heliState = "normal";
        this.helipadFlashToggle = false;
        this.createBuildingModules(scene);
    }

    createBuildingModules(scene) {
        this.middleBuilding = new MyUnitCube(scene);
        this.leftBuilding = new MyUnitCube(scene);
        this.rightBuilding = new MyUnitCube(scene);

        this.doorTexture = new CGFtexture(scene, 'textures/door.jpg');
        this.plateTexture = new CGFtexture(scene, 'textures/plate.jpg');
        this.helipadTexture = new CGFtexture(scene, 'textures/helipad.png');
        this.helipadTextureUP = new CGFtexture(scene, 'textures/helipadUP.png');
        this.helipadTextureDOWN = new CGFtexture(scene, 'textures/helipadDown.png');

        this.helipadShader = new CGFshader(scene.gl, 'shaders/helipad.vert', 'shaders/helipad.frag');
        this.helipadShader.setUniformsValues({
            uSampler1: 1,
            uSampler2: 2,
            mixFactor: 0.0
        });

        this.buildingMaterial = new CGFappearance(scene);
        this.buildingMaterial.setAmbient(this.color[0], this.color[1], this.color[2], 1.0);
        this.buildingMaterial.setDiffuse(0, 0, 0, 1.0);
        this.buildingMaterial.setSpecular(0, 0, 0, 1);
        this.buildingMaterial.setEmission(this.color[0], this.color[1], this.color[2], 1);
        this.buildingMaterial.setShininess(10.0);

        this.helipadMaterial = new CGFappearance(scene);
        this.helipadMaterial.setAmbient(1, 1, 1, 1);
        this.helipadMaterial.setDiffuse(1, 1, 1, 1);
        this.helipadMaterial.setSpecular(1, 1, 1, 1);
        this.helipadMaterial.setShininess(1);
        this.helipadMaterial.setTexture(this.helipadTextureUP);

        this.lightMaterial = new CGFappearance(scene);
        this.lightMaterial.setAmbient(1.0, 1.0, 0.0, 1.0);
        this.lightMaterial.setDiffuse(1.0, 1.0, 0.0, 1.0);
        this.lightMaterial.setSpecular(1.0, 1.0, 0.0, 1.0);
        this.lightMaterial.setShininess(10.0);

        this.windows = [];
        for (let i = 0; i < this.floors * 3 * this.numberOfWindows; i++) {
            this.windows.push(new MyWindow(scene, this.texture));
        }

        this.door = new MyQuad(scene);
        this.plate = new MyQuad(scene);
        this.landingSpace = new MyQuad(scene);
        this.light = new MySphere(scene);
    }
    update(t, heliState){
        this.heliState = heliState;
        if (this.heliState == "normal"){
            this.helipadMaterial.setTexture(this.helipadTexture);
            this.helipadFlashToggle = false;
        }
        else if (t > this.initialTime + 200){
            this.initialTime = t;
            if (this.heliState === "ascending") {
                this.helipadMaterial.setTexture(this.helipadFlashToggle ? this.helipadTexture : this.helipadTextureUP);
                this.helipadFlashToggle = !this.helipadFlashToggle;
            } else if (this.heliState === "descending") {
                this.helipadMaterial.setTexture(this.helipadFlashToggle ? this.helipadTexture : this.helipadTextureDOWN);
                this.helipadFlashToggle = !this.helipadFlashToggle;
            }
        }
        let mixFactor = 0.0;
        if (heliState === "ascending" || heliState === "descending") {
            mixFactor = 0.5 + 0.5 * Math.sin(t / 300); // Oscillate between 0 and 1 for smooth mixing of textures
        }
        this.helipadShader.setUniformsValues({ mixFactor: mixFactor });
        const emissiveIntensity = this.heliState === "normal" ? 0 : 0.5 + 0.5 * Math.sin(t / 200);
        this.lightMaterial.setEmission(emissiveIntensity, emissiveIntensity, 0, 1.0);
    }

    display() {
        this.scene.pushMatrix();
        this.scene.scale(this.scale,this.scale,this.scale);

        this.scene.pushMatrix();
        this.scene.scale(this.width, this.floors + 1.5, this.length);
        this.scene.translate(0, 0.5, 0);
        this.buildingMaterial.apply();
        this.middleBuilding.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(-this.width / 2 - this.sideWidth / 2, 0, this.sidelength / 2 - this.length / 2);
        this.scene.scale(this.sideWidth, this.floors, this.sidelength);
        this.scene.translate(0, 0.5, 0);
        this.buildingMaterial.apply();
        this.leftBuilding.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(this.width / 2 + this.sideWidth / 2, 0, this.sidelength / 2 - this.length / 2);
        this.scene.scale(this.sideWidth, this.floors, this.sidelength);
        this.scene.translate(0, 0.5, 0);
        this.buildingMaterial.apply();
        this.rightBuilding.display();
        this.scene.popMatrix();

        let windowIndex = 0;
        let x = 0;
        let value = 0;
        for (let m = 0; m < 3; m++) {
            for (let f = 0; f < this.floors; f++) {
                if (m === 0) {
                    x = this.width / (this.numberOfWindows + 1);
                    value = -this.width / 2;
                } else {
                    x = this.sideWidth / (this.numberOfWindows + 1);
                    value = -this.sideWidth / 2;
                }

                for (let w = 1; w <= this.numberOfWindows; w++) {
                    const window = this.windows[windowIndex++];
                    this.scene.pushMatrix();
                    if (m === 0) {
                        this.scene.translate(value + x * w, 0.6 + f + 1.4, this.length / 2 + 0.05);
                    } else if (m === 1) {
                        this.scene.translate(-this.sideWidth / 2 - this.width / 2 + (value + x * w), 0.6 + f, this.sidelength - this.length / 2 + 0.05);
                    } else if (m === 2) {
                        this.scene.translate(this.sideWidth / 2 + this.width / 2 + (value + x * w), 0.6 + f, this.sidelength - this.length / 2 + 0.05);
                    }
                    window.display();
                    this.scene.popMatrix();
                }
            }
        }

        //door
        this.scene.pushMatrix();
        this.scene.translate(0, 0, this.length / 2 + 0.05);
        this.scene.scale(0.7, 1, 0);
        this.scene.translate(0, 0.5, 0);
        this.doorTexture.bind();
        this.door.display();
        this.doorTexture.unbind();
        this.scene.popMatrix();

        //plate
        this.scene.pushMatrix();
        this.scene.translate(0, 1.1, this.length / 2 + 0.05);
        this.scene.scale(1.3, 0.5, 0);
        this.scene.translate(0, 0.5, 0);
        this.plateTexture.bind();
        this.plate.display();
        this.plateTexture.unbind();
        this.scene.popMatrix();

        //helipad
        this.scene.pushMatrix();
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.scene.translate(0, 0, this.floors + 1.505);
        this.scene.scale(this.length, this.length, 0);
        this.helipadMaterial.apply();

        // Activate helipad shader
        this.scene.setActiveShader(this.helipadShader);

        // Bind helipad textures
        this.helipadTexture.bind(1);
        if (this.heliState === "ascending") {
            this.helipadTextureUP.bind(2);
        } else if (this.heliState === "descending") {
            this.helipadTextureDOWN.bind(2);
        } else {
            this.helipadTexture.bind(2);
        }

        // Draw helipad
        this.landingSpace.display();

        // Unbind
        this.helipadTexture.unbind(1);
        if (this.heliState === "ascending") {
            this.helipadTextureUP.unbind(2);
        } else if (this.heliState === "descending") {
            this.helipadTextureDOWN.unbind(2);
        } else {
            this.helipadTexture.unbind(2);
        }
        // Reset shader
        this.scene.setActiveShader(this.scene.defaultShader);
        this.scene.popMatrix();
        this.scene.popMatrix();
        //lights
        this.scene.pushMatrix();
        this.scene.translate(this.length*5 - 1,(this.floors + 1.505)*this.scale, this.length*5 - 1);
        this.lightMaterial.apply();
        this.light.display();
        this.buildingMaterial.apply();
        this.scene.popMatrix()

        this.scene.pushMatrix();
        this.scene.translate(- this.length*5 + 1,(this.floors + 1.505)*this.scale, this.length*5 - 1);
        this.lightMaterial.apply();
        this.light.display();
        this.buildingMaterial.apply();
        this.scene.popMatrix()

        this.scene.pushMatrix();
        this.scene.translate(-this.length*5 + 1,(this.floors + 1.505)*this.scale, - this.length*5 + 1);
        this.lightMaterial.apply();
        this.light.display();
        this.buildingMaterial.apply();
        this.scene.popMatrix()

        this.scene.pushMatrix();
        this.scene.translate(this.length*5 - 1,(this.floors + 1.505)*this.scale,- this.length*5 + 1);
        this.lightMaterial.apply();
        this.light.display();
        this.buildingMaterial.apply();
        this.scene.popMatrix()
    }
}
