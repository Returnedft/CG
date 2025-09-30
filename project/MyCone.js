import { CGFobject } from '../lib/CGF.js';

/**
 * MyCone
 * @constructor
 * @param scene - Reference to MyScene object
 * @param slices - number of divisions around the Y axis
 * @param stacks - number of divisions along the Y axis
 * @param incline
 * @param height
 * @param radius
 */
export class MyCone extends CGFobject {
    constructor(scene, slices, stacks, incline = [0, "x"], height = 1, radius = 1) {
        super(scene);
        this.slices = slices;
        this.radius = radius;
        this.stacks = stacks;
        this.height = height;
        this.incline = incline;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        const alphaAng = 2 * Math.PI / this.slices;
        let ang = 0;

        for (let i = 0; i < this.slices; i++) {
            const x = Math.cos(ang) * this.radius;
            const z = -Math.sin(ang) * this.radius;

            this.vertices.push(x, 0, z);
            this.normals.push(x, this.height / 2, z); // approximate normal pointing out from base to tip
            this.texCoords.push(i / this.slices, 0);
            this.indices.push(i, (i + 1) % this.slices, this.slices); // cone side triangle
            ang += alphaAng;
        }

        let tipX = 0, tipY = 0, tipZ = 0;
        const [angle, axis] = this.incline;
        const radians = angle * Math.PI / 180;

        if (axis === "x") {
            tipX = 0;
            tipY = Math.cos(radians) * this.height;
            tipZ = Math.sin(radians) * this.height;
        } else if (axis === "z") {
            tipX = Math.sin(radians) * this.height;
            tipY = Math.cos(radians) * this.height;
            tipZ = 0;
        } else {
            tipY = this.height;
        }

        this.vertices.push(-tipX, tipY, -tipZ);
        this.normals.push(-tipX, tipY, -tipZ);
        this.texCoords.push(0.5, 1);

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    /**
     * Called when user interacts with GUI to change object's complexity.
     * @param {integer} complexity - changes number of slices
     */
    updateBuffers(complexity) {
        this.slices = 3 + Math.round(9 * complexity); // 3 to 12
        this.initBuffers();
        this.initNormalVizBuffers();
    }
}
