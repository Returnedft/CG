import {CGFobject} from '../lib/CGF.js';
import { MyQuad } from "./myQuad.js";

/**
 * MyUnitCubeQuad
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCubeQuad extends CGFobject {
    constructor(scene) {
        super(scene);
        this.frontFace = new MyQuad(scene);
        this.backFace = new MyQuad(scene);
        this.leftFace = new MyQuad(scene);
        this.rightFace = new MyQuad(scene);
        this.topFace = new MyQuad(scene);
        this.bottomFace = new MyQuad(scene);
    }
    
    display(){

        // Front face
        this.scene.pushMatrix();
        this.scene.translate(0,0,0.5);
        this.frontFace.display();
        this.scene.popMatrix();
    
        // Back face
        this.scene.pushMatrix();
        this.scene.translate(0,0,-0.5);
        this.scene.rotate(Math.PI, 0, 1, 0);
        this.backFace.display();
        this.scene.popMatrix();
    
        // Left face
        this.scene.pushMatrix();
        this.scene.translate(-0.5,0,0);
        this.scene.rotate(-Math.PI / 2, 0, 1, 0);
        this.leftFace.display();
        this.scene.popMatrix();
    
        // Right face
        this.scene.pushMatrix();
        this.scene.translate(0.5,0,0);
        this.scene.rotate(Math.PI/2,0,1,0);
        this.rightFace.display();
        this.scene.popMatrix();
    
        // Top face
        this.scene.pushMatrix();
        this.scene.translate(0,0.5,0);
        this.scene.rotate(-Math.PI/2,1,0,0);
        this.topFace.display();
        this.scene.popMatrix();
    
        // Bottom face
        this.scene.pushMatrix();
        this.scene.translate(0,-0.5,0);
        this.scene.rotate(Math.PI/2,1,0,0);
        this.bottomFace.display();
        this.scene.popMatrix();
    
    }
}

