import { CGFobject } from '../lib/CGF.js';

/**
 * MySphere
 * @constructor
 * @param scene - Reference to MyScene object
 * @param slices - Number of divisions around the Y axis (longitude)
 * @param stacks - Number of divisions from pole to pole (latitude)
 * @param inverted - To see the sphere from inside or from outside
 */
export class MySphere extends CGFobject {
    constructor(scene, slices, stacks, inverted = false) {
        super(scene);
        this.inverted = inverted;
        this.slices = slices || 32;
        this.stacks = stacks || 16;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        const radius = 1;
        const phiStep = Math.PI / this.stacks;
        const thetaStep = (2 * Math.PI) / this.slices;

        for (let stack = 0; stack <= this.stacks; stack++) {
            const phi = stack * phiStep;
            const y = Math.cos(phi) * radius;
            const sinPhi = Math.sin(phi);

            for (let slice = 0; slice <= this.slices; slice++) {
                const theta = slice * thetaStep;
                const x = sinPhi * Math.cos(theta) * radius;
                const z = sinPhi * Math.sin(theta) * radius;
                
                this.vertices.push(x, y, z);

                if (this.inverted){
                    this.normals.push(-x, -y, -z);
                }
                else{
                    this.normals.push(x, y, z);
                }

                const s = slice / this.slices;
                const t = stack / this.stacks;
                this.texCoords.push(s, t);
            }
        }

        for (let stack = 0; stack < this.stacks; stack++) {
            for (let slice = 0; slice < this.slices; slice++) {
                const first = (stack * (this.slices + 1)) + slice;
                const second = first + this.slices + 1;

                this.indices.push(first, second, first + 1);
                this.indices.push(first + 1, second, second + 1);
            }
        }


        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }


}
