import { CGFobject, CGFtexture } from '../lib/CGF.js';
import { MyPyramid } from './MyPyramid.js';
import { MyCone } from './MyCone.js';

/**
 * MyTree
 * @constructor
 * @param scene - Reference to MyScene object
 * @param incline - Inclination of the tree
 * @param radius - Radius of the tree trunk
 * @param height - Height of the tree
 * @param color - Color of the leaves
 * @param textureTrunk
 * @param textureCanopy
 **/

export class MyTree extends CGFobject {
    constructor(scene, incline, radius, height, color, textureTrunk, textureCanopy) {
        super(scene);
        this.base = new MyCone(scene, 50, 1, incline, height, radius);
        this.leaf = new MyPyramid(scene, 6, 1);
        this.radius = radius;
        this.height = height;
        this.color = color;
        this.incline = incline;
        this.textureTrunk = textureTrunk;
        this.textureCanopy = textureCanopy;
    }

    display() {

        let [angle, axis] = this.incline;
        //TRUNK PART
        this.scene.pushMatrix();

        this.scene.pushMatrix();
        this.scene.translate(10, 0, 10);

        // Put correct color
        this.scene.setDiffuse(0.325, 0.208, 0.039, 1);

        this.textureTrunk.bind();
        this.base.display();
        this.textureTrunk.unbind();

        this.scene.popMatrix();

        //LEAVES PART
        this.scene.pushMatrix();

        // Move tree so its visible
        let radians = angle * Math.PI / 180;
        if (axis === "x") {
            this.scene.rotate(radians, 1, 0, 0);
        } else if (axis === "z") {
            this.scene.rotate(radians, 0, 0, 1);
        }

        this.scene.translate(10, this.height*0.3, 10);
        
        this.scene.scale(this.radius * 2.5, this.height * 0.8, this.radius* 2.5);
        let [r, g, b] = this.color;
        this.scene.setDiffuse(r / 255, g / 255, b / 255, 1);

        this.textureCanopy.bind();

        for (var i = 0; i < (this.height*0.8)/4 ; i++ ){
            this.scale = 1 + (i* (-0.05));
            this.leaf.display();
            this.scene.translate(0,((this.height*0.8)/4) / (this.height*0.8),0);
            this.scene.scale(this.scale,this.scale, this.scale);
        }
        
        this.textureCanopy.unbind();
        this.scene.popMatrix();
        this.scene.popMatrix();

    }
    
    
    

}
