class Personagem {
  constructor(sel, imgs) {
    this.el = document.querySelector(sel);
    this.imgs = imgs;
  }
  img(k) { this.el.src = this.imgs[k]; }
  stop() { this.el.style.animation = "none"; }
  left() { return this.el.offsetLeft; }
  bottom() { return +getComputedStyle(this.el).bottom.replace("px",""); }
}

class Sonic extends Personagem {
  constructor() {
    super(".sonic", {
      run: "./Arquivos/Sonic.gif",
      jump: "./Arquivos/Sonic-Jump.gif",
      loss: "./Arquivos/Sonic-Loss.gif"
    });
    this.air = false;
  }
  jump() {
    if (this.air) return;
    this.air = true;
    this.el.classList.add("jump");
    this.img("jump");
    setTimeout(() => {
      this.el.classList.remove("jump");
      this.img("run");
      this.air = false;
    }, 900);
  }
  die() {
    this.stop();
    this.img("loss");
    this.el.style.width = "240px";
  }
}

class Eggman extends Personagem {
  constructor() {
    super(".eggman", { normal: "./Arquivos/Eggman.gif" });
  }
  stop() {
    super.stop();
    this.el.style.left = this.left() + "px";
  }
}

class Jogo {
  constructor() {
    this.sonic = new Sonic();
    this.eggman = new Eggman();
    this.bg = document.querySelector(".fundo");

    document.addEventListener("click", () => this.sonic.jump());
    document.addEventListener("keydown", e => 
      (e.code === "Space" || e.code === "ArrowUp") && this.sonic.jump()
    );

    this.loop = setInterval(() => this.update(), 10);
  }

  update() {
    if (this.eggman.left() < 110 && this.eggman.left() > 0 && this.sonic.bottom() < 220)
      this.gameOver();
  }

  gameOver() {
    clearInterval(this.loop);
    this.eggman.stop();
    this.sonic.die();

    this.bg.style.opacity = 0;
    setTimeout(() => {
      this.bg.src = "./Arquivos/GameoverSMB-1.png";
      this.bg.style.opacity = 1;
    }, 400);
  }
}

new Jogo();