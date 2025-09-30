import { CGFinterface, dat } from '../lib/CGF.js';

/**
* MyInterface
* @constructor
*/
export class MyInterface extends CGFinterface {
    constructor() {
        super();
    }

    init(application) {
        // call CGFinterface init
        super.init(application);

        // init GUI. For more information on the methods, check:
        // https://github.com/dataarts/dat.gui/blob/master/API.md
        this.gui = new dat.GUI();
        this.gui.add(this.scene, 'speedFactor', 0.1, 3).name('Scale Factor');

        const buildingFolder = this.gui.addFolder('Building configuration');
        buildingFolder.add(this.scene, 'numberOfWindows', 1, 6, 1).onChange(this.scene.updateBuilding.bind(this.scene)).name('Windows');
        buildingFolder.add(this.scene, 'width', 10, 20, 1).onChange(this.scene.updateBuilding.bind(this.scene)).name('Width');
        buildingFolder.add(this.scene, 'floors', 1, 10, 1).onChange(this.scene.updateBuilding.bind(this.scene)).name('Floors');

        const forestFolder = this.gui.addFolder('Forest');
        forestFolder.add(this.scene, 'rowsForest', 1, 6, 1).onChange(this.scene.updateForest.bind(this.scene)).name('Rows');
        forestFolder.add(this.scene, 'colsForest', 1, 6, 1).onChange(this.scene.updateForest.bind(this.scene)).name('Columns');

        const fireFolder = this.gui.addFolder('Fire');
        fireFolder.add(this.scene, 'rowsFire', 1, 6, 1).onChange(this.scene.updateFire.bind(this.scene)).name('Rows');
        fireFolder.add(this.scene, 'colsFire', 1, 6, 1).onChange(this.scene.updateFire.bind(this.scene)).name('Columns');

        const cameraOptions = Object.keys(this.scene.cameraViews);
        this.gui.add(this.scene, 'selectedCamera', cameraOptions)
            .name('Camera View')
            .onChange(this.scene.updateCamera.bind(this.scene));
            
        this.initKeys();
        
        return true;
    }

    initKeys() {
        // create reference from the scene to the GUI
        this.scene.gui = this;

        // disable the processKeyboard function
        this.processKeyboard = function () { };

        // create a named array to store which keys are being pressed
        this.activeKeys = {};
    }
    processKeyDown(event) {
        // called when a key is pressed down
        // mark it as active in the array
        this.activeKeys[event.code] = true;
    };

    processKeyUp(event) {
        // called when a key is released, mark it as inactive in the array
        this.activeKeys[event.code] = false;
    };

    isKeyPressed(keyCode) {
        // returns true if a key is marked as pressed, false otherwise
        return this.activeKeys[keyCode] || false;
    }

}