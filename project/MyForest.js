import { CGFobject } from '../lib/CGF.js';
import { MyTree} from './MyTree.js';

/**
 * MyForest
 * @constructor
 * @param scene - Reference to MyScene object 
 * @param rows - Number of rows of trees
 * @param columns - Number of columns of trees
 * @param textureTrunk
 * @param textureCanopy
 **/

export class MyForest extends CGFobject {
    constructor(scene, rows, columns, textureTrunk, textureCanopy) {
        super(scene);
        this.rows = rows;
        this.columns = columns;

        this.textureTrunk = textureTrunk;
        this.textureCanopy = textureCanopy;

        this.forestXStart = Infinity;
        this.forestZStart = Infinity;
        this.forestXEnd = -Infinity;
        this.forestZEnd = -Infinity;

        this.matrix = [];
        this.initForest();
    }

    initForest() {

        this.offsets = [];

        this.florestPosX = 0;
        this.florestPosZ = 0;

        for (var i = 0; i < this.rows ; i++){
            this.rowMatrix = [];
            this.rowOffsets = [];
            for (var k = 0; k < this.columns ; k++){

                this.incline = Math.floor(Math.random() * 10);
                this.direction = Math.floor(Math.random());
                this.radius = 2 + Math.floor(Math.random() * 2);
                this.height = 15 + Math.floor(Math.random() * 10);

                this.r = Math.floor(Math.random() * 127);
                this.g = 128 + Math.floor(Math.random() * 127);
                this.b = Math.floor(Math.random() * 127);

                let offsetX = (Math.random() - 0.5) * 4 + this.florestPosX; 
                let offsetZ = (Math.random() - 0.5) * 4 + this.florestPosZ;

                if (this.forestXStart > offsetX) this.forestXStart = offsetX;
                if (this.forestXEnd < offsetX) this.forestXEnd = offsetX;
                if (this.forestZStart > offsetZ) this.forestZStart = offsetZ;
                if (this.forestZEnd < offsetZ) this.forestZEnd = offsetZ;

                this.tree = new MyTree(this.scene, [this.incline, this.direction > 0 ? "x" : "z"], this.radius, this.height, [this.r,this.g,this.b], this.textureTrunk, this.textureCanopy);
                
                this.rowMatrix.push(this.tree);
                this.rowOffsets.push({offsetX, offsetZ});

                this.florestPosX += 20;
            }

            this.florestPosZ += 20;
            this.florestPosX = 0;



            this.matrix.push(this.rowMatrix);
            this.offsets.push(this.rowOffsets);

        }
        

    }

    display() {
        for (var i = 0; i < this.rows ; i++){
            for (var k = 0; k < this.columns ; k++){

                this.currentTree = this.matrix[i][k];
                let {offsetX, offsetZ} = this.offsets[i][k];
                //Draw Part
                this.scene.pushMatrix();
                this.scene.translate(offsetX, 0, offsetZ);
                this.currentTree.display();
                this.scene.popMatrix();


            }

        }
    }
    
}
