import { CGFobject, CGFappearance, CGFtexture } from '../lib/CGF.js';
import { MyCone } from './MyCone.js';
import { MyCylinder } from './myCylinder.js';
import { MyUnitCube } from './MyUnitCube.js';
import { MySphere } from './MySphere.js';
import { MyBucket } from './MyBucket.js';

export class MyHeli extends CGFobject {
    constructor(scene, initialY) {
        super(scene);

        this.scale = 1;

        // Bucket
        this.bucketDropDistance = -1.2;
        this.bucketFull = false;

        // Position and rotation
        this.position = [0, 0, 0];
        this.orientation = 0;
        this.inclination = 0;
        this.initialY = initialY;

        // Speed
        this.speed = 0;
        this.velocity = [0, 0, 0];

        // State of the helix
        this.rotorSpeed = 0;
        this.rotorAngle = 0;
        this.lastUpdateTime = 0;

        // State
        this.aboveWater = false;
        this.returningToOrigin = false;
        this.resting = true;
        this.ascending = false;
        this.descending = false;
        this.cruiseAltitude = 10;

        // Objects
        this.bucket = new MyBucket(scene);
        this.cone = new MyCone(scene, 50, 1);
        this.stick = new MyUnitCube(scene);
        this.cylinder = new MyCylinder(scene, 50, 1);
        this.helice = new MyUnitCube(scene);
        this.sphere = new MySphere(scene, 64, 64, false);

        //Metal texture
        this.metalAppearance = new CGFappearance(scene);
        this.metalAppearance.setTexture(this.metalTexture);
        this.metalAppearance.setAmbient(0.3, 0.3, 0.3, 1);
        this.metalAppearance.setDiffuse(0.6, 0.6, 0.6, 1);
        this.metalAppearance.setSpecular(0.8, 0.8, 0.8, 1);
        this.metalAppearance.setShininess(100);

        //Red metal texture
        this.redMetalAppearance = new CGFappearance(scene);
        this.redMetalAppearance.setTexture(this.metalTexture);
        this.redMetalAppearance.setAmbient(0.3, 0.0, 0.0, 1);
        this.redMetalAppearance.setDiffuse(0.8, 0.0, 0.0, 1);
        this.redMetalAppearance.setSpecular(0.9, 0.3, 0.3, 1);
        this.redMetalAppearance.setShininess(100);

        // Window texture
        this.windowAppearance = new CGFappearance(scene);
        this.windowAppearance.setAmbient(0.4, 0.6, 0.8, 0.4);
        this.windowAppearance.setDiffuse(0.5, 0.7, 1.0, 0.4);
        this.windowAppearance.setSpecular(0.7, 0.9, 1.0, 0.4);
        this.windowAppearance.setShininess(100);

        // Bucket texture
        this.bucketAppearance = new CGFappearance(scene);
        this.bucketAppearance.setAmbient(0.5, 0.5, 0.5, 1.0);
        this.bucketAppearance.setDiffuse(0.5, 0.5, 0.5, 1.0);
        this.bucketAppearance.setSpecular(0.5, 0.5, 0.5, 1.0);
        this.bucketAppearance.setShininess(100);
        
        this.metalTexture = new CGFtexture(scene, 'textures/metal.jpg');
    }

    turn(v) {
        if (this.resting || this.ascending || this.descending || this.returningToOrigin || this.aboveWater) return;
        this.orientation += v;
        this.updateVelocityDirection();
    }

    accelerate(v) {
    if (this.resting || this.ascending || this.descending || this.returningToOrigin || this.aboveWater) return;
    
    if (v > 0 ) this.speed = Math.min(60, this.speed + v);
    else this.speed = Math.max(0, this.speed + v*2);

    if (v > 0){
        this.inclination = Math.min(1.6, this.inclination + 0.20);
    }else{
        if(this.speed > 0) this.inclination = Math.max(-1.6, this.inclination - 0.20);
    }
        this.updateVelocityDirection();
    }

    updateVelocityDirection() {
        this.velocity[0] = this.speed * Math.sin(this.orientation);
        this.velocity[2] = this.speed * Math.cos(this.orientation);
    }

    resetHeli() {
        this.position = [0, 0, 0];
        this.orientation = 0;
        this.velocity = [0, 0, 0];
        this.speed = 0;
        this.inclination = 0;
        this.bucketFull = false;
        this.resting = true;
        this.ascending = false;
        this.descending = false;
        this.returningToOrigin = false;
        this.aboveWater = false;
        this.rotorSpeed = 0;
        this.rotorAngle = 0;
        this.bucketDropDistance = -1.2;
    }

    moveUp() {
        if (this.descending) return;
        if (this.resting) {
            this.resting = false;
            this.ascending = true;
        }else if (this.aboveWater){
            this.ascending = true;
        }
    }

    moveDown() {
        if (this.resting || this.ascending ) {
            return;
        } else if ( (this.position[0] + 90)**2 + (this.position[2] -110) ** 2 < 25**2){
            if (this.speed == 0){
                this.descending = true;
                this.aboveWater = true;
            }
        } else if ((this.position[0] !== 0 || this.position[2] !== 0) && !this.returningToOrigin && !this.bucketFull) {
            this.returningToOrigin = true;
            this.orientation %= Math.PI*2;
        } else if (this.position[0] === 0 && this.position[2] === 0 && !this.bucketFull) {
            this.descending = true;
            this.resting = false;
            this.orientation %= Math.PI*2;
        } 
    }

    openBucket(){
        if (this.descending || this.ascending || this.returningToOrigin || this.resting) return false;
        if (this.bucketFull){
            this.bucket.openBucket();
            this.bucketFull = false;
            return true;
        }
        return false;
    }

    update(t, speedFactor) {
        if (this.lastUpdateTime === 0) {
            this.lastUpdateTime = t;
            return;
        }
        this.bucket.update(t);
        const deltaT = (t - this.lastUpdateTime) / 1000.0;
        if (this.inclination > 0){
            this.inclination = Math.max(0, this.inclination - 0.10);
        } else if (this.inclination < 0){
            this.inclination = Math.min(0, this.inclination + 0.10);
        }
        this.lastUpdateTime = t;

        // Speed of the helix
        if ((!this.resting && !this.descending)) {
            this.rotorSpeed = Math.min(this.rotorSpeed + deltaT * 2, 15);
        } else if ((this.descending && !this.aboveWater && this.orientation == 0) || (!this.ascending && this.resting)) {
            this.rotorSpeed = Math.max(this.rotorSpeed - deltaT * 2, 0);
        }

        this.rotorAngle += this.rotorSpeed * deltaT;

        // Up
        if (this.ascending && this.aboveWater){
            this.position[1] += deltaT * 10;
            if(this.position[1] >= 10){
                this.position[1] = 10;
                this.ascending = false;
                this.aboveWater = false;
            }
        }
        else if (this.ascending && this.rotorSpeed > 5) {
            this.position[1] += deltaT * 2;
            if (this.position[1] > 5) {
                this.bucketDropDistance = Math.min(this.bucketDropDistance + deltaT * 4, 4);
            }
            if (this.position[1] >= this.cruiseAltitude) {
                this.position[1] = this.cruiseAltitude;
                this.ascending = false;
            }
        }
        // Down
        else if (this.descending) {
            if (this.aboveWater){
                this.position[1] -= deltaT * 10;
                if (this.position[1] <= - this.initialY/this.scale + 2){
                    this.position[1] = - this.initialY/this.scale + 2;
                    this.descending = false;
                    this.bucketFull = true;
                }
            }
            else {
                const targetAngle = 0;
                let angleDiff = targetAngle - this.orientation;
                angleDiff = ((angleDiff + Math.PI) % (2 * Math.PI)) - Math.PI;

                if (Math.abs(angleDiff) >= 0.03) {
                    this.orientation += Math.sign(angleDiff) * 0.03;
                } else {
                    this.orientation = 0;

                    this.position[1] -= deltaT * 2;

                    if (this.position[1] < 9) {
                        this.bucketDropDistance = Math.max(this.bucketDropDistance - deltaT * 3, -1.2);
                    }

                    if (this.position[1] <= 0) {
                        this.position[1] = 0;
                        this.velocity = [0, 0, 0];

                        if (this.rotorSpeed <= 0) {
                            this.descending = false;
                            this.resting = true;
                            this.bucketFull = false;
                            this.rotorSpeed = 0;
                            this.speed = 0;
                        }
                    }
                }
            }
        }

        else if (this.returningToOrigin) {
            const [x, y, z] = this.position;
            const distance = Math.sqrt(x * x + z * z);
            if (distance > 0.5){
                const dx = -x;
                const dz = -z;
                const targetAngle = Math.atan2(dx, dz);
                let angleDiff = targetAngle - this.orientation;
                angleDiff = ((angleDiff + Math.PI) % (2 * Math.PI)) - Math.PI;
                if (Math.abs(angleDiff) >= 0.03) {
                    this.orientation += Math.sign(angleDiff) * 0.03;
                    this.updateVelocityDirection();
                } else {
                    this.speed = 1.0;
                    this.updateVelocityDirection();
                    this.position[0] += this.velocity[0];
                    this.position[2] += this.velocity[2];
                } 
            }else {
                this.position[0] = 0;
                this.position[2] = 0;

                this.returningToOrigin = false;
                this.descending = true;
            }
        }

        // Movement
        else if (!this.resting) {
            this.position[0] += this.velocity[0] * deltaT * speedFactor;
            this.position[2] += this.velocity[2] * deltaT * speedFactor;
        }
    }

    moved() {
        this.scene.scale(this.scale,this.scale,this.scale);
        this.scene.translate(this.position[0], this.position[1] + this.initialY/this.scale + 3.95, this.position[2]-4);
        this.scene.rotate(this.orientation, 0, 1, 0);
        this.scene.rotate(this.inclination / 8, 1, 0, 0);
    }

    bucketPosition(){
        return [this.position[0] + 3.5 * Math.sin(this.orientation), this.position[1] + (this.initialY / this.scale) - this.bucketDropDistance - 0.05, this.position[2] - 4 + 3.5 * Math.cos(this.orientation)];
    }

    display() {
        this.scene.pushMatrix();
        this.moved();
        this.redMetalAppearance.apply();
        // Back part of the heli
        this.scene.pushMatrix();
        this.scene.rotate(-Math.PI/2,1,0,0);
        this.scene.scale(1.5, 9, 1.25);
        this.cone.display();
        this.scene.popMatrix();
        
        // BackSticks
        this.scene.pushMatrix();
        this.scene.translate(0,1,-6.2);
        this.scene.rotate(14.4*Math.PI/16,1,0,0);
        this.scene.scale(0.5, 2.5, 1);
        this.stick.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0,-0.8,-6);
        this.scene.rotate(1.6*Math.PI/16,1,0,0);
        this.scene.scale(0.65, 2, 1);
        this.stick.display();
        this.scene.popMatrix();

        // Cabin
        this.scene.pushMatrix();
        this.scene.translate(0,0,3.5);
        this.scene.scale(3, 3, 5);
        this.sphere.display();
        this.scene.popMatrix();

        this.metalAppearance.apply();
        // Object that holds the helixes
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        this.scene.translate(0, 3.5, -3.6);
        this.scene.scale(0.5, 0.5, 3);
        this.cylinder.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        this.scene.translate(0, 3.5, -3.6);
        this.scene.scale(0.5, 0.5, 0.5);
        this.sphere.display();
        this.scene.popMatrix();

        // Helixes
        this.scene.pushMatrix();
        this.scene.translate(0,3.5,3.5);

        this.scene.pushMatrix();
        this.scene.rotate(this.rotorAngle, 0, 1, 0);
        this.scene.scale(0.5, 0.2, 20);
        this.helice.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.rotate(this.rotorAngle + Math.PI / 2, 0, 1, 0);
        this.scene.scale(0.5, 0.2, 20);
        this.helice.display();
        this.scene.popMatrix();

        this.scene.popMatrix(); 

        // Sticks
        this.scene.pushMatrix();
        this.scene.translate(0,-1.2,3.5);

        // Left Sticks
        this.scene.pushMatrix();
        this.scene.rotate(-Math.PI / 4, 0, 0, 1);
        this.scene.translate(2, 0, -0.5);
        this.scene.scale(3.2, 0.2, 0.2);
        this.stick.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.rotate(-Math.PI / 4, 0, 0, 1);
        this.scene.translate(2, 0, 2);
        this.scene.scale(3.2, 0.2, 0.2);
        this.stick.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.rotate(Math.PI / 2, 0, 1, 0);
        this.scene.translate(-0.75, -2.6, 2.6);
        this.scene.scale(4, 0.2, 0.2);
        this.stick.display();
        this.scene.popMatrix();

        // Right Sticks
        this.scene.pushMatrix();
        this.scene.rotate(- 3* Math.PI / 4, 0, 0, 1);
        this.scene.translate(2, 0, -0.5);
        this.scene.scale(3.2, 0.2, 0.2);
        this.stick.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.rotate(- 3*Math.PI / 4, 0, 0, 1);
        this.scene.translate(2, 0, 2);
        this.scene.scale(3.2, 0.2, 0.2);
        this.stick.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.rotate(3 * Math.PI / 2, 0, 1, 0);
        this.scene.translate(0.75, -2.6, 2.6);
        this.scene.scale(4, 0.2, 0.2);
        this.stick.display();
        this.scene.popMatrix();
        this.scene.popMatrix();

        // Windows
        this.scene.pushMatrix();
        this.scene.translate(0, 0.2, 5.6);
        this.scene.rotate(-Math.PI/8, 1, 0, 0);
        this.scene.scale(2.5 , 2.2, 3);
        this.windowAppearance.apply();
        this.sphere.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(-2.6, 0, 4.4);
        this.scene.rotate(-6.5*Math.PI/16, 0, 1, 0);
        this.scene.scale(1.2, 1.5, 0.7);
        this.sphere.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(2.6, 0, 4.4);
        this.scene.rotate(6.5*Math.PI/16, 0, 1, 0);
        this.scene.scale(1.2, 1.5, 0.7);
        this.sphere.display();
        this.scene.popMatrix();
        
        if (this.position[1] > 5 || this.aboveWater) {
            this.bucketAppearance.apply();

            // Ropes
            this.scene.pushMatrix();
            this.scene.translate(0.98, -this.bucketDropDistance -1, 3.5);
            this.scene.scale(0.02,5,0.02);
            this.stick.display();
            this.scene.popMatrix();

            this.scene.pushMatrix();
            this.scene.translate(-0.98, -this.bucketDropDistance -1, 3.5);
            this.scene.scale(0.02,5,0.02);
            this.stick.display();
            this.scene.popMatrix();

            //Bucket
            this.scene.pushMatrix();
            this.scene.translate(0, -this.bucketDropDistance - 4, 3.5);
            this.bucket.display(this.bucketFull);
            this.scene.popMatrix();

        }

        this.scene.popMatrix();
    }

}
