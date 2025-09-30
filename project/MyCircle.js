import { CGFobject } from '../lib/CGF.js';

export class MyCircle extends CGFobject {
    constructor(scene, slices = 30) {
        super(scene);
        this.slices = slices;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];

        this.vertices.push(0, 0, 0);
        this.normals.push(0, 1, 0);

        let angle = 0;
        const delta = 2 * Math.PI / this.slices;

        for (let i = 0; i <= this.slices; i++) {
            const x = Math.cos(angle);
            const z = Math.sin(angle);
            this.vertices.push(x, 0, z);
            this.normals.push(0, 1, 0);
            angle += delta;
        }

        for (let i = 1; i <= this.slices; i++) {
            this.indices.push(0, i, i + 1);
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}