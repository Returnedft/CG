precision mediump float;

uniform sampler2D uSampler1; // Texture 1 (H)
uniform sampler2D uSampler2; // Texture 2 (UP or DOWN)
uniform float mixFactor;     // 0.0 = only H, 1.0 = only UP/DOWN

varying vec2 vTextureCoord;

void main() {
    vec4 color1 = texture2D(uSampler1, vTextureCoord);
    vec4 color2 = texture2D(uSampler2, vTextureCoord);
    gl_FragColor = mix(color1, color2, mixFactor);
}