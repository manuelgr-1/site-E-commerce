(function () {
    const hero = document.querySelector('.T'), texte = document.querySelector('.x');
    // Si three.js ne charge pas, l'image d'origine reste affichée
    if (!hero || !window.THREE || !window.CHAUSSURE) return;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return; }
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, .1, 200);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x333366, .75));
    const soleil = new THREE.DirectionalLight(0xffffff, .7);
    soleil.position.set(-5, 10, 8);
    scene.add(soleil);
    const lueur = new THREE.PointLight(0xffbb33, 1, 18);
    lueur.position.set(9, 4, -3);
    scene.add(lueur);
    const socle = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 1.2, 96),
        new THREE.MeshStandardMaterial({ color: 0x2b3180, roughness: .55 }));
    socle.position.y = -.85;
    scene.add(socle);

    const chaussure = new THREE.Group();
    scene.add(chaussure);

    function taille() {
        const w = hero.clientWidth * .55, h = hero.clientHeight;
        camera.aspect = w / h;
        const d = Math.max(23, 28 / camera.aspect);
        camera.position.set(0, d * .28, d * .96);
        camera.lookAt(0, 1, 0);
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
    }

    let mx = 0, my = 0, x = 0, y = 0;
    hero.addEventListener('mousemove', e => {
        const r = hero.getBoundingClientRect();
        mx = (e.clientX - r.left) / r.width - .5;
        my = (e.clientY - r.top) / r.height - .5;
    });
    hero.addEventListener('mouseleave', () => { mx = 0; my = 0; });
    const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

    function animer(t) {
        requestAnimationFrame(animer);
        x += (mx - x) * .06;
        y += (my - y) * .06;
        const s = calme ? 0 : t / 1000;
        chaussure.rotation.set(y * .5, .45 + Math.sin(s * .6) * .3 + x * 1.6, 0);
        chaussure.position.y = .4 + Math.sin(s * 1.5) * .25;
        texte.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
        renderer.render(scene, camera);
    }

    new THREE.GLTFLoader().load(window.CHAUSSURE, modele => {
        chaussure.add(modele.scene);
        hero.classList.add('t3d');
        hero.appendChild(renderer.domElement);
        taille();
        addEventListener('resize', taille);
        requestAnimationFrame(animer);
    });
})();
