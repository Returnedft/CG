import { CGFobject, CGFappearance } from '../lib/CGF.js';
import { MySphere } from './MySphere.js';

export class MyWaterDrop extends CGFobject {
    constructor(scene) {
        super(scene);
        this.scene = scene;

        this.droplets = [];

        // Appearance
        this.waterAppearance = new CGFappearance(scene);
        this.waterAppearance.setAmbient(0.1, 0.5, 0.9, 1);
        this.waterAppearance.setDiffuse(0.2, 0.6, 1.0, 1);
        this.waterAppearance.setSpecular(0.1, 0.7, 1.0, 1);
        this.waterAppearance.setShininess(100);

        this.sphere = new MySphere(scene, 10, 10);
    }

    dropAll(count = 500, position) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * 2 * Math.PI;
            const radius = Math.random();
            const height = Math.random();

            const x = position[0] + Math.cos(angle) * radius;
            const z = position[2] + Math.sin(angle) * radius;
            const y = position[1] - 2.5 * height;

            const vy = - Math.random() * 0.2;
            const vx = (Math.random() - 0.5) * 0.07;
            const vz = (Math.random() - 0.5) * 0.07;

            this.droplets.push({
                x: x,
                y: y,
                z: z,
                vx: vx,
                vy: vy,
                vz: vz
            });
        }
    }

    update(t) {
        const gravity = 0.02;
        const groundLevel = 0;
        let droplets_updated = [];

        for (let drop of this.droplets) {
            if (drop.y > groundLevel) {
                drop.vy -= gravity;
                drop.y += drop.vy;
                drop.x += drop.vx;
                drop.z += drop.vz;

                if (drop.y < groundLevel) {
                    drop.y = groundLevel;
                    drop.vy = 0;
                } else {
                    droplets_updated.push(drop);
                }
            }
        }

        this.droplets = droplets_updated;
    }

    getPosition(droplet) {
        return [droplet.x, droplet.y, droplet.z];
    }

    display() {
        this.waterAppearance.apply();

        for (let drop of this.droplets) {
            this.scene.pushMatrix();
            this.scene.scale(0.2, 0.2, 0.2);
            this.scene.translate(drop.x * 5, drop.y * 5, drop.z * 5);
            this.sphere.display();
            this.scene.popMatrix();
        }
    }
}
