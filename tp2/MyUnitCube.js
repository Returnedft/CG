import {CGFobject} from '../lib/CGF.js';
/**
 * MyUnitCube
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCube extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [
            // Front face
            -0.5, -0.5,  0.5, // 0 - Bottom Left Front
             0.5, -0.5,  0.5, // 1 - Bottom Right Front
            -0.5,  0.5,  0.5, // 2 - Top Left Front
             0.5,  0.5,  0.5, // 3 - Top Right Front
            
            // Back face
            -0.5, -0.5, -0.5, // 4 - Bottom Left Back
             0.5, -0.5, -0.5, // 5 - Bottom Right Back
            -0.5,  0.5, -0.5, // 6 - Top Left Back
             0.5,  0.5, -0.5  // 7 - Top Right Back
        ];
        

        //Counter-clockwise reference of vertices
        this.indices = [
            // Front face
            0, 1, 2,
            1, 3, 2,
        
            // Back face
            4, 6, 5,
            5, 6, 7,
        
            // Left face
            0, 2, 4,
            4, 2, 6,
        
            // Right face
            1, 5, 3,
            5, 7, 3,
        
            // Top face
            2, 3, 6,
            3, 7, 6,
        
            // Bottom face
            0, 4, 1,
            1, 4, 5
        ];
        
        

        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;

        this.normals = [0,0,1,0,0,1,0,0,1,0,0,1];

        this.initGLBuffers();
    }
}

