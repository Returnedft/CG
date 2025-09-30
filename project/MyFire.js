import { CGFobject, CGFshader, CGFappearance } from '../lib/CGF.js';
import { MyTriangle } from './MyTriangle.js';

/**
 * MyFire
 * @constructor
 * @param scene - Reference to MyScene object 
 * @param rows - Number of rows of trees
 * @param columns - Number of columns of trees
 * @param textureFire - Texture of the fire in the forest
 **/
export class MyFire extends CGFobject {
    constructor(scene, rows, columns, [fireStartX, fireStartZ, fireEndX, fireEndZ], textureFire) {
        super(scene);
        this.rows = rows;
        this.columns = columns;
        this.textureFire = textureFire;

        this.matrix = [];
        this.position = [];
        this.scales = [];
        this.states = [];
        this.phases = [];
        this.fireXStart = fireStartX;
        this.fireZStart = fireStartZ;
        this.fireXEnd = fireEndX;
        this.fireZEnd = fireEndZ;

        this.appearance = new CGFappearance(scene);
        this.appearance.setAmbient(1,1,1,1);
        this.appearance.setDiffuse(1,1,1,1);
        this.appearance.setSpecular(0.6,0.6,0.8,1);
        this.appearance.setShininess(50);

        this.appearance.setTexture(this.textureFire);
        this.appearance.setTextureWrap('REPEAT', 'REPEAT');

        this.fireShader = new CGFshader(this.scene.gl, "shaders/fire.vert", "shaders/fire.frag");
        this.fireShader.setUniformsValues({ uSampler2: 1 });
        this.fireShader.setUniformsValues({ timeFactor: 0 });

        this.initFire();
    }
    update(t) {
        this.fireShader.setUniformsValues({ timeFactor: t / 10 % 100 });;
    }

    initFire() {
        let firePosX = 0;
        let firePosZ = 0;

        for (let i = 0; i < this.rows; i++) {
            let rowMatrix = [];
            let rowPos = [];
            let rowScales = [];
            let rowStates = [];
            let rowPhases = [];
            let rowAmplitudes = [];

            const offsetX = this.fireXStart + (Math.random()) * (this.fireXEnd - this.fireXStart) + 10;
            const offsetZ = this.fireZStart + (Math.random()) * (this.fireZEnd - this.fireZStart) + 10;

            firePosX = 0;
            for (let k = 0; k < this.columns; k++) {
                const fire = new MyTriangle(this.scene);
                const scaleX = 3 + Math.random() * 2;
                const scaleY = 5 + Math.random() * 3;
                const scaleZ = 1 + Math.random();

                rowMatrix.push(fire);
                rowPos.push({ x: offsetX + firePosX , z: offsetZ + firePosZ });
                rowScales.push({ scaleX, scaleY, scaleZ });
                rowStates.push(true);

                rowPhases.push(Math.random() * Math.PI * 2);
                rowAmplitudes.push(0.1 + Math.random() * 0.25); 

                firePosX += 4;
            }


            this.matrix.push(rowMatrix);
            this.position.push(rowPos);
            this.scales.push(rowScales);
            this.states.push(rowStates);
            this.phases.push(rowPhases);
            this.amplitudes = this.amplitudes || [];
            this.amplitudes.push(rowAmplitudes);
        }
    }

    extinguishFire(i) {
        this.matrix.splice(i, 1);
        this.position.splice(i, 1);
        this.scales.splice(i, 1);
        this.states.splice(i, 1);
        this.phases.splice(i, 1);
        this.amplitudes.splice(i, 1);
    }

    checkColisionWithWater(waterDroplets) {
        for (let droplet of waterDroplets) {
            this.checkColision(droplet);
        }
    }

    checkColision(droplet) {
        for (let i = 0; i < this.matrix.length; i++) {
            for (let k = 0; k < this.matrix[i].length; k++) {
                const { x, z } = this.position[i][k];
                if (Math.abs(droplet.x - x) < 3 && Math.abs(droplet.z - z) < 3 && Math.abs(droplet.y - 8) < 1) {
                    this.extinguishFire(i);
                    return;
                }
            }
        }
    }

    display() {

        this.scene.setActiveShader(this.fireShader);
        this.fireShader.bind(1);

        this.fireShader.setUniformsValues({ normScale: 1.0 });

        for (let i = 0; i < this.matrix.length; i++) {
            for (let k = 0; k < this.matrix[i].length; k++) {

                const fire = this.matrix[i][k];
                const { x, z } = this.position[i][k];
                const { scaleX, scaleY, scaleZ } = this.scales[i][k];
                const phase = this.phases[i][k];
                const amplitude = this.amplitudes[i][k];

                this.fireShader.setUniformsValues({ phase: phase, amplitude: amplitude });

                this.scene.pushMatrix();
                this.appearance.apply();
                this.scene.translate(x, 8, z);
                this.scene.scale(scaleX, scaleY, scaleZ);

                fire.display();

                this.scene.popMatrix();
            
            }
        }

        this.scene.setActiveShader(this.scene.defaultShader);
        this.fireShader.unbind(1);
    }
}
