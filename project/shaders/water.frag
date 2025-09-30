#ifdef GL_ES
precision highp float;
#endif


varying vec2 vTextureCoord;

uniform sampler2D uSampler;
uniform sampler2D waterMap;
uniform float timeFactor;

void main() {
    vec4 color = texture2D(uSampler, vTextureCoord + vec2(timeFactor * 0.05, timeFactor * 0.05));
    
    vec4 waterColor = texture2D(waterMap, vTextureCoord + vec2(timeFactor * 0.05, timeFactor * 0.05));
    
    color.rgb *= (1.0-waterColor.r*0.5);

    gl_FragColor = color;

}