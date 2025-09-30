attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uNMatrix;
uniform float timeFactor;
uniform float phase;

varying vec2 vTextureCoord;
uniform sampler2D uSampler2;

uniform float normScale;
uniform float amplitude; 

void main() {
    vTextureCoord = aTextureCoord;


    vec3 offset = vec3(0.0);
    if (aVertexPosition.y > -0.9) {
        float wave = sin(timeFactor + phase + aVertexPosition.y * 2.0);
        offset = vec3(wave * normScale * amplitude, 0.0, 0.0);
    }

    gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition + offset, 1.0);
}
