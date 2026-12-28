import {
  WebGLRenderer, Scene, OrthographicCamera, Mesh, BufferGeometry,
  InterleavedBuffer, InterleavedBufferAttribute, BufferAttribute, ShaderMaterial
} from 'three'

// Orthographic framing of the Blender export, with a reflective studio environment.
export function mountChrome(canvas, bytes) {
  const renderer = new WebGLRenderer({canvas, alpha:true, antialias:true})
  const scene = new Scene()
  const camera = new OrthographicCamera(-1,1,1,-1,.1,12)
  camera.position.z = 4
  const geometry = new BufferGeometry()
  const count = new DataView(bytes).getUint32(0,true)
  const buffer = new InterleavedBuffer(new Float32Array(bytes,4,count*6),6)
  geometry.setAttribute('position',new InterleavedBufferAttribute(buffer,3,0))
  geometry.setAttribute('normal',new InterleavedBufferAttribute(buffer,3,3))
  geometry.setIndex(new BufferAttribute(new Uint32Array(bytes,4+count*24),1))
  geometry.center()
  geometry.computeBoundingBox()
  const {min,max} = geometry.boundingBox
  const material = new ShaderMaterial({
    vertexShader:`
      varying vec3 vNormal, vPosition;
      void main(){
        vNormal = normalMatrix * normal;
        vec4 p = modelViewMatrix * vec4(position,1.);
        vPosition = p.xyz;
        gl_Position = projectionMatrix * p;
      }`,
    fragmentShader:`
      varying vec3 vNormal, vPosition;
      float strip(float x,float w,float blur){
        return 1.0-smoothstep(w,w+blur,abs(x));
      }
      void main(){
        vec3 n=normalize(vNormal);
        vec3 r=reflect(normalize(vec3(vPosition.xy*.24,-1.)),n);
        float a=r.y+.2*r.x+.12*r.z;
        float g=.033+.24*smoothstep(-.28,.6,a)+.09*r.x*r.x;
        g+=.79*strip(a-.46,.08,.28)*smoothstep(-.85,.2,r.z);
        g+=.83*strip(r.x+.37*r.y+.64,.055,.13)*smoothstep(-.6,.15,r.z);
        g+=.56*strip(a+.63,.055,.16);
        g+=.8*strip(r.x-.76,.035,.16)*smoothstep(-.35,.35,r.z);
        g+=.83*strip(a-.04,.022,.028)*smoothstep(.2,.82,-r.z);
        g+=.38*strip(a+.19,.02,.1)*smoothstep(-.35,.9,r.x);
        g*=1.-.86*strip(a-.8,.015,.05);
        g*=smoothstep(.0,.32,n.z)*.92+.08;
        gl_FragColor=vec4(vec3(.98,.99,1.)*g,1.);
      }`
  })
  const mesh = new Mesh(geometry,material)
  mesh.scale.setScalar(1.95 / Math.max(max.x-min.x,max.y-min.y))
  scene.add(mesh)
  let frame=0, x=0, y=0
  function draw() {
    mesh.rotation.x += (x-mesh.rotation.x)*.105
    mesh.rotation.y += (y-mesh.rotation.y)*.105
    renderer.render(scene,camera)
    frame = Math.abs(x-mesh.rotation.x)+Math.abs(y-mesh.rotation.y) > .0002 ?
      requestAnimationFrame(draw) : 0
  }
  function resize(){
    const size = Math.min(1800, Math.ceil(canvas.clientWidth*Math.max(2,devicePixelRatio)))
    renderer.setSize(size,size,false)
    renderer.render(scene,camera)
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  function aim(e){
    x = e ? (e.clientY/innerHeight-.5)*.49 : 0
    y = e ? (e.clientX/innerWidth-.5)*.78 : 0
    if(!frame) frame=requestAnimationFrame(draw)
  }
  const reset = () => aim(null)
  resize()
  window.addEventListener('pointermove',aim)
  document.documentElement.addEventListener('pointerleave',reset)
  window.addEventListener('blur',reset)
  return () => {
    window.removeEventListener('pointermove',aim)
    document.documentElement.removeEventListener('pointerleave',reset)
    window.removeEventListener('blur',reset)
    observer.disconnect()
    cancelAnimationFrame(frame)
    geometry.dispose()
    material.dispose()
    renderer.dispose()
  }
}
