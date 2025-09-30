import { CGFappearance, CGFobject, CGFshader } from '../lib/CGF.js';
import { MyLakeShape } from './MyLakeShape.js';

/**
 * MyLake
 * @constructor
 * @param scene - Reference to MyScene object 
 * @param textureLake - Texture of the lake in the forest
 **/
export class MyLake extends CGFobject {
    constructor(scene, textureLake) {
        super(scene);
        this.textureLake = textureLake;

        this.lakePoints = [
            [1.5, 0.5],
            [1.2, 1.5],
            [0, 2],
            [-1.3, 1.2],
            [-1.7, 0],
            [-1.2, -1.2],
            [0, -1.5],
            [1.2, -1.2]
        ];

        this.water = new MyLakeShape(scene, this.lakePoints);

        this.appearance = new CGFappearance(scene);
        this.appearance.setAmbient(1,1,1,1);
        this.appearance.setDiffuse(1,1,1,1);
        this.appearance.setSpecular(0.6,0.6,0.8,1);
        this.appearance.setShininess(50);

        this.appearance.setTexture(this.textureLake);
        this.appearance.setTextureWrap('REPEAT', 'REPEAT');

        this.shader = new CGFshader(scene.gl, "shaders/water.vert", "shaders/water.frag");
        this.shader.setUniformsValues({ waterMap: 1 });
    }

    update(t) {
        this.shader.setUniformsValues({ timeFactor: t / 10000 % 100 });
    }

    display(){
        this.scene.setActiveShader(this.shader); 
        this.scene.pushMatrix();
        this.appearance.apply();
        this.scene.translate(-90,0.1,70);
        this.scene.scale(30,30,30);
        this.scene.rotate(-Math.PI/2, 1, 0, 0);
        this.water.display();
        this.scene.popMatrix();
        this.scene.setActiveShader(this.scene.defaultShader);
        
    }
}
