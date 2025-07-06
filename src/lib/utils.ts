import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function play_typewriter_sound() {
  const __typewriter = new Audio("/sound/__typewriter.mp3");
  __typewriter.pause();
  __typewriter.currentTime = 0;

  const playedPromise = __typewriter.play();
  if (playedPromise) {
    playedPromise.catch((e) => {
      if (e.name === "NotAllowedError" || e.name === "NotSupportedError") {
        // Handle error if needed
      }
    });
  }
}

export function play_error_sound() {
  const __error = new Audio("/sound/__error.wav");
  __error.pause();
  __error.currentTime = 0;

  const playedPromise = __error.play();
  if (playedPromise) {
    playedPromise.catch((e) => {
      if (e.name === "NotAllowedError" || e.name === "NotSupportedError") {
        // Handle error if needed
      }
    });
  }
}

export function pronounce(text: string, lang: string = "en-US") {
  if (typeof window === "undefined" || !window.speechSynthesis) return;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 1;
  utterance.pitch = 1;

  // Optionally: stop any previous speech before speaking
  window.speechSynthesis.cancel();

  window.speechSynthesis.speak(utterance);
}

// FireworksEngine.js
export function createFireworksEngine(
  audioPath = "/sound/__explosion_firework.mp3"
) {
  let canvas = document.createElement("canvas");
  let context = canvas.getContext("2d");
  let particles = [];
  let rockets = [];
  let fireworks;

  let SCREEN_WIDTH = window.innerWidth;
  let SCREEN_HEIGHT = window.innerHeight;

  const MAX_PARTICLES = 400;
  const mousePos = { x: SCREEN_WIDTH / 2, y: SCREEN_HEIGHT / 2 };
  const __explosion = new Audio(audioPath);

  function Particle(pos) {
    this.pos = pos || { x: 0, y: 0 };
    this.vel = { x: 0, y: 0 };
    this.shrink = 0.97;
    this.size = 2;
    this.resistance = 1;
    this.gravity = 0;
    this.flick = false;
    this.alpha = 1;
    this.fade = 0;
    this.color = 0;
  }

  Particle.prototype.update = function () {
    this.vel.x *= this.resistance;
    this.vel.y *= this.resistance;
    this.vel.y += this.gravity;
    this.pos.x += this.vel.x;
    this.pos.y += this.vel.y;
    this.size *= this.shrink;
    this.alpha -= this.fade;
  };

  Particle.prototype.render = function (c) {
    if (!this.exists()) return;
    c.save();
    c.globalCompositeOperation = "lighter";
    const gradient = c.createRadialGradient(
      this.pos.x,
      this.pos.y,
      0.1,
      this.pos.x,
      this.pos.y,
      this.size / 2
    );
    gradient.addColorStop(0.1, `rgba(255,255,255,${this.alpha})`);
    gradient.addColorStop(0.8, `hsla(${this.color}, 100%, 50%, ${this.alpha})`);
    gradient.addColorStop(1, `hsla(${this.color}, 100%, 50%, 0.1)`);
    c.fillStyle = gradient;
    c.beginPath();
    c.arc(
      this.pos.x,
      this.pos.y,
      this.flick ? Math.random() * this.size : this.size,
      0,
      Math.PI * 2
    );
    c.closePath();
    c.fill();
    c.restore();
  };

  Particle.prototype.exists = function () {
    return this.alpha >= 0.1 && this.size >= 1;
  };

  function Rocket(x) {
    Particle.call(this, { x: x, y: SCREEN_HEIGHT });
    this.explosionColor = 0;
  }

  Rocket.prototype = Object.create(Particle.prototype);
  Rocket.prototype.constructor = Rocket;

  Rocket.prototype.explode = function () {
    const count = Math.random() * 10 + 80;
    for (let i = 0; i < count; i++) {
      const particle = new Particle({ x: this.pos.x, y: this.pos.y });
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.cos((Math.random() * Math.PI) / 2) * 15;
      particle.vel.x = Math.cos(angle) * speed;
      particle.vel.y = Math.sin(angle) * speed;
      particle.size = 10;
      particle.gravity = 0.2;
      particle.resistance = 0.92;
      particle.shrink = Math.random() * 0.05 + 0.93;
      particle.flick = true;
      particle.color = this.explosionColor;
      particles.push(particle);
    }
    __explosion.pause();
    __explosion.currentTime = 0;
    const play = __explosion.play();
    if (play) {
      play.catch(() => {});
    }
  };

  Rocket.prototype.render = Particle.prototype.render;

  function launchFrom(x) {
    if (rockets.length < 10) {
      const rocket = new Rocket(x);
      rocket.explosionColor = Math.floor((Math.random() * 360) / 10) * 10;
      rocket.vel.y = Math.random() * -3 - 4;
      rocket.vel.x = Math.random() * 6 - 3;
      rocket.size = 8;
      rocket.shrink = 0.999;
      rocket.gravity = 0.01;
      rockets.push(rocket);
    }
  }

  function launch() {
    for (let i = 0; i < 3; i++) {
      launchFrom((Math.random() * SCREEN_WIDTH * 2) / 3 + SCREEN_WIDTH / 6);
    }
  }

  function loop() {
    if (SCREEN_WIDTH !== window.innerWidth) {
      canvas.width = SCREEN_WIDTH = window.innerWidth;
    }
    if (SCREEN_HEIGHT !== window.innerHeight) {
      canvas.height = SCREEN_HEIGHT = window.innerHeight;
    }

    context.fillStyle = "rgba(0, 0, 0, 0.05)";
    context.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

    const existingRockets = [];
    for (let rocket of rockets) {
      rocket.update();
      rocket.render(context);
      const dx = mousePos.x - rocket.pos.x;
      const dy = mousePos.y - rocket.pos.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const randomChance =
        rocket.pos.y < (SCREEN_HEIGHT * 2) / 3 && Math.random() <= 0.01;

      if (
        rocket.pos.y < SCREEN_HEIGHT / 5 ||
        rocket.vel.y >= 0 ||
        distance < 50 ||
        randomChance
      ) {
        rocket.explode();
      } else {
        existingRockets.push(rocket);
      }
    }
    rockets = existingRockets;

    const existingParticles = [];
    for (let particle of particles) {
      particle.update();
      if (particle.exists()) {
        particle.render(context);
        existingParticles.push(particle);
      }
    }
    particles = existingParticles;

    while (particles.length > MAX_PARTICLES) {
      particles.shift();
    }
  }

  function start() {
    document.body.appendChild(canvas);
    canvas.style.position = "absolute";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.zIndex = "999999";
    canvas.width = SCREEN_WIDTH;
    canvas.height = SCREEN_HEIGHT;
    fireworks = setInterval(loop, 1000 / 50);
  }

  function stop() {
    clearInterval(fireworks);
    canvas.style.transition = "opacity 2s";
    canvas.style.opacity = "0";
    setTimeout(() => {
      if (canvas.parentElement) canvas.parentElement.removeChild(canvas);
    }, 2000);
  }

  window.addEventListener("mousemove", (e) => {
    mousePos.x = e.clientX;
    mousePos.y = e.clientY;
  });

  window.addEventListener("mousedown", () => {
    stop();
  });

  return { start, stop, launch };
}
