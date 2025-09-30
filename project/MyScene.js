import { CGFscene, CGFcamera, CGFaxis, CGFtexture, CGFappearance } from "../lib/CGF.js";
import { MyBuilding } from "./MyBuilding.js";
import { MyPanoram } from "./MyPanoram.js";
import { MyPlane } from "./MyPlane.js";                                                                      
import { MyTree } from "./MyTree.js";
import { MyHeli } from "./MyHeli.js";
import { MyForest } from "./MyForest.js";
import { MyFire } from "./MyFire.js";
import { MyLake } from "./MyLake.js";
import { MyWaterDrop } from "./MyWaterDrop.js"; // ✅ Include WaterDrop system

export class MyScene extends CGFscene {
  constructor() {
    super();
  }

  init(application) {
    super.init(application);

    this.initCameras();
    this.initLights();

    this.gl.clearColor(0, 0, 0, 1.0);
    this.gl.clearDepth(100.0);
    this.gl.enable(this.gl.DEPTH_TEST);
    this.gl.depthFunc(this.gl.LEQUAL);
    this.gl.enable(this.gl.BLEND);
    this.gl.blendFunc(this.gl.SRC_ALPHA, this.gl.ONE_MINUS_SRC_ALPHA);
    this.enableTextures(true);

    this.setUpdatePeriod(50);

    // Scene objects
    this.floors = 5;
    this.width = 12;
    this.numberOfWindows = 2;
    this.rowsForest = 5;
    this.colsForest = 4;
    this.rowsFire = 3;
    this.colsFire = 3;
    this.plane = new MyPlane(this, 64);
    this.panorama = new MyPanoram(this, new CGFtexture(this, 'textures/panorama.jpg'));
    this.earth = new CGFtexture(this, 'textures/earth.jpg');
    this.grass = new CGFtexture(this, 'textures/grass.jpg');
    this.window = new CGFtexture(this, 'textures/window.jpg');
    this.building = new MyBuilding(this, this.width, this.floors, this.numberOfWindows, this.window, [0.4, 0.4, 0.4]);
    this.trunk = new CGFtexture(this, 'textures/trunk.jpg');
    this.canopy = new CGFtexture(this, 'textures/canopy.jpg');
    this.flame = new CGFtexture(this, 'textures/flame.jpg');
    this.water = new CGFtexture(this, 'textures/waterTex.jpg');
    this.forest = new MyForest(this, this.rowsForest, this.colsForest, this.trunk, this.canopy);
    this.fire = new MyFire(this, this.rowsFire, this.colsFire, [this.forest.forestXStart, this.forest.forestZStart, this.forest.forestXEnd, this.forest.forestZEnd], this.flame);
    this.lake = new MyLake(this, this.water);
    this.heli = new MyHeli(this, (1.5 + this.floors) * 10);
    this.waterDropSystem = new MyWaterDrop(this);
    this.speedFactor = 1;

    this.alreadyDropped = false;
  }

  initLights() {
    this.lights[0].setPosition(200, 200, 200, 1);
    this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.lights[0].enable();
    this.lights[0].update();
  }

  initCameras() {
      this.cameraViews = {
          'default': new CGFcamera(
              0.9,
              0.1,
              1000,
              vec3.fromValues(0, 180, 250),
              vec3.fromValues(0, 30, 0)
          ),
          'top View': new CGFcamera(
              0.9,
              0.1,
              1000,
              vec3.fromValues(0, 320, 70),
              vec3.fromValues(0, 0, 20)
          )
      };

      this.selectedCamera = 'default';
      this.camera = this.cameraViews[this.selectedCamera];
  }

  checkKeys() {
    var text = "Keys pressed: ";
    var keysPressed = false;

    if (this.gui.isKeyPressed("KeyW")) {
      this.heli.accelerate(0.05 * this.speedFactor);
      text += " W ";
      keysPressed = true;
    }

    if (this.gui.isKeyPressed("KeyS")) {
      this.heli.accelerate(-0.1 * this.speedFactor);
      text += " S ";
      keysPressed = true;
    }

    if (this.gui.isKeyPressed("KeyA")) {
      this.heli.turn(0.03 * this.speedFactor);
      text += " A ";
      keysPressed = true;
    }

    if (this.gui.isKeyPressed("KeyD")) {
      this.heli.turn(-0.03 * this.speedFactor);
      text += " D ";
      keysPressed = true;
    }

    if (this.gui.isKeyPressed("KeyR")) {
      this.heli.resetHeli();
      text += " R ";
      keysPressed = true;
    }

    if (this.gui.isKeyPressed("KeyP")) {
      this.heli.moveUp(this.speedFactor);
      text += " P ";
      keysPressed = true;
    }

    if (this.gui.isKeyPressed("KeyL")) {
      this.heli.moveDown(this.speedFactor);
      text += " L ";
      keysPressed = true;
    }

    if (this.gui.isKeyPressed("KeyO") && !this.alreadyDropped) {
      if (this.heli.openBucket()) {
        let position = this.heli.bucketPosition();
        position[2] -= 40;
        this.waterDropSystem.dropAll(500, position);
        this.alreadyDropped = true;
      }
      text += " O ";
      keysPressed = true;
    } else if (!this.gui.isKeyPressed("KeyO")) {
      this.alreadyDropped = false;
    }

    if (keysPressed)
      console.log(text);
  }

  update(t) {
    this.checkKeys();
    this.heli.update(t, this.speedFactor);
    this.lake.update(t);
    this.fire.update(t);
    this.waterDropSystem.update(t);
    this.fire.checkColisionWithWater(this.waterDropSystem.droplets);

    let heliState = "normal";
    if (this.heli.descending && !this.heli.aboveWater) {
      heliState = "descending";
    } else if (this.heli.ascending && !this.heli.aboveWater) {
      heliState = "ascending";
    }

    this.building.update(t, heliState);
  }

  updateForest() {
    this.forest = new MyForest(this, this.rowsForest, this.colsForest, this.trunk, this.canopy);
    this.fire = new MyFire(this, this.rowsFire, this.colsFire, [this.forest.forestXStart, this.forest.forestZStart, this.forest.forestXEnd, this.forest.forestZEnd], this.flame);
  }
  
  updateFire() {
    this.fire = new MyFire(this, this.rowsFire, this.colsFire, [this.forest.forestXStart, this.forest.forestZStart, this.forest.forestXEnd, this.forest.forestZEnd], this.flame);
  }

  updateBuilding(){
    this.building = new MyBuilding(this, this.width, this.floors, this.numberOfWindows, this.window, [0.4, 0.4, 0.4]);
    this.heli = new MyHeli(this, (1.5 + this.floors) * 10);
  }

  updateCamera() {
    this.camera = this.cameraViews[this.selectedCamera];
  }

  resetScene(){
    this.plane = new MyPlane(this, 64);
    this.panorama = new MyPanoram(this, new CGFtexture(this, 'textures/panorama.jpg'));
    this.earth = new CGFtexture(this, 'textures/earth.jpg');
    this.grass = new CGFtexture(this, 'textures/grass.jpg');
    this.window = new CGFtexture(this, 'textures/window.jpg');
    this.building = new MyBuilding(this, this.width, this.floors, this.numberOfWindows, this.window, [0.4, 0.4, 0.4]);
    this.trunk = new CGFtexture(this, 'textures/trunk.jpg');
    this.canopy = new CGFtexture(this, 'textures/canopy.jpg');
    this.flame = new CGFtexture(this, 'textures/flame.jpg');
    this.water = new CGFtexture(this, 'textures/waterTex.jpg');
    this.forest = new MyForest(this, this.rowsForest, this.colsForest, this.trunk, this.canopy);
    this.fire = new MyFire(this, this.rowsFire, this.colsFire, [this.forest.forestXStart, this.forest.forestZStart, this.forest.forestXEnd, this.forest.forestZEnd], this.flame);
    this.lake = new MyLake(this, this.water);
    this.heli = new MyHeli(this, (1.5 + this.floors) * 10);
  }

  setDefaultAppearance() {
    this.setAmbient(0.5, 0.5, 0.5, 1.0);
    this.setDiffuse(0.5, 0.5, 0.5, 1.0);
    this.setSpecular(0.5, 0.5, 0.5, 1.0);
    this.setShininess(10.0);
  }

  display() {
    this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);

    this.updateProjectionMatrix();
    this.loadIdentity();
    this.applyViewMatrix();

    this.setDefaultAppearance();

    this.panorama.setPosition(this.camera.position);
    this.panorama.display();

    this.pushMatrix();
    this.scale(400, 1, 400);
    this.rotate(-Math.PI / 2, 1, 0, 0);
    this.grass.bind();
    this.plane.display();
    this.grass.unbind();
    this.popMatrix();

    this.forest.display();
    this.fire.display();
    this.lake.display();
    this.pushMatrix()
    this.translate(0,0,-40);
    this.building.display();
    this.heli.display();
    this.popMatrix();
    this.waterDropSystem.display();
  }
}
