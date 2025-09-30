import {CGFobject} from '../lib/CGF.js';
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
        this.triangleBig = new MyTriangleBig(scene);
        this.triangleSmall = new MyTriangleSmall(scene);
        this.triangleSmall2 = new MyTriangleSmall(scene);
        this.triangleBig2 = new MyTriangleBig(scene);
    }

    display(){

        // Diamond (Green)
        this.scene.pushMatrix();
        this.scene.setDiffuse(0, 1, 0, 1); // Green
        var matrix2 = [1,0,0,0, 0,1,0,0, 0,0,1,0, -2.9,2,0,1];
        this.scene.multMatrix(matrix2);
        this.diamond.display();
        this.scene.popMatrix();
    
        // Pink Triangle
        this.scene.pushMatrix();
        this.scene.setDiffuse(1, 0.6, 0.8, 1); // Pink
        var matrix2 = [1,0,0,0, 0,1,0,0, 0,0,1,0, -1.8,0.95,0,1];
        this.scene.multMatrix(matrix2);
        this.scene.rotate(Math.PI / 4.5, 0, 0, 1);
        this.triangle.display();
        this.scene.popMatrix();
    
        // Parallelogram (Yellow)
        this.scene.pushMatrix();
        this.scene.setDiffuse(1, 1, 0, 1); // Yellow
        var matrix2 = [1,0,0,0, 0,1,0,0, 0,0,1,0, -0.8,-1.94,0,1];
        this.scene.multMatrix(matrix2);
        this.scene.rotate(Math.PI/4.5,0,0,1);
        this.scene.scale(-0.92,1,1);
        this.parallelogram.display();
        this.scene.popMatrix();
    
        // Blue Triangle
        this.scene.pushMatrix();
        this.scene.setDiffuse(0, 0, 1, 1); // Blue
        var matrix2 = [1,0,0,0, 0,1,0,0, 0,0,1,0, -0.24,-2,0,1];
        this.scene.multMatrix(matrix2);
        this.scene.rotate(-Math.PI/29,0,0,1);
        this.triangleBig.display();
        this.scene.popMatrix();
    
        // Orange Triangle
        this.scene.pushMatrix();
        this.scene.setDiffuse(1, 0.5, 0, 1); // Orange
        var matrix2 = [1,0,0,0, 0,1,0,0, 0,0,1,0, -3.37,-0.94,0,1];
        this.scene.multMatrix(matrix2);
        this.scene.rotate(-Math.PI/1.9,0,0,1);
        this.triangleBig2.display();
        this.scene.popMatrix();
    
        // Red Triangle
        this.scene.pushMatrix();
        this.scene.setDiffuse(1, 0, 0, 1); // Red
        var matrix2 = [1,0,0,0, 0,1,0,0, 0,0,1,0, -0.4,1.82,0,1];
        this.scene.multMatrix(matrix2);
        this.scene.rotate(Math.PI,0,0,1);
        this.triangleSmall.display();
        this.scene.popMatrix();
    
        // Purple Triangle
        this.scene.pushMatrix();
        this.scene.setDiffuse(0.5, 0, 0.5, 1); // Purple
        var matrix2 = [1,0,0,0, 0,1,0,0, 0,0,1,0, 2,-2.22,0,1];
        this.scene.multMatrix(matrix2);
        this.scene.rotate(Math.PI/1.03,0,0,1);
        this.triangleSmall2.display();
        this.scene.popMatrix();
    }
}