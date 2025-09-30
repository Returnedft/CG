import {CGFobject, CGFappearance} from '../lib/CGF.js';
import { MyDiamond } from "./MyDiamond.js";
import { MyParallelogram } from "./MyParallelogram.js";
import { MyTriangle } from "./MyTriangle.js";
import { MyTriangleBig } from "./MyTriangleBig.js";
import { MyTriangleSmall } from "./MyTriangleSmall.js";
/**
 * MyTangram
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyTangram extends CGFobject {
    constructor(scene) {
        super(scene);
        this.diamond = new MyDiamond(scene);
        this.triangle = new MyTriangle(scene);
        this.parallelogram = new MyParallelogram(scene);
        this.triangleBig = new MyTriangleBig(scene,[1,0, 0.5, 0.5, 0, 0, 1,0, 0.5, 0.5, 0, 0]);
        this.triangleSmall = new MyTriangleSmall(scene, [0.25,0.75, 0.5, 0.5, 0.75, 0.75, 0.25,0.75, 0.5, 0.5, 0.75, 0.75] );
        this.triangleSmall2 = new MyTriangleSmall(scene, [0,0,0.25,0.25,0,0.5,0,0,0.25,0.25,0,0.5]);
        this.triangleBig2 = new MyTriangleBig(scene, [1,1, 0.5, 0.5, 1, 0, 1,1, 0.5, 0.5, 1, 0]);

        this.initMaterials();
    }

    initMaterials() {
        // Green
        this.green = new CGFappearance(this.scene);
        this.green.setAmbient(0, 1, 0, 1.0);
        this.green.setDiffuse(0, 1, 0, 1.0);
        this.green.setSpecular(0.8, 0.8, 0.8, 1);
        this.green.setShininess(10.0);

        // Pink
        this.pink = new CGFappearance(this.scene);
        this.pink.setAmbient(1, 0.6, 0.8, 1.0);
        this.pink.setDiffuse(1, 0.6, 0.8, 1);
        this.pink.setSpecular(0.8, 0.8, 0.8, 1);
        this.pink.setShininess(10.0);

        // Yellow
        this.yellow = new CGFappearance(this.scene);
        this.yellow.setAmbient(1, 1, 0, 1);
        this.yellow.setDiffuse(1, 1, 0, 1);
        this.yellow.setSpecular(0.8, 0.8, 0.8, 1);
        this.yellow.setShininess(10.0);

        // Blue
        this.blue = new CGFappearance(this.scene);
        this.blue.setAmbient(0, 0, 1, 1);
        this.blue.setDiffuse(0, 0, 1, 1);
        this.blue.setSpecular(0.8, 0.8, 0.8, 1);
        this.blue.setShininess(10.0);

        // Orange
        this.orange = new CGFappearance(this.scene);
        this.orange.setAmbient(1, 0.5, 0, 1);
        this.orange.setDiffuse(1, 0.5, 0, 1);
        this.orange.setSpecular(0.8, 0.8, 0.8, 1);
        this.orange.setShininess(10.0);

        // Red
        this.red = new CGFappearance(this.scene);
        this.red.setAmbient(1, 0, 0, 1);
        this.red.setDiffuse(1, 0, 0, 1);
        this.red.setSpecular(0.8, 0.8, 0.8, 1);
        this.red.setShininess(10.0);

        // Purple
        this.purple = new CGFappearance(this.scene);
        this.purple.setAmbient(0.5, 0, 0.5, 1);
        this.purple.setDiffuse(0.5, 0, 0.5, 1);
        this.purple.setSpecular(0.8, 0.8, 0.8, 1);
        this.purple.setShininess(10.0);

        this.texture = new CGFappearance(this.scene);
        this.texture.setAmbient(0.1, 0.1, 0.1, 1);
        this.texture.setDiffuse(0.9, 0.9, 0.9, 1);
        this.texture.setSpecular(0.1, 0.1, 0.1, 1);
        this.texture.setShininess(10.0);
        this.texture.loadTexture('images/tangram.png');
    }

    display() {
        // Custom Material for Diamond
        this.scene.pushMatrix();
        var matrix = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -2.9, 2, 0, 1];
        this.scene.multMatrix(matrix);
        this.texture.apply(); // Apply custom material
        this.diamond.display();
        this.scene.popMatrix();

        // Pink Triangle
        this.scene.pushMatrix();
        //this.pink.apply();
        this.texture.apply();
        this.scene.translate(-1.8, 0.95, 0);
        this.scene.rotate(Math.PI / 4.5, 0, 0, 1);
        this.triangle.display();
        this.scene.popMatrix();

        // Yellow Parallelogram
        this.scene.pushMatrix();
        //this.yellow.apply();
        this.texture.apply();
        this.scene.translate(-0.8, -1.94, 0);
        this.scene.rotate(Math.PI / 4.5, 0, 0, 1);
        this.scene.scale(-0.92, 1, 1);
        this.parallelogram.display();
        this.scene.popMatrix();

        // Blue Triangle
        this.scene.pushMatrix();
        //this.blue.apply();
        this.texture.apply();
        this.scene.translate(-0.24, -2, 0);
        this.scene.rotate(-Math.PI / 29, 0, 0, 1);
        this.triangleBig.display();
        this.scene.popMatrix();

        // Orange Triangle
        this.scene.pushMatrix();
        //this.orange.apply();
        this.texture.apply();
        this.scene.translate(-3.37, -0.94, 0);
        this.scene.rotate(-Math.PI / 1.9, 0, 0, 1);
        this.triangleBig2.display();
        this.scene.popMatrix();

        // Red Triangle
        this.scene.pushMatrix();
        //this.red.apply();
        this.texture.apply();
        this.scene.translate(-0.4, 1.82, 0);
        this.scene.rotate(Math.PI, 0, 0, 1);
        this.triangleSmall.display();
        this.scene.popMatrix();

        // Purple Triangle
        this.scene.pushMatrix();
        this.scene.translate(2, -2.22, 0);
        this.scene.rotate(Math.PI / 1.03, 0, 0, 1);
        this.texture.apply();
        //this.purple.apply();
        this.triangleSmall2.display();
        this.scene.popMatrix();
    }

    enableNormalViz() {
        this.diamond.enableNormalViz();
        this.triangle.enableNormalViz();
        this.triangleBig.enableNormalViz();
        this.triangleBig2.enableNormalViz();
        this.triangleSmall.enableNormalViz();
        this.triangleSmall2.enableNormalViz();
        this.parallelogram.enableNormalViz();
    }

    disableNormalViz() {
        this.diamond.disableNormalViz();
        this.triangle.disableNormalViz();
        this.triangleBig.disableNormalViz();
        this.triangleBig2.disableNormalViz();
        this.triangleSmall.disableNormalViz();
        this.triangleSmall2.disableNormalViz();
        this.parallelogram.disableNormalViz();
    }
    updateTexCoords(coords){
        this.diamond.updateTexCoords(coords);
    }
}