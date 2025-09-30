import { CGFobject, CGFshader, CGFappearance } from '../lib/CGF.js';


/**
 * MyTriangle
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyTriangle extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }

    initBuffers() {
        const rows = 30; // Number of vertical layers
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        let index = 0;

        for (let row = 0; row <= rows; row++) {
            const t = row / rows;

            const y = -1 + t * 2; // from -1 (bottom) to 1 (top)
            const halfWidth = (1 - t); // goes from 1 to 0

            const cols = row; // number of vertices in this row
            for (let col = 0; col <= cols; col++) {
                const x = -halfWidth + 2 * halfWidth * (col / cols);
                this.vertices.push(x, y, 0);
                this.normals.push(0, 0, 1);
                this.texCoords.push((x + 1) / 2, (y + 1) / 2);
            }
        }

        // Create indices (two triangles per quad)
       for (let row = 0; row < rows; row++) {
            const startIdx = (row * (row + 1)) / 2;
            const nextStartIdx = ((row + 1) * (row + 2)) / 2;

            for (let col = 0; col < row + 1; col++) {
                const a = startIdx + col;
                const b = nextStartIdx + col;
                const c = nextStartIdx + col + 1;

                this.indices.push(a, b, c);

                if (col < row) {
                    const d = a + 1;
                    this.indices.push(a, c, d);
                }
            }
        }


        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}


