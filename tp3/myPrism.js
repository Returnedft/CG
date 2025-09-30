import {CGFobject} from '../lib/CGF.js';
/**
* MyPrism
* @constructor
 * @param scene - Reference to MyScene object
 * @param slices - number of divisions around the Y axis
 * @param stacks - number of divisions along the Y axis
*/
export class MyPrism extends CGFobject {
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
        for(var i = 0; i < this.slices; i++){
            // All vertices have to be declared for a given face
            // even if they are shared with others, as the normals 
            // in each face will be different

            var sa=Math.sin(ang);
            var saa=Math.sin(ang+alphaAng);
            var ca=Math.cos(ang);
            var caa=Math.cos(ang+alphaAng);
            for (var k = 0; k < this.stacks; k++) {
                // Compute vertex positions
                let v1 = this.vertices.length / 3;
                this.vertices.push(ca, k*space, -sa);      // Bottom left
                this.vertices.push(caa, k*space, -saa);    // Bottom right
                this.vertices.push(ca, (k + 1)*space, -sa);  // Top left
                this.vertices.push(caa, (k + 1)*space, -saa); // Top right
    
                // Normal for the side face (facing outward)
                var normal = [Math.cos(ang + alphaAng / 2), 0, -Math.sin(ang + alphaAng / 2)];
    
                this.normals.push(...normal, ...normal, ...normal, ...normal);
                // v1 bottom left
                let v2 = v1 + 1; // v2 bottom right
                let v3 = v1 + 2; // v3 top left
                let v4 = v1 + 3; // v4 top right
    
                this.indices.push(v1, v2, v3);
                this.indices.push(v2, v4, v3);
            }
            ang+=alphaAng;
        }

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


