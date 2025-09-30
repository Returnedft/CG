import {CGFobject} from '../lib/CGF.js';
/**
* MyPrism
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
            // All vertices have to be declared for a given face
            // even if they are shared with others, as the normals 
            // in each face will be different


            for (var k = 0; k <= this.slices; k++) {
                // Compute vertex positions
                this.vertices.push(Math.cos(ang), -Math.sin(ang), i*space);      // Bottom left
    
                // Normal for the side face (facing outward)
                var normal1 = [Math.cos(ang ),-Math.sin(ang), 0];
    
                this.normals.push(...normal1);

                ang+=alphaAng;
            }
            ang=0;
        }

        for(var i = 1; i < this.stacks+1; i++){
            // All vertices have to be declared for a given face
            // even if they are shared with others, as the normals 
            // in each face will be different


            for (var k = 0; k < this.slices; k++) {
                // Compute vertex positions
                let v2 = k+1;
                let v3 = (i*(this.slices+1))+k;
                let v4 = (i*(this.slices+1))+k+1;
                
                this.indices.push(v3, v2, k);
                this.indices.push(v3, v4, v2);
            }
            
        }
        console.log(this.vertices);
        console.log(this.indices);
        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
    /**
     * Called when user interacts with GUI to change object's complexity.
     * @param {integer} complexity - changes number of slices
     */
    updateBuffers(complexity){
        this.slices = 3 + Math.round(9 * complexity); //complexity varies 0-1, so slices varies 3-12

        // reinitialize buffers
        this.initBuffers();
        this.initNormalVizBuffers();
    }
}


