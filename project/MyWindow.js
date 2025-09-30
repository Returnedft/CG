import {CGFobject} from '../lib/CGF.js';
import { MyQuad } from './myQuad.js';
/**
 * MyWindow
 * @constructor
 * @param scene - Reference to MyScene object
 * @param texture - Texture used on the window
 */
export class MyWindow extends CGFobject {
    constructor(scene, texture) {
        super(scene);
        this.quad = new MyQuad(scene);
        this.texture = texture;
        this.initBuffers();
    }
    
    display(){
        this.texture.bind();
        this.scene.scale(0.6,0.6,0);
        this.quad.display();
        this.texture.unbind();
    }
}

