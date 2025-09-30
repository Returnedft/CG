import { CGFobject } from '../lib/CGF.js';

/**
 * MyLakeShape
 * @constructor
 * @param scene - Reference to MyScene object 
 * @param points - Array of [x, y] pairs defining the lake outline (in counter-clockwise order)
 **/
export class MyLakeShape extends CGFobject {
    constructor(scene, points) {
        super(scene);

        // Center vertex
        this.vertices = [0, 0, 0];
        this.normals = [0, 0, 1];
        this.texCoords = [0.5, 0.5];

        // Add outline vertices
        for (let i = 0; i < points.length; ++i) {
            const [x, y] = points[i];
            this.vertices.push(x, y, 0);
            this.normals.push(0, 0, 1);
            // Map x/y from [-radius, radius] to [0,1] for texture coords
            this.texCoords.push(0.5 + x / 2, 0.5 + y / 2);
        }

        // Triangulate: fan from center
        this.indices = [];
        for (let i = 1; i <= points.length; ++i) {
            let next = i + 1 > points.length ? 1 : i + 1;
            this.indices.push(0, i, next);
        }

        this.initGLBuffers();
    }
}