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
            // Frente (+Z)
            -0.5, -0.5,  0.5,  // 0
             0.5, -0.5,  0.5,  // 1
            -0.5,  0.5,  0.5,  // 2
             0.5,  0.5,  0.5,  // 3
        
            // Trás (-Z)
            -0.5, -0.5, -0.5,  // 4
             0.5, -0.5, -0.5,  // 5
            -0.5,  0.5, -0.5,  // 6
             0.5,  0.5, -0.5,  // 7
        
            // Cima (+Y)
            -0.5,  0.5,  0.5,  // 8
             0.5,  0.5,  0.5,  // 9
            -0.5,  0.5, -0.5,  // 10
             0.5,  0.5, -0.5,  // 11
        
            // Baixo (-Y)
            -0.5, -0.5,  0.5,  // 12
             0.5, -0.5,  0.5,  // 13
            -0.5, -0.5, -0.5,  // 14
             0.5, -0.5, -0.5,  // 15
        
            // Direita (+X)
             0.5, -0.5,  0.5,  // 16
             0.5,  0.5,  0.5,  // 17
             0.5, -0.5, -0.5,  // 18
             0.5,  0.5, -0.5,  // 19
        
            // Esquerda (-X)
            -0.5, -0.5,  0.5,  // 20
            -0.5,  0.5,  0.5,  // 21
            -0.5, -0.5, -0.5,  // 22
            -0.5,  0.5, -0.5   // 23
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

        this.normals = [
            // Frente (+Z)
            0,  0,  1,  0,  0,  1,  0,  0,  1,  0,  0,  1,
        
            // Trás (-Z)
            0,  0, -1,  0,  0, -1,  0,  0, -1,  0,  0, -1,
        
            // Cima (+Y)
            0,  1,  0,  0,  1,  0,  0,  1,  0,  0,  1,  0,
        
            // Baixo (-Y)
            0, -1,  0,  0, -1,  0,  0, -1,  0,  0, -1,  0,
        
            // Direita (+X)
            1,  0,  0,  1,  0,  0,  1,  0,  0,  1,  0,  0,
        
            // Esquerda (-X)
           -1,  0,  0, -1,  0,  0, -1,  0,  0, -1,  0,  0
        ];
        
        

        this.initGLBuffers();
    }
}

