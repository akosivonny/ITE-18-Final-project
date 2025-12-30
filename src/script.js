import * as THREE from 'three'
import { PointerLockControls } from 'three/examples/jsm/controls/PointerLockControls.js'
import * as dat from 'lil-gui'

/**
 * Base
 */
// Debug (can be disabled for production)
const gui = new dat.GUI()
gui.hide() // Hide GUI by default for better game experience

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Textures
 */
const textureLoader = new THREE.TextureLoader()

/**
 * House
 */
// Temporary sphere
//const sphere = new THREE.Mesh(
  //  new THREE.SphereGeometry(1, 32, 32),
    //new THREE.MeshStandardMaterial({ roughness: 0.7 })
//)
//sphere.position.y = 1
//scene.add(sphere)

const house = new THREE.Group()
scene.add(house)

const bricksColorTexture = textureLoader.load('/textures/bricks/color.jpg')
const bricksAmbientOcclusionTexture =
textureLoader.load('/textures/bricks/ambientOcclusion.jpg')
const bricksNormalTexture =
textureLoader.load('/textures/bricks/normal.jpg')
const bricksRoughnessTexture =
textureLoader.load('/textures/bricks/roughness.jpg')

//wall
const walls = new THREE.Mesh (
    new THREE.BoxGeometry(4,2.5,4),
    new THREE.MeshStandardMaterial({ 
        map: bricksColorTexture,
aoMap: bricksAmbientOcclusionTexture,
normalMap: bricksNormalTexture,
roughnessMap: bricksRoughnessTexture
    })
)
walls.position.y = 1.25
house.add(walls)

//roof
const roof = new THREE.Mesh(
new THREE.ConeGeometry(3.5, 1, 4),
new THREE.MeshStandardMaterial({ color: '#b35f45' })
)
roof.rotation.y = Math.PI * 0.25
roof.position.y = 2.5 + 0.5
house.add(roof)

//texture door
const doorColorTexture = textureLoader.load('/textures/door/color.jpg')
const doorAlphaTexture = textureLoader.load('/textures/door/alpha.jpg')
const doorAmbientOcclusionTexture =
textureLoader.load('/textures/door/ambientOcclusion.jpg')
const doorHeightTexture = textureLoader.load('/textures/door/height.jpg')
const doorNormalTexture = textureLoader.load('/textures/door/normal.jpg')
const doorMetalnessTexture =
textureLoader.load('/textures/door/metalness.jpg')
const doorRoughnessTexture =
textureLoader.load('/textures/door/roughness.jpg')

//door
const door = new THREE.Mesh(
new THREE.PlaneGeometry(2.2,2.2,100,100),
new THREE.MeshStandardMaterial({ 
    map: doorColorTexture,
transparent: true,
alphaMap: doorAlphaTexture,
aoMap: doorAmbientOcclusionTexture,
displacementMap: doorHeightTexture,
displacementScale: 0.1,
normalMap: doorNormalTexture,
metalnessMap: doorMetalnessTexture,
roughnessMap: doorRoughnessTexture
 })
)
door.position.y = 1
door.position.z = 2 + 0.01
door.userData = { open: false, originalZ: door.position.z }
house.add(door)

// Furniture and decorations inside house
const furnitureGroup = new THREE.Group()
house.add(furnitureGroup)

// Table
const tableGeometry = new THREE.BoxGeometry(1, 0.1, 0.8)
const tableMaterial = new THREE.MeshStandardMaterial({ color: '#8b4513' })
const table = new THREE.Mesh(tableGeometry, tableMaterial)
table.position.set(0, 0.5, 0)
furnitureGroup.add(table)

// Table legs
const legGeometry = new THREE.CylinderGeometry(0.03, 0.03, 0.5, 8)
const legPositions = [
    { x: -0.4, z: -0.3 },
    { x: 0.4, z: -0.3 },
    { x: -0.4, z: 0.3 },
    { x: 0.4, z: 0.3 }
]
legPositions.forEach((pos) => {
    const leg = new THREE.Mesh(legGeometry, tableMaterial)
    leg.position.set(pos.x, 0.25, pos.z)
    furnitureGroup.add(leg)
})

// Chair
const chairSeat = new THREE.Mesh(
    new THREE.BoxGeometry(0.4, 0.05, 0.4),
    tableMaterial
)
chairSeat.position.set(-0.8, 0.3, 0)
furnitureGroup.add(chairSeat)

const chairBack = new THREE.Mesh(
    new THREE.BoxGeometry(0.4, 0.3, 0.05),
    tableMaterial
)
chairBack.position.set(-0.8, 0.5, -0.15)
furnitureGroup.add(chairBack)

// Candle on table
const candleGeometry = new THREE.CylinderGeometry(0.03, 0.03, 0.2, 8)
const candleMaterial = new THREE.MeshStandardMaterial({ 
    color: '#ffffff',
    emissive: '#ffaa00',
    emissiveIntensity: 0.5
})
const candle = new THREE.Mesh(candleGeometry, candleMaterial)
candle.position.set(0, 0.65, 0)
furnitureGroup.add(candle)

// Candle flame (point light)
const candleLight = new THREE.PointLight('#ffaa00', 0.5, 2)
candleLight.position.set(0, 0.75, 0)
furnitureGroup.add(candleLight)

// Old chest
const chestGeometry = new THREE.BoxGeometry(0.6, 0.4, 0.5)
const chestMaterial = new THREE.MeshStandardMaterial({ color: '#654321' })
const chest = new THREE.Mesh(chestGeometry, chestMaterial)
chest.position.set(1.2, 0.2, 0.5)
furnitureGroup.add(chest)

// Picture frame on wall
const pictureFrame = new THREE.Mesh(
    new THREE.PlaneGeometry(0.5, 0.6),
    new THREE.MeshStandardMaterial({ color: '#8b4513' })
)
pictureFrame.position.set(1.8, 1.3, 0)
pictureFrame.rotation.y = Math.PI / 2
furnitureGroup.add(pictureFrame)

// Picture (dark/creepy)
const picture = new THREE.Mesh(
    new THREE.PlaneGeometry(0.4, 0.5),
    new THREE.MeshStandardMaterial({ color: '#1a1a1a' })
)
picture.position.set(1.81, 1.3, 0)
picture.rotation.y = Math.PI / 2
furnitureGroup.add(picture)

//Bushes
const bushGeometry = new THREE.SphereGeometry(1, 16, 16)
const bushMaterial = new THREE.MeshStandardMaterial({ color: '#89c854' })

const bush1 = new THREE.Mesh(bushGeometry, bushMaterial)
bush1.scale.set(0.5, 0.5, 0.5)
bush1.position.set(0.8, 0.2, 2.2)

const bush2 = new THREE.Mesh(bushGeometry, bushMaterial)
bush2.scale.set(0.25, 0.25, 0.25)
bush2.position.set(1.4, 0.1, 2.1)
const bush3 = new THREE.Mesh(bushGeometry, bushMaterial)
bush3.scale.set(0.4, 0.4, 0.4)
bush3.position.set(- 0.8, 0.1, 2.2)
const bush4 = new THREE.Mesh(bushGeometry, bushMaterial)
bush4.scale.set(0.15, 0.15, 0.15)
bush4.position.set(- 1, 0.05, 2.6)
house.add(bush1, bush2, bush3, bush4)

//graves
const graves = new THREE.Group()
scene.add(graves)

const graveGeometry = new THREE.BoxGeometry(0.6, 0.8, 0.2)
const graveMaterial = new THREE.MeshStandardMaterial({ color: '#b2b6b1' })

for(let i = 0; i < 50; i++)
{
const angle = Math.random() * Math.PI * 2 // Random angle
const radius = 3 + Math.random() * 6 // Random radius
const x = Math.cos(angle) * radius // Get the x position using cos
const z = Math.sin(angle) * radius // Get the z position using sin
// Create the mesh
const grave = new THREE.Mesh(graveGeometry, graveMaterial)
// Position
grave.position.set(x, 0.3, z)
// Rotation
grave.rotation.z = (Math.random() - 0.5) * 0.4
grave.rotation.y = (Math.random() - 0.5) * 0.4
// Add to the graves container
graves.add(grave)
grave.castShadow = true
}

/**
 * Trees - Realistic trees with trunks, branches, and foliage
 */
const treesGroup = new THREE.Group()
scene.add(treesGroup)

// Tree materials
const trunkMaterial = new THREE.MeshStandardMaterial({ 
    color: '#4a3728',
    roughness: 0.9,
    metalness: 0.1
})

const branchMaterial = new THREE.MeshStandardMaterial({ 
    color: '#3d2e1f',
    roughness: 0.9
})

const leafMaterial = new THREE.MeshStandardMaterial({ 
    color: '#2d5016',
    roughness: 0.8,
    metalness: 0.0
})

// Function to create a realistic tree
function createRealisticTree(scale = 1.0) {
    const treeGroup = new THREE.Group()
    
    // Trunk - main cylinder
    const trunkHeight = 2.5 * scale
    const trunkRadius = 0.15 * scale
    const trunkGeometry = new THREE.CylinderGeometry(trunkRadius, trunkRadius * 1.2, trunkHeight, 8)
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial)
    trunk.position.y = trunkHeight / 2
    trunk.castShadow = true
    trunk.receiveShadow = true
    treeGroup.add(trunk)
    
    // Main branches (3-4 branches)
    const branchCount = 3 + Math.floor(Math.random() * 2)
    for (let i = 0; i < branchCount; i++) {
        const angle = (i / branchCount) * Math.PI * 2 + Math.random() * 0.5
        const branchHeight = trunkHeight * (0.6 + Math.random() * 0.3)
        const branchLength = 0.8 * scale + Math.random() * 0.4 * scale
        
        // Branch cylinder
        const branchGeometry = new THREE.CylinderGeometry(
            trunkRadius * 0.4, 
            trunkRadius * 0.2, 
            branchLength, 
            6
        )
        const branch = new THREE.Mesh(branchGeometry, branchMaterial)
        branch.position.y = branchHeight
        branch.position.x = Math.cos(angle) * trunkRadius * 1.5
        branch.position.z = Math.sin(angle) * trunkRadius * 1.5
        branch.rotation.z = Math.PI / 2
        branch.rotation.y = angle
        branch.rotation.x = -0.3 + Math.random() * 0.6
        branch.castShadow = true
        treeGroup.add(branch)
        
        // Foliage cluster at end of branch
        const foliageSize = 0.6 * scale + Math.random() * 0.3 * scale
        const foliageGeometry = new THREE.ConeGeometry(foliageSize, foliageSize * 1.2, 8)
        const foliage = new THREE.Mesh(foliageGeometry, leafMaterial)
        foliage.position.copy(branch.position)
        foliage.position.x += Math.cos(angle) * branchLength * 0.5
        foliage.position.z += Math.sin(angle) * branchLength * 0.5
        foliage.position.y += Math.sin(branch.rotation.x) * branchLength * 0.3
        foliage.rotation.y = angle + Math.random() * 0.5
        foliage.castShadow = true
        foliage.receiveShadow = true
        treeGroup.add(foliage)
    }
    
    // Main foliage crown at top
    const crownSize = 1.2 * scale + Math.random() * 0.4 * scale
    const crownGeometry = new THREE.ConeGeometry(crownSize, crownSize * 1.5, 12)
    const crown = new THREE.Mesh(crownGeometry, leafMaterial)
    crown.position.y = trunkHeight * 0.85
    crown.castShadow = true
    crown.receiveShadow = true
    treeGroup.add(crown)
    
    // Additional smaller foliage clusters
    for (let i = 0; i < 2; i++) {
        const smallFoliageSize = 0.4 * scale
        const smallFoliageGeometry = new THREE.SphereGeometry(smallFoliageSize, 8, 8)
        const smallFoliage = new THREE.Mesh(smallFoliageGeometry, leafMaterial)
        smallFoliage.position.y = trunkHeight * (0.5 + Math.random() * 0.3)
        smallFoliage.position.x = (Math.random() - 0.5) * trunkRadius * 3
        smallFoliage.position.z = (Math.random() - 0.5) * trunkRadius * 3
        smallFoliage.castShadow = true
        treeGroup.add(smallFoliage)
    }
    
    return treeGroup
}

// Place trees around the expanded area
const treeCount = 30
const treePositions = []

// Generate tree positions (avoid house and graves area)
for (let i = 0; i < treeCount; i++) {
    let x, z, validPosition = false
    let attempts = 0
    
    while (!validPosition && attempts < 50) {
        const angle = Math.random() * Math.PI * 2
        const radius = 5 + Math.random() * 15 // Place trees in expanded area
        x = Math.cos(angle) * radius
        z = Math.sin(angle) * radius
        
        // Check if position is too close to house (center)
        const distanceFromHouse = Math.sqrt(x * x + z * z)
        if (distanceFromHouse > 4) {
            // Check if position is too close to other trees
            let tooClose = false
            for (const pos of treePositions) {
                const dist = Math.sqrt((x - pos.x) ** 2 + (z - pos.z) ** 2)
                if (dist < 2) {
                    tooClose = true
                    break
                }
            }
            if (!tooClose) {
                validPosition = true
            }
        }
        attempts++
    }
    
    if (validPosition) {
        treePositions.push({ x, z })
        const tree = createRealisticTree(0.8 + Math.random() * 0.4) // Vary tree sizes
        tree.position.set(x, 0, z)
        tree.rotation.y = Math.random() * Math.PI * 2 // Random rotation
        tree.castShadow = true
        treesGroup.add(tree)
    }
}

const grassColorTexture = textureLoader.load('/textures/grass/color.jpg')
const grassAmbientOcclusionTexture =
textureLoader.load('/textures/grass/ambientOcclusion.jpg')
const grassNormalTexture = textureLoader.load('/textures/grass/normal.jpg')
const grassRoughnessTexture =
textureLoader.load('/textures/grass/roughness.jpg')

grassColorTexture.repeat.set(8, 8)
grassAmbientOcclusionTexture.repeat.set(8, 8)
grassNormalTexture.repeat.set(8, 8)
grassRoughnessTexture.repeat.set(8, 8)

grassColorTexture.wrapS = THREE.RepeatWrapping
grassAmbientOcclusionTexture.wrapS = THREE.RepeatWrapping
grassNormalTexture.wrapS = THREE.RepeatWrapping
grassRoughnessTexture.wrapS = THREE.RepeatWrapping
grassColorTexture.wrapT = THREE.RepeatWrapping
grassAmbientOcclusionTexture.wrapT = THREE.RepeatWrapping
grassNormalTexture.wrapT = THREE.RepeatWrapping
grassRoughnessTexture.wrapT = THREE.RepeatWrapping

// Floor - expanded area
const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.MeshStandardMaterial({ 
        map: grassColorTexture,
aoMap: grassAmbientOcclusionTexture,
normalMap: grassNormalTexture,
roughnessMap: grassRoughnessTexture
})
)
floor.rotation.x = - Math.PI * 0.5
floor.position.y = 0
scene.add(floor)

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

/**
 * Camera - First Person (must be declared before lights that use it)
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.set(0, 1.6, 6) // Player height at 1.6 units, start further back

/**
 * Lights - Enhanced for horror atmosphere
 */
// Ambient light - much darker
const ambientLight = new THREE.AmbientLight('#1a1a2e', 0.05)
gui.add(ambientLight, 'intensity').min(0).max(1).step(0.001)
scene.add(ambientLight)

// Directional light - darker moonlight
const moonLight = new THREE.DirectionalLight('#4a4a6e', 0.08)
moonLight.position.set(4, 5, - 2)
gui.add(moonLight, 'intensity').min(0).max(1).step(0.001)
gui.add(moonLight.position, 'x').min(- 5).max(5).step(0.001)
gui.add(moonLight.position, 'y').min(- 5).max(5).step(0.001)
gui.add(moonLight.position, 'z').min(- 5).max(5).step(0.001)
scene.add(moonLight)

// Flickering light effect variable
let lightFlickerTime = 0

// Door light - flickering effect
const doorLight = new THREE.PointLight('#ff7d46', 1.5, 7)
doorLight.position.set(0, 2.2, 2.7)
house.add(doorLight)

// Flashlight (player's light)
const flashlight = new THREE.SpotLight('#ffffff', 2, 10, Math.PI * 0.1, 0.25, 1)
flashlight.position.set(0, 0, 0)
flashlight.target.position.set(0, 0, -1)
camera.add(flashlight)
camera.add(flashlight.target)
scene.add(camera)

/**
* Ghosts - Enhanced with detailed models, trails, and appear/disappear effects
*/
const ghost1 = new THREE.PointLight('#ff00ff', 3, 4)
const ghost2 = new THREE.PointLight('#00ffff', 3, 4)
const ghost3 = new THREE.PointLight('#ffff00', 3, 4)
scene.add(ghost1, ghost2, ghost3)

// Create enhanced ghost models (humanoid shape)
function createEnhancedGhost(color, emissiveColor) {
    const ghostGroup = new THREE.Group()
    
    const bodyMaterial = new THREE.MeshStandardMaterial({ 
        color: color, 
        emissive: emissiveColor,
        emissiveIntensity: 0.8,
        transparent: true,
        opacity: 0.7
    })
    
    // Main body (torso) - using cylinder
    const bodyGeometry = new THREE.CylinderGeometry(0.2, 0.2, 0.4, 8)
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial)
    body.position.y = 0.3
    ghostGroup.add(body)
    
    // Head
    const headGeometry = new THREE.SphereGeometry(0.15, 16, 16)
    const head = new THREE.Mesh(headGeometry, bodyMaterial)
    head.position.y = 0.7
    ghostGroup.add(head)
    
    // Arms (floating effect) - using cylinders
    const armGeometry = new THREE.CylinderGeometry(0.08, 0.08, 0.3, 8)
    const leftArm = new THREE.Mesh(armGeometry, bodyMaterial)
    leftArm.position.set(-0.25, 0.3, 0)
    leftArm.rotation.z = 0.3
    ghostGroup.add(leftArm)
    
    const rightArm = new THREE.Mesh(armGeometry, bodyMaterial)
    rightArm.position.set(0.25, 0.3, 0)
    rightArm.rotation.z = -0.3
    ghostGroup.add(rightArm)
    
    // Trail particles
    const trailGeometry = new THREE.BufferGeometry()
    const trailCount = 10
    const trailPositions = new Float32Array(trailCount * 3)
    trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3))
    
    const trailMaterial = new THREE.PointsMaterial({
        color: emissiveColor,
        size: 0.1,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending
    })
    const trail = new THREE.Points(trailGeometry, trailMaterial)
    ghostGroup.add(trail)
    ghostGroup.userData.trail = trail
    ghostGroup.userData.trailPositions = trailPositions
    ghostGroup.userData.lastTrailUpdate = 0
    
    // Appear/disappear effect state
    ghostGroup.userData.visible = true
    ghostGroup.userData.fadeDirection = 1 // 1 for appearing, -1 for disappearing
    ghostGroup.userData.fadeProgress = 1
    
    return ghostGroup
}

const ghost1Group = createEnhancedGhost('#ff00ff', '#ff00ff')
const ghost2Group = createEnhancedGhost('#00ffff', '#00ffff')
const ghost3Group = createEnhancedGhost('#ffff00', '#ffff00')

ghost1.add(ghost1Group)
ghost2.add(ghost2Group)
ghost3.add(ghost3Group)

// Store ghost groups for animation
const ghostGroups = [ghost1Group, ghost2Group, ghost3Group]

moonLight.castShadow = true
doorLight.castShadow = true
ghost1.castShadow = true
ghost2.castShadow = true
ghost3.castShadow = true

walls.castShadow = true
bush1.castShadow = true
bush2.castShadow = true
bush3.castShadow = true
bush4.castShadow = true

floor.receiveShadow = true

moonLight.shadow.mapSize.width = 256
moonLight.shadow.mapSize.height = 256
moonLight.shadow.camera.far = 15
// ...
doorLight.shadow.mapSize.width = 256
doorLight.shadow.mapSize.height = 256
doorLight.shadow.camera.far = 7
// ...
ghost1.shadow.mapSize.width = 256
ghost1.shadow.mapSize.height = 256
ghost1.shadow.camera.far = 7
// ...
ghost2.shadow.mapSize.width = 256
ghost2.shadow.mapSize.height = 256
ghost2.shadow.camera.far = 7
// ...
ghost3.shadow.mapSize.width = 256
ghost3.shadow.mapSize.height = 256
ghost3.shadow.camera.far = 7
// ...

/**
* Fog - Enhanced for horror atmosphere (expanded range)
*/
const fog = new THREE.Fog('#1a1a2e', 0.5, 25)
scene.fog = fog

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

// First-person controls
const controls = new PointerLockControls(camera, canvas)

// Player movement
let moveForward = false
let moveBackward = false
let moveLeft = false
let moveRight = false
let canJump = false
let isRunning = false

let prevTime = performance.now()
const velocity = new THREE.Vector3()
const direction = new THREE.Vector3()
const playerSpeed = 3.0
const playerHeight = 1.6

// Keyboard state
const keyboard = {}

/**
 * Audio System - Footsteps and Ambient Sounds
 */
const audioContext = new (window.AudioContext || window.webkitAudioContext)()

// Footstep audio state
let isMoving = false
let lastFootstepTime = 0
let footstepInterval = 0.5 // Default walking interval (seconds)
const walkingInterval = 0.5 // Walking footstep interval
const runningInterval = 0.3 // Running footstep interval (faster)

// Create footstep sound using Web Audio API
function createFootstepSound(isRunning) {
    if (audioContext.state === 'suspended') {
        audioContext.resume()
    }
    
    const currentTime = audioContext.currentTime
    
    // Create noise buffer for realistic footstep sound (grass/ground impact)
    const noiseBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 0.15, audioContext.sampleRate)
    const noiseData = noiseBuffer.getChannelData(0)
    
    // Generate filtered noise for realistic footstep sound
    for (let i = 0; i < noiseBuffer.length; i++) {
        noiseData[i] = (Math.random() * 2 - 1) * 0.5
    }
    
    const noiseSource = audioContext.createBufferSource()
    noiseSource.buffer = noiseBuffer
    
    // Low-pass filter to simulate ground impact
    const filter = audioContext.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = isRunning ? 900 : 700 // Higher frequency for running (louder impact)
    filter.Q.value = 0.5
    
    // Envelope for natural decay
    const envelope = audioContext.createGain()
    envelope.gain.setValueAtTime(0, currentTime)
    envelope.gain.linearRampToValueAtTime(isRunning ? 0.4 : 0.25, currentTime + 0.005)
    envelope.gain.exponentialRampToValueAtTime(0.001, currentTime + (isRunning ? 0.1 : 0.12))
    
    noiseSource.connect(filter)
    filter.connect(envelope)
    envelope.connect(audioContext.destination)
    
    noiseSource.start(currentTime)
    noiseSource.stop(currentTime + (isRunning ? 0.1 : 0.12))
    
    // Add a subtle low-frequency thud for impact (like a boot hitting ground)
    const thudOscillator = audioContext.createOscillator()
    const thudGain = audioContext.createGain()
    thudOscillator.type = 'sine'
    thudOscillator.frequency.value = isRunning ? 90 : 70
    thudGain.gain.setValueAtTime(0, currentTime)
    thudGain.gain.linearRampToValueAtTime(isRunning ? 0.18 : 0.12, currentTime + 0.005)
    thudGain.gain.exponentialRampToValueAtTime(0.001, currentTime + 0.06)
    
    thudOscillator.connect(thudGain)
    thudGain.connect(audioContext.destination)
    
    thudOscillator.start(currentTime)
    thudOscillator.stop(currentTime + 0.06)
    
    // Add slight variation for realism (random pitch variation)
    const variation = (Math.random() - 0.5) * 0.1
    filter.frequency.value += variation * filter.frequency.value
}

// Background ambient sound
let ambientSound = null
let ambientGain = null
let ambientInitialized = false

// Dynamic music system
let tensionMusic = null
let tensionGain = null
let tensionInitialized = false
let lastVictoryMusicTime = 0

function createAmbientSound() {
    if (ambientInitialized) return
    
    if (audioContext.state === 'suspended') {
        audioContext.resume()
    }
    
    // Create enhanced ambient horror soundtrack
    const bufferSize = audioContext.sampleRate * 4 // Longer buffer for more variation
    const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate)
    const data = buffer.getChannelData(0)
    
    // Generate atmospheric noise with more variation
    for (let i = 0; i < bufferSize; i++) {
        // Mix of different noise types for more interesting sound
        const noise1 = (Math.random() * 2 - 1) * 0.05
        const noise2 = Math.sin(i * 0.001) * (Math.random() * 2 - 1) * 0.03
        data[i] = noise1 + noise2
    }
    
    const source = audioContext.createBufferSource()
    source.buffer = buffer
    source.loop = true
    
    // Multiple filters for richer sound
    const filter1 = audioContext.createBiquadFilter()
    filter1.type = 'lowpass'
    filter1.frequency.value = 200
    filter1.Q.value = 0.5
    
    const filter2 = audioContext.createBiquadFilter()
    filter2.type = 'highpass'
    filter2.frequency.value = 30
    filter2.Q.value = 0.5
    
    ambientGain = audioContext.createGain()
    ambientGain.gain.value = 0.15 // Slightly louder for better atmosphere
    
    source.connect(filter1)
    filter1.connect(filter2)
    filter2.connect(ambientGain)
    ambientGain.connect(audioContext.destination)
    
    source.start(0)
    ambientSound = source
    ambientInitialized = true
}

// Create tension music when near ghosts
function createTensionMusic(intensity) {
    if (audioContext.state === 'suspended') {
        audioContext.resume()
    }
    
    if (tensionInitialized && tensionMusic) {
        // Update existing tension music volume
        if (tensionGain) {
            tensionGain.gain.value = intensity * 0.2
        }
        return
    }
    
    tensionInitialized = true
    
    // Create tension music - low, pulsing drone
    const bufferSize = audioContext.sampleRate * 2
    const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate)
    const data = buffer.getChannelData(0)
    
    for (let i = 0; i < bufferSize; i++) {
        // Pulsing low-frequency tone
        const pulse = Math.sin(i * 0.01) * 0.3
        const noise = (Math.random() * 2 - 1) * 0.1
        data[i] = pulse + noise
    }
    
    const source = audioContext.createBufferSource()
    source.buffer = buffer
    source.loop = true
    
    const filter = audioContext.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 150
    
    tensionGain = audioContext.createGain()
    tensionGain.gain.value = intensity * 0.2
    
    source.connect(filter)
    filter.connect(tensionGain)
    tensionGain.connect(audioContext.destination)
    
    source.start(0)
    tensionMusic = source
}

// Stop tension music
function stopTensionMusic() {
    if (tensionMusic && tensionGain) {
        tensionGain.gain.value = 0
    }
}

// Create victory music when collecting keys
function createVictoryMusic() {
    if (audioContext.state === 'suspended') {
        audioContext.resume()
    }
    
    const currentTime = audioContext.currentTime
    const now = performance.now() / 1000
    
    // Only play if enough time has passed since last victory
    if (now - lastVictoryMusicTime < 0.5) return
    
    lastVictoryMusicTime = now
    
    // Ascending triumphant melody
    const notes = [523.25, 659.25, 783.99, 987.77] // C, E, G, B
    
    notes.forEach((freq, index) => {
        const oscillator = audioContext.createOscillator()
        const gainNode = audioContext.createGain()
        
        oscillator.type = 'sine'
        oscillator.frequency.value = freq
        
        gainNode.gain.setValueAtTime(0, currentTime + index * 0.1)
        gainNode.gain.linearRampToValueAtTime(0.15, currentTime + index * 0.1 + 0.01)
        gainNode.gain.exponentialRampToValueAtTime(0.001, currentTime + index * 0.1 + 0.3)
        
        oscillator.connect(gainNode)
        gainNode.connect(audioContext.destination)
        
        oscillator.start(currentTime + index * 0.1)
        oscillator.stop(currentTime + index * 0.1 + 0.3)
    })
}

// Initialize audio when user interacts (required by browsers)
function initAudio() {
    if (audioContext.state === 'suspended') {
        audioContext.resume()
    }
    createAmbientSound()
}

// Play footstep sound at appropriate intervals
function updateFootsteps(delta, isMoving, isRunning) {
    if (!isMoving) {
        lastFootstepTime = 0
        return
    }
    
    footstepInterval = isRunning ? runningInterval : walkingInterval
    const currentTime = performance.now() / 1000
    
    if (currentTime - lastFootstepTime >= footstepInterval) {
        createFootstepSound(isRunning)
        lastFootstepTime = currentTime
    }
}

// Create enhanced key pickup sound
function createKeyPickupSound() {
    if (audioContext.state === 'suspended') {
        audioContext.resume()
    }
    
    const currentTime = audioContext.currentTime
    
    // Main "ding" sound - more musical
    const oscillator1 = audioContext.createOscillator()
    const gainNode1 = audioContext.createGain()
    
    oscillator1.type = 'sine'
    oscillator1.frequency.setValueAtTime(800, currentTime)
    oscillator1.frequency.exponentialRampToValueAtTime(1200, currentTime + 0.15)
    
    gainNode1.gain.setValueAtTime(0, currentTime)
    gainNode1.gain.linearRampToValueAtTime(0.4, currentTime + 0.01)
    gainNode1.gain.exponentialRampToValueAtTime(0.001, currentTime + 0.3)
    
    oscillator1.connect(gainNode1)
    gainNode1.connect(audioContext.destination)
    
    oscillator1.start(currentTime)
    oscillator1.stop(currentTime + 0.3)
    
    // Harmonic layer for richer sound
    const oscillator2 = audioContext.createOscillator()
    const gainNode2 = audioContext.createGain()
    
    oscillator2.type = 'sine'
    oscillator2.frequency.setValueAtTime(1200, currentTime)
    oscillator2.frequency.exponentialRampToValueAtTime(1600, currentTime + 0.1)
    
    gainNode2.gain.setValueAtTime(0, currentTime)
    gainNode2.gain.linearRampToValueAtTime(0.2, currentTime + 0.01)
    gainNode2.gain.exponentialRampToValueAtTime(0.001, currentTime + 0.2)
    
    oscillator2.connect(gainNode2)
    gainNode2.connect(audioContext.destination)
    
    oscillator2.start(currentTime)
    oscillator2.stop(currentTime + 0.2)
}

// Create enhanced danger sound when ghosts are nearby
function createDangerSound(intensity) {
    if (audioContext.state === 'suspended') {
        audioContext.resume()
    }
    
    const currentTime = audioContext.currentTime
    
    // Low, ominous tone with more character
    const oscillator1 = audioContext.createOscillator()
    const gainNode1 = audioContext.createGain()
    
    oscillator1.type = 'sawtooth'
    oscillator1.frequency.value = 80 + intensity * 60
    
    gainNode1.gain.value = intensity * 0.2
    
    oscillator1.connect(gainNode1)
    gainNode1.connect(audioContext.destination)
    
    oscillator1.start(currentTime)
    oscillator1.stop(currentTime + 0.15)
    
    // Add a subtle high-frequency warning tone
    const oscillator2 = audioContext.createOscillator()
    const gainNode2 = audioContext.createGain()
    const filter2 = audioContext.createBiquadFilter()
    filter2.type = 'lowpass'
    filter2.frequency.value = 400
    
    oscillator2.type = 'triangle'
    oscillator2.frequency.value = 300 + intensity * 100
    
    gainNode2.gain.value = intensity * 0.1
    
    oscillator2.connect(filter2)
    filter2.connect(gainNode2)
    gainNode2.connect(audioContext.destination)
    
    oscillator2.start(currentTime)
    oscillator2.stop(currentTime + 0.1)
}

// Create health pickup sound
function createHealthPickupSound() {
    if (audioContext.state === 'suspended') {
        audioContext.resume()
    }
    
    const currentTime = audioContext.currentTime
    
    // Healing sound - ascending tone
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(400, currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(600, currentTime + 0.15)
    
    gainNode.gain.setValueAtTime(0, currentTime)
    gainNode.gain.linearRampToValueAtTime(0.25, currentTime + 0.01)
    gainNode.gain.exponentialRampToValueAtTime(0.001, currentTime + 0.2)
    
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    
    oscillator.start(currentTime)
    oscillator.stop(currentTime + 0.2)
}

// Create enhanced heartbeat sound
function createHeartbeatSound() {
    if (audioContext.state === 'suspended') {
        audioContext.resume()
    }
    
    const currentTime = audioContext.currentTime
    
    // Heartbeat - two quick thumps with more realism
    for (let i = 0; i < 2; i++) {
        const oscillator = audioContext.createOscillator()
        const gainNode = audioContext.createGain()
        const filter = audioContext.createBiquadFilter()
        filter.type = 'lowpass'
        filter.frequency.value = 100
        
        oscillator.type = 'sine'
        oscillator.frequency.value = 55 + Math.random() * 10
        
        gainNode.gain.setValueAtTime(0, currentTime + i * 0.12)
        gainNode.gain.linearRampToValueAtTime(0.25, currentTime + i * 0.12 + 0.01)
        gainNode.gain.exponentialRampToValueAtTime(0.001, currentTime + i * 0.12 + 0.06)
        
        oscillator.connect(filter)
        filter.connect(gainNode)
        gainNode.connect(audioContext.destination)
        
        oscillator.start(currentTime + i * 0.12)
        oscillator.stop(currentTime + i * 0.12 + 0.06)
    }
}

// Create door unlock sound
function createDoorUnlockSound() {
    if (audioContext.state === 'suspended') {
        audioContext.resume()
    }
    
    const currentTime = audioContext.currentTime
    
    // Mechanical unlock sound - combination of tones
    // Click sound
    const clickOsc = audioContext.createOscillator()
    const clickGain = audioContext.createGain()
    
    clickOsc.type = 'square'
    clickOsc.frequency.value = 200
    
    clickGain.gain.setValueAtTime(0, currentTime)
    clickGain.gain.linearRampToValueAtTime(0.3, currentTime + 0.001)
    clickGain.gain.exponentialRampToValueAtTime(0.001, currentTime + 0.05)
    
    clickOsc.connect(clickGain)
    clickGain.connect(audioContext.destination)
    
    clickOsc.start(currentTime)
    clickOsc.stop(currentTime + 0.05)
    
    // Unlock mechanism sound
    const unlockOsc = audioContext.createOscillator()
    const unlockGain = audioContext.createGain()
    
    unlockOsc.type = 'sawtooth'
    unlockOsc.frequency.setValueAtTime(150, currentTime + 0.05)
    unlockOsc.frequency.exponentialRampToValueAtTime(100, currentTime + 0.2)
    
    unlockGain.gain.setValueAtTime(0, currentTime + 0.05)
    unlockGain.gain.linearRampToValueAtTime(0.2, currentTime + 0.06)
    unlockGain.gain.exponentialRampToValueAtTime(0.001, currentTime + 0.25)
    
    unlockOsc.connect(unlockGain)
    unlockGain.connect(audioContext.destination)
    
    unlockOsc.start(currentTime + 0.05)
    unlockOsc.stop(currentTime + 0.25)
}

// Create jump landing sound
function createJumpLandingSound() {
    if (audioContext.state === 'suspended') {
        audioContext.resume()
    }
    
    const currentTime = audioContext.currentTime
    
    // Impact sound
    const impactBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 0.1, audioContext.sampleRate)
    const impactData = impactBuffer.getChannelData(0)
    
    for (let i = 0; i < impactBuffer.length; i++) {
        impactData[i] = (Math.random() * 2 - 1) * 0.3
    }
    
    const impactSource = audioContext.createBufferSource()
    impactSource.buffer = impactBuffer
    
    const impactFilter = audioContext.createBiquadFilter()
    impactFilter.type = 'lowpass'
    impactFilter.frequency.value = 400
    
    const impactGain = audioContext.createGain()
    impactGain.gain.setValueAtTime(0, currentTime)
    impactGain.gain.linearRampToValueAtTime(0.2, currentTime + 0.01)
    impactGain.gain.exponentialRampToValueAtTime(0.001, currentTime + 0.1)
    
    impactSource.connect(impactFilter)
    impactFilter.connect(impactGain)
    impactGain.connect(audioContext.destination)
    
    impactSource.start(currentTime)
    impactSource.stop(currentTime + 0.1)
    
    // Low thud
    const thudOsc = audioContext.createOscillator()
    const thudGain = audioContext.createGain()
    
    thudOsc.type = 'sine'
    thudOsc.frequency.value = 50
    
    thudGain.gain.setValueAtTime(0, currentTime)
    thudGain.gain.linearRampToValueAtTime(0.15, currentTime + 0.01)
    thudGain.gain.exponentialRampToValueAtTime(0.001, currentTime + 0.08)
    
    thudOsc.connect(thudGain)
    thudGain.connect(audioContext.destination)
    
    thudOsc.start(currentTime)
    thudOsc.stop(currentTime + 0.08)
}

// Screen shake effect
function addScreenShake(intensity) {
    cameraShakeIntensity = Math.max(cameraShakeIntensity, intensity)
}

// Update screen shake - using CSS transform instead of camera position to avoid movement conflicts
// Set to false to disable screen shake completely
const ENABLE_SCREEN_SHAKE = true

let shakeOffset = new THREE.Vector3(0, 0, 0)

function updateScreenShake(delta) {
    if (!ENABLE_SCREEN_SHAKE) {
        // Screen shake disabled - reset any existing shake
        const canvas = document.querySelector('canvas.webgl')
        if (canvas) {
            canvas.style.transform = 'translate(0px, 0px)'
        }
        cameraShakeIntensity = 0
        return
    }
    
    if (cameraShakeIntensity > 0) {
        // Apply shake as offset that doesn't interfere with movement
        const shakeAmount = cameraShakeIntensity * 0.01 // Reduced intensity
        shakeOffset.x = (Math.random() - 0.5) * shakeAmount
        shakeOffset.y = (Math.random() - 0.5) * shakeAmount
        shakeOffset.z = (Math.random() - 0.5) * shakeAmount
        
        // Apply shake to camera using CSS transform on canvas instead
        const canvas = document.querySelector('canvas.webgl')
        if (canvas) {
            const shakeX = shakeOffset.x * 10 // Scale for visual effect
            const shakeY = shakeOffset.y * 10
            canvas.style.transform = `translate(${shakeX}px, ${shakeY}px)`
        }
        
        cameraShakeIntensity = Math.max(0, cameraShakeIntensity - delta * 5)
    } else {
        // Reset shake
        shakeOffset.set(0, 0, 0)
        const canvas = document.querySelector('canvas.webgl')
        if (canvas) {
            canvas.style.transform = 'translate(0px, 0px)'
        }
    }
}

// Update blood overlay
function updateBloodOverlay(health) {
    if (health < 30) {
        bloodOverlayOpacity = Math.min(0.6, (30 - health) / 30 * 0.6)
    } else {
        bloodOverlayOpacity = Math.max(0, bloodOverlayOpacity - 0.01)
    }
    
    const bloodOverlay = document.getElementById('bloodOverlay')
    if (bloodOverlay) {
        bloodOverlay.style.opacity = bloodOverlayOpacity.toString()
    }
}

document.addEventListener('keydown', (event) => {
    keyboard[event.code] = true
    if (event.code === 'KeyW') moveForward = true
    if (event.code === 'KeyS') moveBackward = true
    if (event.code === 'KeyA') moveLeft = true
    if (event.code === 'KeyD') moveRight = true
    // Running with Shift key
    if (event.code === 'ShiftLeft' || event.code === 'ShiftRight') {
        isRunning = true
    }
    if (event.code === 'Space') {
        if (canJump === true) velocity.y += 350
        canJump = false
    }
    // Toggle flashlight with F key
    if (event.code === 'KeyF') {
        flashlight.intensity = flashlight.intensity > 0 ? 0 : 2
        if (flashlightIndicator) {
            flashlightIndicator.textContent = flashlight.intensity > 0 ? '🔦 ON' : '🔦 OFF'
        }
    }
    // Initialize audio on first key press
    if (audioContext.state === 'suspended') {
        initAudio()
    }
})

document.addEventListener('keyup', (event) => {
    keyboard[event.code] = false
    if (event.code === 'KeyW') moveForward = false
    if (event.code === 'KeyS') moveBackward = false
    if (event.code === 'KeyA') moveLeft = false
    if (event.code === 'KeyD') moveRight = false
    // Stop running when Shift is released
    if (event.code === 'ShiftLeft' || event.code === 'ShiftRight') {
        isRunning = false
    }
})

// Click to start game - wait for DOM to be ready
let startButton, startScreen, gameUI, restartButton, restartButtonWin, gameOverScreen, winScreen, flashlightIndicator

function initUI() {
    startButton = document.getElementById('startButton')
    startScreen = document.getElementById('startScreen')
    gameUI = document.getElementById('gameUI')
    restartButton = document.getElementById('restartButton')
    restartButtonWin = document.getElementById('restartButtonWin')
    gameOverScreen = document.getElementById('gameOverScreen')
    winScreen = document.getElementById('winScreen')
    flashlightIndicator = document.getElementById('flashlightIndicator')
    
    console.log('UI Elements initialized:', {
        startButton: !!startButton,
        startScreen: !!startScreen,
        gameUI: !!gameUI,
        controls: !!controls,
        canvas: !!canvas
    })
    
    // Verify button is in DOM and visible
    if (startButton) {
        console.log('Start button found:', {
            visible: startButton.offsetParent !== null,
            display: window.getComputedStyle(startButton).display,
            pointerEvents: window.getComputedStyle(startButton).pointerEvents
        })
    } else {
        console.error('Start button NOT FOUND in DOM!')
    }

    // Function to start the game
    const startGame = (event) => {
        if (event) {
            event.preventDefault()
            event.stopPropagation()
        }
        console.log('startGame called, attempting to lock pointer...')
        
        // Initialize audio when game starts
        initAudio()
        
        // Request pointer lock - this must be called from a user interaction
        try {
            const promise = controls.lock()
            if (promise && typeof promise.then === 'function') {
                promise.then(() => {
                    console.log('Pointer locked successfully!')
                }).catch((err) => {
                    console.error('Failed to lock pointer:', err)
                    // Show helpful message
                    const msg = 'Could not lock pointer. Please:\n1. Make sure you clicked the button\n2. Allow pointer lock in browser settings\n3. Try clicking on the canvas directly'
                    alert(msg)
                })
            } else {
                console.log('Pointer lock initiated (no promise returned)')
            }
        } catch (err) {
            console.error('Error calling controls.lock():', err)
            alert('Error starting game: ' + err.message + '\n\nTry clicking directly on the canvas.')
        }
    }

    // Start button click - use click event
    if (startButton) {
        startButton.addEventListener('click', startGame, { capture: true })
        // Also try mousedown as fallback
        startButton.addEventListener('mousedown', (e) => {
            e.preventDefault()
            startGame(e)
        }, { capture: true })
    }

    // Also allow clicking on canvas to start (as fallback)
    const canvasClickHandler = () => {
        const startScreenEl = document.getElementById('startScreen')
        if (startScreenEl && startScreenEl.style.display !== 'none') {
            console.log('Canvas clicked, attempting to lock pointer...')
            startGame()
        }
    }
    canvas.addEventListener('click', canvasClickHandler)

    // Restart buttons
    if (restartButton) {
        restartButton.addEventListener('click', () => {
            location.reload()
        })
    }

    if (restartButtonWin) {
        restartButtonWin.addEventListener('click', () => {
            location.reload()
        })
    }
}

// Set up controls event listeners - use DOM queries to ensure elements exist
controls.addEventListener('lock', () => {
    const startScreenEl = document.getElementById('startScreen')
    const gameUIEl = document.getElementById('gameUI')
    if (startScreenEl) startScreenEl.style.display = 'none'
    if (gameUIEl) gameUIEl.style.display = 'block'
    gameState.gameStarted = true
    updateUI()
})

controls.addEventListener('unlock', () => {
    // Don't show start screen if game is over or won
    const startScreenEl = document.getElementById('startScreen')
    if (gameState.health > 0 && gameState.keysCollected < gameState.totalKeys) {
        if (startScreenEl) startScreenEl.style.display = 'flex'
    }
})

// Initialize UI when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUI)
} else {
    // DOM already loaded, initialize immediately
    initUI()
}

/**
 * Particles - Fog/Mist effect
 */
const particlesGeometry = new THREE.BufferGeometry()
const particlesCount = 200
const positions = new Float32Array(particlesCount * 3)

for (let i = 0; i < particlesCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 40
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

const particlesMaterial = new THREE.PointsMaterial({
    color: '#ffffff',
    size: 0.1,
    transparent: true,
    opacity: 0.3
})

const particles = new THREE.Points(particlesGeometry, particlesMaterial)
scene.add(particles)

/**
 * Weather Effects - Rain
 */
const rainGeometry = new THREE.BufferGeometry()
const rainCount = 1000
const rainPositions = new Float32Array(rainCount * 3)
const rainVelocities = new Float32Array(rainCount)

for (let i = 0; i < rainCount; i++) {
    const i3 = i * 3
    rainPositions[i3] = (Math.random() - 0.5) * 40 // x
    rainPositions[i3 + 1] = Math.random() * 20 + 5 // y (start above)
    rainPositions[i3 + 2] = (Math.random() - 0.5) * 40 // z
    rainVelocities[i] = 5 + Math.random() * 5 // fall speed
}

rainGeometry.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3))

const rainMaterial = new THREE.PointsMaterial({
    color: '#aaaaaa',
    size: 0.05,
    transparent: true,
    opacity: 0.6
})

const rain = new THREE.Points(rainGeometry, rainMaterial)
scene.add(rain)

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.setClearColor('#0a0a0a')
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap

// Initialize UI - will be called after DOM is ready
setTimeout(() => {
    const gameUIElement = document.getElementById('gameUI')
    if (gameUIElement) gameUIElement.style.display = 'none'
    updateUI()
}, 100)

/**
 * Game State
 */
const gameState = {
    health: 100,
    keysCollected: 0,
    totalKeys: 3,
    gameStarted: false
}

// Collectible keys
const keysGroup = new THREE.Group()
scene.add(keysGroup)

// Health packs
const healthPacksGroup = new THREE.Group()
scene.add(healthPacksGroup)

// Create health pack geometry
function createHealthPack() {
    const healthPackGroup = new THREE.Group()
    
    // Main cross shape
    const crossGeometry = new THREE.BoxGeometry(0.15, 0.4, 0.05)
    const crossMaterial = new THREE.MeshStandardMaterial({ 
        color: '#ff0000',
        emissive: '#ff0000',
        emissiveIntensity: 0.8
    })
    
    const verticalBar = new THREE.Mesh(crossGeometry, crossMaterial)
    healthPackGroup.add(verticalBar)
    
    const horizontalBar = new THREE.Mesh(
        new THREE.BoxGeometry(0.4, 0.15, 0.05),
        crossMaterial
    )
    horizontalBar.position.y = 0
    healthPackGroup.add(horizontalBar)
    
    // Glow effect
    const glowGeometry = new THREE.SphereGeometry(0.25, 16, 16)
    const glowMaterial = new THREE.MeshStandardMaterial({
        color: '#ff0000',
        emissive: '#ff0000',
        emissiveIntensity: 0.5,
        transparent: true,
        opacity: 0.3
    })
    const glow = new THREE.Mesh(glowGeometry, glowMaterial)
    glow.position.y = 0
    healthPackGroup.add(glow)
    
    return healthPackGroup
}

// Place health packs around the map
const healthPackPositions = [
    { x: 2, y: 0.3, z: -2 },
    { x: -2, y: 0.3, z: 2 },
    { x: 4, y: 0.3, z: -4 },
    { x: -5, y: 0.3, z: -5 }
]

const healthPacks = []
healthPackPositions.forEach((pos) => {
    const healthPack = createHealthPack()
    healthPack.position.set(pos.x, pos.y, pos.z)
    healthPack.userData = { collected: false }
    healthPacksGroup.add(healthPack)
    healthPacks.push(healthPack)
})

// Health regeneration state
let lastHealthRegenTime = 0
const healthRegenInterval = 2.0 // Regenerate every 2 seconds
const healthRegenAmount = 0.5 // Regenerate 0.5 health per interval
let isNearGhost = false

// Ghost chasing behavior
const ghostChaseDistance = 5.0 // Distance at which ghosts start chasing
const ghostChaseSpeed = 2.0 // Speed at which ghosts chase player

// Key material - golden color with emissive glow
const keyMaterial = new THREE.MeshStandardMaterial({ 
    color: '#ffd700',
    emissive: '#ffd700',
    emissiveIntensity: 0.5,
    metalness: 0.8,
    roughness: 0.3
})

// Function to create a realistic key shape
function createRealisticKey() {
    const keyGroup = new THREE.Group()
    
    // Key Head (circular part you hold) - using torus for ring shape
    const headRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.12, 0.03, 8, 16),
        keyMaterial
    )
    headRing.rotation.x = Math.PI / 2
    keyGroup.add(headRing)
    
    // Key Head center (solid part)
    const headCenter = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, 0.02, 16),
        keyMaterial
    )
    headCenter.position.y = 0
    keyGroup.add(headCenter)
    
    // Key Shaft (the long part connecting head to bit)
    const shaft = new THREE.Mesh(
        new THREE.BoxGeometry(0.04, 0.25, 0.02),
        keyMaterial
    )
    shaft.position.y = -0.15
    keyGroup.add(shaft)
    
    // Key Bit (the part with teeth that goes into lock)
    const bitBase = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.06, 0.02),
        keyMaterial
    )
    bitBase.position.y = -0.31
    keyGroup.add(bitBase)
    
    // Key teeth (the cuts/notches on the bit)
    // Create 3-4 teeth of varying heights for realism
    const toothPositions = [
        { x: -0.02, height: 0.04 },
        { x: 0, height: 0.06 },
        { x: 0.02, height: 0.05 }
    ]
    
    toothPositions.forEach((toothData) => {
        const tooth = new THREE.Mesh(
            new THREE.BoxGeometry(0.015, toothData.height, 0.02),
            keyMaterial
        )
        tooth.position.set(toothData.x, -0.31 + toothData.height / 2, 0)
        keyGroup.add(tooth)
    })
    
    // Add a small notch at the tip
    const tipNotch = new THREE.Mesh(
        new THREE.BoxGeometry(0.02, 0.02, 0.02),
        keyMaterial
    )
    tipNotch.position.set(0, -0.35, 0)
    keyGroup.add(tipNotch)
    
    return keyGroup
}

// Place keys around the map
const keyPositions = [
    { x: -3, y: 0.5, z: -3 },
    { x: 5, y: 0.5, z: 4 },
    { x: -4, y: 0.5, z: 3 }
]

const collectibleKeys = []
keyPositions.forEach((pos, index) => {
    const key = createRealisticKey()
    key.position.set(pos.x, pos.y, pos.z)
    key.userData = { collected: false, index: index }
    keysGroup.add(key)
    collectibleKeys.push(key)
})

/**
 * Animate
 */
const clock = new THREE.Clock()

// UI Update function
function updateUI() {
    // Use global variables if available, otherwise query DOM
    const healthBar = document.getElementById('healthBar')
    const healthText = document.getElementById('healthText')
    const keysText = document.getElementById('keysText')
    const objectiveText = document.getElementById('objectiveText')
    
    if (healthBar) {
        healthBar.style.width = `${gameState.health}%`
        healthBar.style.backgroundColor = gameState.health > 50 ? '#4caf50' : gameState.health > 25 ? '#ff9800' : '#f44336'
    }
    
    if (healthText) {
        healthText.textContent = `Health: ${Math.round(gameState.health)}%`
    }
    
    if (keysText) {
        keysText.textContent = `Keys: ${gameState.keysCollected}/${gameState.totalKeys}`
    }
    
    if (objectiveText) {
        if (gameState.keysCollected === gameState.totalKeys) {
            objectiveText.textContent = 'Objective: Escape the haunted house!'
            objectiveText.style.color = '#4caf50'
        } else {
            objectiveText.textContent = `Objective: Collect ${gameState.totalKeys} keys (${gameState.keysCollected}/${gameState.totalKeys})`
            objectiveText.style.color = '#fff'
        }
    }
    
    // Game over check
    if (gameState.health <= 0) {
        const gameOverScreenEl = document.getElementById('gameOverScreen')
        if (gameOverScreenEl) {
            gameOverScreenEl.style.display = 'flex'
            controls.unlock()
        }
    }
}

// Visual effects
let screenFlashAlpha = 0
let damageIndicatorIntensity = 0
let lastDangerSoundTime = 0
let cameraShakeIntensity = 0
let cameraShakeOffset = new THREE.Vector3(0, 0, 0)
let bloodOverlayOpacity = 0
let lastHeartbeatTime = 0
let heartbeatSound = null
let wasInAir = false
let lastDoorUnlockPlayed = false

// Show key collection notification
function showKeyNotification() {
    const notification = document.getElementById('keyNotification')
    if (notification) {
        notification.style.display = 'block'
        setTimeout(() => {
            notification.style.opacity = '0'
            setTimeout(() => {
                notification.style.display = 'none'
                notification.style.opacity = '1'
            }, 500)
        }, 2000)
    }
    
    // Screen flash effect
    screenFlashAlpha = 0.3
}

// Update damage indicator
function updateDamageIndicator(intensity) {
    damageIndicatorIntensity = intensity
    const indicator = document.getElementById('damageIndicator')
    if (indicator) {
        indicator.style.opacity = intensity.toString()
    }
}

// Collision detection
function checkCollisions() {
    const playerPos = camera.position
    
    // Check key collection
    collectibleKeys.forEach((key) => {
        if (!key.userData.collected) {
            const distance = playerPos.distanceTo(key.position)
            if (distance < 1.5) {
                key.userData.collected = true
                key.visible = false
                gameState.keysCollected++
                
                // Visual and audio feedback
                createKeyPickupSound()
                createVictoryMusic() // Play victory music
                showKeyNotification()
                
                // Particle effect (simple visual flash)
                screenFlashAlpha = 0.3
                
                updateUI()
            }
        }
    })
    
    // Check health pack collection
    healthPacks.forEach((pack) => {
        if (!pack.userData.collected) {
            const distance = playerPos.distanceTo(pack.position)
            if (distance < 1.2) {
                pack.userData.collected = true
                pack.visible = false
                
                // Heal player
                gameState.health = Math.min(100, gameState.health + 25)
                createHealthPickupSound()
                updateUI()
            }
        }
    })
    
    // Check ghost proximity (damage player and update chasing)
    const ghosts = [ghost1, ghost2, ghost3]
    isNearGhost = false
    let nearestGhostDistance = Infinity
    
    ghosts.forEach((ghost) => {
        const distance = playerPos.distanceTo(ghost.position)
        nearestGhostDistance = Math.min(nearestGhostDistance, distance)
        
        if (distance < 2 && gameState.health > 0) {
            isNearGhost = true
            gameState.health = Math.max(0, gameState.health - 0.1)
            
            // Visual damage indicator
            const damageIntensity = Math.min(1, (2 - distance) / 2)
            updateDamageIndicator(damageIntensity)
            
            // Screen shake on damage
            addScreenShake(damageIntensity * 10)
            
            // Blood overlay
            updateBloodOverlay(gameState.health)
            
            updateUI()
        }
    })
    
    // Play danger sound and tension music when ghosts are nearby
    const currentTime = performance.now() / 1000
    if (nearestGhostDistance < 8) {
        const dangerIntensity = Math.max(0, Math.min(1, (8 - nearestGhostDistance) / 8))
        
        // Danger sound
        if (currentTime - lastDangerSoundTime > 0.5) {
            createDangerSound(dangerIntensity)
            lastDangerSoundTime = currentTime
        }
        
        // Tension music
        createTensionMusic(dangerIntensity)
    } else {
        // Stop tension music when far from ghosts
        stopTensionMusic()
    }
    
    // Boundary check (keep player in play area) - expanded area
    const boundary = 18
    if (Math.abs(playerPos.x) > boundary) {
        playerPos.x = Math.sign(playerPos.x) * boundary
    }
    if (Math.abs(playerPos.z) > boundary) {
        playerPos.z = Math.sign(playerPos.z) * boundary
    }
    
    // Keep player above ground
    if (playerPos.y < playerHeight) {
        playerPos.y = playerHeight
        velocity.y = 0
        
        // Play landing sound if player was in air
        if (wasInAir && canJump === false) {
            createJumpLandingSound()
        }
        
        canJump = true
        wasInAir = false
    } else if (playerPos.y > playerHeight + 0.1) {
        wasInAir = true
    }
}

// Flickering door light effect with more variation
function updateDoorLight(elapsedTime) {
    const flicker = Math.random() * 0.3 + 0.7
    doorLight.intensity = 1.5 * flicker
    
    // Moonlight flickering
    lightFlickerTime += 0.1
    const moonFlicker = 0.08 + Math.sin(lightFlickerTime) * 0.02 + (Math.random() - 0.5) * 0.01
    moonLight.intensity = moonFlicker
}

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()
    const time = performance.now()
    const delta = (time - prevTime) / 1000

    // Player movement
    if (controls.isLocked === true) {
        velocity.x -= velocity.x * 80.0 * delta
        velocity.z -= velocity.z * 80.0 * delta
        velocity.y -= 9.8 * 100.0 * delta // gravity

        direction.z = Number(moveForward) - Number(moveBackward)
        direction.x = Number(moveRight) - Number(moveLeft)
        direction.normalize()

        // Adjust movement speed based on running state
        const speedMultiplier = isRunning ? 1.5 : 1.0
        if (moveForward || moveBackward) velocity.z -= direction.z * 400.0 * delta * speedMultiplier
        if (moveLeft || moveRight) velocity.x -= direction.x * 400.0 * delta * speedMultiplier

        controls.moveRight(-velocity.x * delta)
        controls.moveForward(-velocity.z * delta)
        camera.position.y += velocity.y * delta
        
        // Update footstep sounds
        isMoving = (moveForward || moveBackward || moveLeft || moveRight) && canJump
        updateFootsteps(delta, isMoving, isRunning && isMoving)
    }

    prevTime = time

    // Ghosts movement with chasing behavior
    const playerPos = camera.position
    const ghosts = [ghost1, ghost2, ghost3]
    
    ghosts.forEach((ghost, index) => {
        const distanceToPlayer = playerPos.distanceTo(ghost.position)
        
        if (distanceToPlayer < ghostChaseDistance && controls.isLocked) {
            // Chase player
            const direction = new THREE.Vector3()
            direction.subVectors(playerPos, ghost.position)
            direction.y = 0 // Keep ghosts at ground level
            direction.normalize()
            
            ghost.position.x += direction.x * ghostChaseSpeed * delta
            ghost.position.z += direction.z * ghostChaseSpeed * delta
        } else {
            // Normal patrol movement
            if (index === 0) {
                const ghost1Angle = elapsedTime * 0.10
                ghost.position.x = Math.cos(ghost1Angle) * 2
                ghost.position.z = Math.sin(ghost1Angle) * 2
            } else if (index === 1) {
                const ghost2Angle = -elapsedTime * 0.32
                ghost.position.x = Math.cos(ghost2Angle) * 5
                ghost.position.z = Math.sin(ghost2Angle) * 5
            } else if (index === 2) {
                const ghost3Angle = -elapsedTime * 0.18
                ghost.position.x = Math.cos(ghost3Angle) * (7 + Math.sin(elapsedTime * 0.32))
                ghost.position.z = Math.sin(ghost3Angle) * (7 + Math.sin(elapsedTime * 0.5))
            }
        }
        
        // Vertical floating animation
        ghost.position.y = Math.sin(elapsedTime * 3 + index) + 1
    })

    // Keys are static (no animation)
    
    // Animate health packs (gentle floating)
    healthPacks.forEach((pack) => {
        if (!pack.userData.collected) {
            pack.position.y += Math.sin(elapsedTime * 2) * 0.05
            pack.rotation.y += delta * 1.5
        }
    })
    
    // Health regeneration (when not near ghosts)
    if (!isNearGhost && gameState.health < 100 && gameState.health > 0) {
        const currentTime = performance.now() / 1000
        if (currentTime - lastHealthRegenTime >= healthRegenInterval) {
            gameState.health = Math.min(100, gameState.health + healthRegenAmount)
            lastHealthRegenTime = currentTime
            updateUI()
        }
    } else {
        lastHealthRegenTime = performance.now() / 1000
    }
    
    // Update visual effects
    if (screenFlashAlpha > 0) {
        screenFlashAlpha = Math.max(0, screenFlashAlpha - delta * 2)
        const screenFlash = document.getElementById('screenFlash')
        if (screenFlash) {
            screenFlash.style.display = 'block'
            screenFlash.style.background = `rgba(255, 255, 255, ${screenFlashAlpha})`
        }
    } else {
        const screenFlash = document.getElementById('screenFlash')
        if (screenFlash) {
            screenFlash.style.display = 'none'
        }
    }
    
    if (damageIndicatorIntensity > 0) {
        damageIndicatorIntensity = Math.max(0, damageIndicatorIntensity - delta * 1.5)
        updateDamageIndicator(damageIndicatorIntensity)
    }
    
    // Update screen shake
    updateScreenShake(delta)
    
    // Heartbeat sound when health is low
    if (gameState.health > 0 && gameState.health < 30) {
        const currentTime = performance.now() / 1000
        const heartbeatInterval = 1.5 - (gameState.health / 30) * 0.5 // Faster as health decreases
        if (currentTime - lastHeartbeatTime >= heartbeatInterval) {
            createHeartbeatSound()
            lastHeartbeatTime = currentTime
        }
    } else {
        lastHeartbeatTime = performance.now() / 1000
    }
    
    // Update blood overlay
    updateBloodOverlay(gameState.health)
    
    // Animate particles (fog/mist)
    const positions = particlesGeometry.attributes.position.array
    for (let i = 0; i < particlesCount; i++) {
        const i3 = i * 3
        positions[i3 + 1] += Math.sin(elapsedTime + positions[i3]) * 0.0005
        if (positions[i3 + 1] > 3) positions[i3 + 1] = -1
    }
    particlesGeometry.attributes.position.needsUpdate = true
    
    // Animate rain
    const rainPositions = rainGeometry.attributes.position.array
    for (let i = 0; i < rainCount; i++) {
        const i3 = i * 3
        rainPositions[i3 + 1] -= rainVelocities[i] * delta
        if (rainPositions[i3 + 1] < -5) {
            rainPositions[i3 + 1] = 20 + Math.random() * 5
            rainPositions[i3] = (Math.random() - 0.5) * 40
            rainPositions[i3 + 2] = (Math.random() - 0.5) * 40
        }
    }
    rainGeometry.attributes.position.needsUpdate = true
    
    // Update ghost trails and appear/disappear effects
    ghostGroups.forEach((ghostGroup, index) => {
        const ghost = ghosts[index]
        
        // Update trail
        const trail = ghostGroup.userData.trail
        const trailPositions = ghostGroup.userData.trailPositions
        const currentTime = performance.now()
        
        if (currentTime - ghostGroup.userData.lastTrailUpdate > 0.1) {
            // Shift trail positions
            for (let i = trailPositions.length - 3; i >= 3; i -= 3) {
                trailPositions[i] = trailPositions[i - 3]
                trailPositions[i + 1] = trailPositions[i - 2]
                trailPositions[i + 2] = trailPositions[i - 1]
            }
            
            // Add new position at front
            trailPositions[0] = ghost.position.x
            trailPositions[1] = ghost.position.y
            trailPositions[2] = ghost.position.z
            
            trail.geometry.attributes.position.needsUpdate = true
            ghostGroup.userData.lastTrailUpdate = currentTime
        }
        
        // Appear/disappear effect
        const distanceToPlayer = playerPos.distanceTo(ghost.position)
        if (distanceToPlayer < 8) {
            // Fade in
            ghostGroup.userData.fadeProgress = Math.min(1, ghostGroup.userData.fadeProgress + delta * 2)
        } else {
            // Fade out
            ghostGroup.userData.fadeProgress = Math.max(0.3, ghostGroup.userData.fadeProgress - delta * 1)
        }
        
        // Apply opacity to all children
        ghostGroup.traverse((child) => {
            if (child.isMesh) {
                child.material.opacity = 0.3 + ghostGroup.userData.fadeProgress * 0.4
            }
        })
        
        // Update trail opacity
        if (trail && trail.material) {
            trail.material.opacity = ghostGroup.userData.fadeProgress * 0.5
        }
    })

    // Flickering door light
    updateDoorLight(elapsedTime)

    // Check collisions
    checkCollisions()
    
    // Open door when all keys collected (just mark as open, don't move it)
    if (gameState.keysCollected === gameState.totalKeys && !door.userData.open) {
        door.userData.open = true
        doorLight.intensity = 2.5 // Brighter when open
        
        // Play door unlock sound
        if (!lastDoorUnlockPlayed) {
            createDoorUnlockSound()
            lastDoorUnlockPlayed = true
        }
    }
    
    // Check win condition - player must go through door
    if (gameState.keysCollected === gameState.totalKeys && gameState.health > 0) {
        const playerPos = camera.position
        const doorPos = new THREE.Vector3(0, 1, 3.5)
        const distance = playerPos.distanceTo(doorPos)
        if (distance < 2 && door.userData.open) {
            const winScreenEl = document.getElementById('winScreen')
            if (winScreenEl && (winScreenEl.style.display === 'none' || !winScreenEl.style.display)) {
                winScreenEl.style.display = 'flex'
                controls.unlock()
            }
        }
    }

    // Update minimap
    updateMinimap()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

// Minimap functionality
function updateMinimap() {
    const minimapCanvas = document.getElementById('minimapCanvas')
    if (!minimapCanvas) return
    
    const ctx = minimapCanvas.getContext('2d')
    const size = 200
    minimapCanvas.width = size
    minimapCanvas.height = size
    
    // Clear canvas
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)'
    ctx.fillRect(0, 0, size, size)
    
    // Draw border
    ctx.strokeStyle = '#fff'
    ctx.lineWidth = 2
    ctx.strokeRect(0, 0, size, size)
    
    // Map scale (world coordinates to minimap pixels)
    const worldSize = 36 // Total world size (expanded)
    const scale = size / worldSize
    const centerX = size / 2
    const centerZ = size / 2
    
    // Draw house (center)
    ctx.fillStyle = '#8b4513'
    const houseSize = 4 * scale
    ctx.fillRect(centerX - houseSize / 2, centerZ - houseSize / 2, houseSize, houseSize)
    
    // Draw player position
    const playerPos = camera.position
    const playerX = centerX + (playerPos.x * scale)
    const playerZ = centerZ + (playerPos.z * scale)
    ctx.fillStyle = '#00ff00'
    ctx.beginPath()
    ctx.arc(playerX, playerZ, 4, 0, Math.PI * 2)
    ctx.fill()
    
    // Draw player direction indicator
    const direction = new THREE.Vector3()
    camera.getWorldDirection(direction)
    ctx.strokeStyle = '#00ff00'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(playerX, playerZ)
    ctx.lineTo(playerX + direction.x * 8, playerZ + direction.z * 8)
    ctx.stroke()
    
    // Draw keys
    collectibleKeys.forEach((key) => {
        if (!key.userData.collected) {
            const keyX = centerX + (key.position.x * scale)
            const keyZ = centerZ + (key.position.z * scale)
            ctx.fillStyle = '#ffd700'
            ctx.beginPath()
            ctx.arc(keyX, keyZ, 3, 0, Math.PI * 2)
            ctx.fill()
        }
    })
    
    // Draw health packs
    healthPacks.forEach((pack) => {
        if (!pack.userData.collected) {
            const packX = centerX + (pack.position.x * scale)
            const packZ = centerZ + (pack.position.z * scale)
            ctx.fillStyle = '#ff0000'
            ctx.beginPath()
            ctx.arc(packX, packZ, 3, 0, Math.PI * 2)
            ctx.fill()
        }
    })
    
    // Draw ghosts
    const ghosts = [ghost1, ghost2, ghost3]
    ghosts.forEach((ghost, index) => {
        const ghostX = centerX + (ghost.position.x * scale)
        const ghostZ = centerZ + (ghost.position.z * scale)
        const colors = ['#ff00ff', '#00ffff', '#ffff00']
        ctx.fillStyle = colors[index]
        ctx.beginPath()
        ctx.arc(ghostX, ghostZ, 3, 0, Math.PI * 2)
        ctx.fill()
    })
}

tick()