import { CGFobject, CGFappearance } from '../lib/CGF.js';
import { MySphere } from './MySphere.js';

/**
 * MyPanoram
 * @constructor
 * @param scene - Reference to MyScene object
 * @param texture - Reference to CGFtexture used in reverse sphere
 **/

export class MyPanoram extends CGFobject {
    constructor(scene, texture) {
        super(scene);
        this.sphere = new MySphere(scene, 64, 64, true);

        this.appearance = new CGFappearance(scene);
        this.appearance.setAmbient(0, 0, 0, 1);
        this.appearance.setDiffuse(0, 0, 0, 1);
        this.appearance.setSpecular(0, 0, 0, 1);
        this.appearance.setEmission(1, 1, 1, 1); // Full emissive
        this.appearance.setTexture(texture);
        this.appearance.setTextureWrap('REPEAT', 'REPEAT');

        this.position = [0, 0, 0];
    }

    display() {
        this.scene.pushMatrix();
        this.scene.translate(this.position[0], this.position[1], this.position[2]);
        this.scene.scale(400, 400, 400);
        this.scene.rotate(Math.PI / 2, 0, 1, 0);
        this.appearance.apply();
        this.sphere.display();
        this.scene.popMatrix();
    }

    setPosition(position) {
        this.position = position;
    }
}