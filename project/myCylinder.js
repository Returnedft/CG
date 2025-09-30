import {CGFobject} from '../lib/CGF.js';
/**
* MyCylinder
* @constructor
 * @param scene - Reference to MyScene object
 * @param slices - number of divisions around the Y axis
 * @param stacks - number of divisions along the Y axis
*/
export class MyCylinder extends CGFobject {
    constructor(scene, slices, stacks) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.initBuffers();
    }
    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];

        var ang = 0;
        var alphaAng = 2*Math.PI/this.slices;
        var space = 1/this.stacks;
        for(var i = 0; i <= this.stacks; i++){

            for (var k = 0; k <= this.slices; k++) {
                this.vertices.push(Math.cos(ang), -Math.sin(ang), i*space);
    
                var normal1 = [Math.cos(ang ),-Math.sin(ang), 0];
    
                this.normals.push(...normal1);

                ang+=alphaAng;
            }
            ang=0;
        }

        for(var i = 1; i < this.stacks+1; i++){

            for (var k = 0; k < this.slices; k++) {
                let v2 = k+1;
                let v3 = (i*(this.slices+1))+k;
                let v4 = (i*(this.slices+1))+k+1;
                
                this.indices.push(v3, v2, k);
                this.indices.push(v3, v4, v2);
            }
            
        }
        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

}


