import { CGFobject } from "../lib/CGF.js";
import { MyQuad } from "./MyQuad.js";

/**
 * MyUnitCubeQuad
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCubeQuad extends CGFobject {
    constructor(scene, textTop, textFront, textRight, textBack, textLeft, textBottom) {
        super(scene);
        this.frontFace = new MyQuad(scene);
        this.backFace = new MyQuad(scene);
        this.leftFace = new MyQuad(scene);
        this.rightFace = new MyQuad(scene);
        this.topFace = new MyQuad(scene);
        this.bottomFace = new MyQuad(scene);

        this.textureTop = textTop;
        this.textureFront = textFront;
        this.textureRight = textRight;
        this.textureBack = textBack;
        this.textureLeft = textLeft;
        this.textureBottom = textBottom;
    }
    
    display() {
        // Front face (+Z)
        this.scene.pushMatrix();
        this.textureFront.bind();
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        this.frontFace.display();
        this.textureFront.unbind();
        this.scene.popMatrix();
    
        // Back face (-Z)
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI, 0, 1, 0);
        this.textureBack.bind();
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        this.backFace.display();
        this.textureBack.unbind();
        this.scene.popMatrix();
    
        // Left face (-X)
        this.scene.pushMatrix();
        this.scene.rotate(-Math.PI / 2, 0, 1, 0);
        this.textureLeft.bind();
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        this.leftFace.display();
        this.textureLeft.unbind();
        this.scene.popMatrix();
    
        // Right face (+X)
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI / 2, 0, 1, 0);
        this.textureRight.bind();
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        this.rightFace.display();
        this.textureRight.unbind();
        this.scene.popMatrix();
    
        // Top face (+Y)
        this.scene.pushMatrix();
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.textureTop.bind();
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        this.topFace.display();
        this.textureTop.unbind();
        this.scene.popMatrix();
    
        // Bottom face (-Y)
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        this.textureBottom.bind();
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        this.bottomFace.display();
        this.textureBottom.unbind();
        this.scene.popMatrix();
    }
}
