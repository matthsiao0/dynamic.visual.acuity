const bg = document.getElementById("bg")
const ball = document.getElementById("ball")
const t = document.getElementById("t")
var inn_w = window.innerWidth
var inn_h = window.innerHeight

bg.style.width = inn_w + "px"
bg.style.height = inn_h + "px"

t.innerHTML = "w"

let s = ""
for (var i = 0; i < 26; ++i) {
  s += String.fromCharCode(i + 65)
  s += String.fromCharCode(i + 97)
}

function change_bg_size() {
  inn_w = window.innerWidth
  inn_h = window.innerHeight
  bg.style.width = inn_w + "px"
  bg.style.height = inn_h + "px"
}

function game() {
  ball.style.top = Math.min(Math.random() * inn_h, inn_h - 200) + "px"
  ball.style.left = Math.min(Math.random() * inn_w, inn_w - 200) + "px"
  t.innerHTML = s.charAt(Math.random() * 51)
}

let interval_id
let speed = 800

interval_id = setInterval(
  game,
  speed
)

var pCurSpeedMs = document.querySelector("#curSpeedMs")
pCurSpeedMs.textContent = `${speed} ms`

function change_speed(control) {
  control == 'u' ? speed += 100: speed -= 100
  clearInterval(interval_id)
  restart()
}

var btnSpeedUp = document.querySelector("#spu")
btnSpeedUp.addEventListener("click", () => change_speed('u'))

var btnSpeedDown = document.querySelector("#spd")
btnSpeedDown.addEventListener("click", () => change_speed('d'))

function restart() {
  interval_id = setInterval(
    game,
    speed
  )
  pCurSpeedMs.textContent = `${speed} ms`
}

addEventListener("resize", (e) => change_bg_size())
