// Points and pivots are in the 40 × 40 drawing coordinates of each icon.
const pastimes = {
  clap(move) {
    move('.lid', '5px 15px', ['rotate(-17deg)', 'rotate(-33deg)', 'rotate(0deg)', 'rotate(-6deg)', 'rotate(0deg)', 'rotate(-17deg)'])
    move('.spark', '34px 14px', ['scale(.6)', 'scale(1.25)', 'scale(1.4)'], 260, 370, [0, 1, 0])
  },
  peek(move) {
    move('.kitten', '20px 32px', ['none', 'rotate(-13deg)', 'rotate(-13deg)', 'rotate(7deg)', 'none'])
    move('.eyes', '0 21px', ['none', 'scaleY(.14)', 'none'], 220, 210)
    move('.heart', '25px 2px', ['scale(.1)', 'translateY(-4px)', 'translateY(-14px) scale(.8)'], 640, 230, [0, 1, 0])
  },
  cheers(move) {
    for (const side of [-1, 1]) {
      const pose = (x, y, angle) => `translate(${side * x}px, ${y}px) rotate(${-side * angle}deg) scale(.7)`
      const rest = side === 1 ? pose(21, 3, 0) : 'none'
      move(side === 1 ? '.guest' : '.glass', '20px 20px', [
        rest, pose(15, 2, -9), pose(11, -6, 15), pose(16, 0, 0), rest
      ], 960, 0, side === 1 ? [0, 1, 1, 1, 0] : undefined)
    }
    move('.spark', '20px 2px', ['scale(.5)', 'scale(1.15)', 'scale(1.35)'], 300, 435, [0, 1, 0])
  },
  beat(move) {
    for (const side of [-1, 1]) {
      const raised = 'rotate(' + side*58 + 'deg)'
      move(side === -1 ? '.stick-l' : '.stick-r', side === -1 ? '3px 3px' : '37px 3px',
        ['none', raised, 'none', raised, 'none', raised, 'none'], 720, side === -1 ? 0 : 120)
    }
    move('.drum', '20px 34px', ['none', 'scaleY(.87)', 'none'], 120, 180, undefined, 6)
  },
  fly(move) {
    move('.plane', '20px 20px', ['none', 'translate(-4px,4px) rotate(35deg)', 'translate(7px,-3px) rotate(8deg)', 'translate(18px,-22px) rotate(-15deg)', 'translate(-10px,8px)', 'none'], 1050, 0, [1, 1, 1, 0, 0, 1])
    move('.trail', '0 29px', ['scale(.1)', 'scale(1)', 'scale(1)'], 560, 240, [0, 1, 0])
  },
  bounce(move) {
    move('.ball', '20px 35px', ['none', 'translateY(-22px)', 'scale(1.16,.8)', 'translateY(-12px)', 'scale(1.09,.88)', 'translateY(-5px)', 'none'])
    move('.shadow', '20px 37px', ['none', 'scaleX(.4)', 'none', 'scaleX(.6)', 'none', 'scaleX(.8)', 'none'])
  },
  lift(move) {
    move('.arms', '20px 33px', ['none', 'scaleY(.8)', 'scaleY(1.85)', 'scaleY(1.8)', 'scaleY(1.85)', 'none'])
    move('.bar', '20px 18px', ['none', 'translateY(3px)', 'translateY(-12px) rotate(4deg)', 'translateY(-11px) rotate(-3deg)', 'translateY(-12px)', 'none'])
  },
  flip(move) {
    move('.page', '20px 31px', ['none', 'scaleX(.2) skewY(-15deg)', 'scaleX(-.5) skewY(20deg)', 'scaleX(-1)'], 440, 50, undefined, 2)
  },
  toss(move) {
    move('.pan', '35px 33px', ['none', 'rotate(-16deg)', 'rotate(27deg)', 'rotate(6deg)', 'rotate(-12deg)', 'none'])
    move('.egg', '15px 17px', ['none', 'translate(-3px,6px)', 'translate(4px,-14px) rotate(95deg)', 'translate(8px,-21px) rotate(235deg)', 'translate(-3px,5px) rotate(360deg)', 'rotate(360deg)'])
  },
  snap(move) {
    move('.shutter', '0 0', ['none', 'translateY(3px)', 'none'], 280, 100)
    move('.lens', '21px 22px', ['none', 'scale(.15)', 'none'], 260, 155)
    move('.flash', '32px 5px', ['scale(.2)', 'scale(1.15)', 'scale(.85)'], 330, 190, [0, 1, 0])
  }
}

const quiet = matchMedia('(prefers-reduced-motion: reduce)')
for (const button of document.querySelectorAll('.pastimes button')) {
  const svg = button.querySelector('svg')
  function move(selector, pivot, frames, duration = 960, delay = 0, opacity, iterations = 1) {
    const part = svg.querySelector(selector)
    part.style.transformOrigin = pivot
    const motion = frames.map((transform, i) => {
      const frame = { transform, easing: 'ease-in-out' }
      if (opacity) frame.opacity = opacity[i]
      return frame
    })
    part.animate(motion, { duration, delay, iterations })
  }
  function play() {
    if (quiet.matches || !svg.animate || svg.getAnimations().length) return
    svg.animate({ transform: ['none', 'translateY(-6px) scale(1.22)', 'translateY(-6px) scale(1.22)', 'none'], offset: [0,.16,.8,1] }, 1050)
    pastimes[button.dataset.move](move)
  }
  button.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') play()
  })
  button.addEventListener('click', play)
}
