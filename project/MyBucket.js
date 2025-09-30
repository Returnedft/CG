import { CGFobject, CGFappearance } from '../lib/CGF.js';
import { MyCylinder } from './myCylinder.js';
import { MyCircle } from './MyCircle.js';

export class MyBucket extends CGFobject {
    constructor(scene) {
        super(scene);
        this.scene = scene;
        this.cylinder = new MyCylinder(scene, 30, 1, false, true);
        this.circle = new MyCircle(scene, 30);
        this.open = false;
        this.openTime = 0;

        this.waterAppearance = new CGFappearance(scene);
        this.waterAppearance.setAmbient(0.1, 0.5, 0.9, 1);
        this.waterAppearance.setDiffuse(0.2, 0.6, 1.0, 1);
        this.waterAppearance.setSpecular(0.1, 0.7, 1.0, 1);
        this.waterAppearance.setShininess(100);
    }
    openBucket() {
        if (!this.open) {
            this.open = true;
        }
    }

    update(t) {
        if (this.open && this.openTime == 0){
            this.openTime = t;
            console.log("oi");
        }
        else if (t - this.openTime > 3000 && this.openTime != 0){
            this.openTime = 0;
            this.open = false;
            console.log("oi2");
        }
    }
    display(full) {
        this.scene.pushMatrix()
        this.scene.scale(1,2,1);

        // Cylinder
        this.scene.pushMatrix();
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.cylinder.display();
        this.scene.popMatrix();

        // Bottom plate
        if (!this.open) {
            this.scene.pushMatrix();
            this.circle.display();
            this.scene.popMatrix();
        } else {
            this.scene.pushMatrix();
            this.scene.translate(0, -0.5, -1);
            this.scene.scale(1,0.5,1);
            this.scene.rotate(Math.PI/2, 1, 0, 0);
            this.circle.display();
            this.scene.popMatrix();
        }

        if (full){

            // Water
            this.scene.pushMatrix();
            this.scene.translate(0,0.9,0);
            this.waterAppearance.apply();
            this.circle.display();
            this.scene.popMatrix();
        }

        this.scene.popMatrix();

    }
}