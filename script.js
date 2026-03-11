/* MOBILE MENU */

function toggleMenu(){

let menu = document.getElementById("navMenu")

if(menu.style.display === "flex"){
menu.style.display = "none"
}else{
menu.style.display = "flex"
}

}

/* 3D PARTICLES */

const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
)

const renderer = new THREE.WebGLRenderer({
canvas:document.querySelector("#bg")
})

renderer.setSize(window.innerWidth,window.innerHeight)

camera.position.z = 30

const particlesGeometry = new THREE.BufferGeometry()

const particlesCount = 1500

const posArray = new Float32Array(particlesCount * 3)

for(let i=0;i<particlesCount*3;i++){
posArray[i] = (Math.random()-0.5) * 200
}

particlesGeometry.setAttribute(
'position',
new THREE.BufferAttribute(posArray,3)
)

const particlesMaterial = new THREE.PointsMaterial({
size:0.7,
color:0x38bdf8
})

const particlesMesh = new THREE.Points(
particlesGeometry,
particlesMaterial
)

scene.add(particlesMesh)

function animate(){

requestAnimationFrame(animate)

particlesMesh.rotation.y += 0.0007
particlesMesh.rotation.x += 0.0003

renderer.render(scene,camera)

}

animate()