// Motion language: soft, weighted, warm artisan feel.
// expo.inOut for shape changes, power3 for entrances/travel, sine for loops.
const ACCENT = '#5DA86A';
const TEXT = '#f2eadc';

document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap === 'undefined') return;

  const button = document.getElementById('orderBtn');
  if (!button) return;

  const livePill = document.getElementById('livePill');
  const liveText = document.getElementById('liveText');
  const orderNumEl = document.getElementById('orderNum');
  const cardMetaEl = document.getElementById('cardMeta');
  const stepperFill = document.getElementById('stepperFill');
  const stepperItems = [...document.querySelectorAll('.step')];
  const stepCaption = document.getElementById('stepCaption');
  const orderAgainBtn = document.getElementById('orderAgainBtn');

  const q = (s) => button.querySelector(s);
  const qa = (s) => button.querySelectorAll(s);

  const idle = q('.idle');
  const card = q('.card');
  const title = q('.title');
  const headParts = qa('.title, .eta, .meta');
  const scene = q('.scene');
  const route = q('.route');
  const rail = q('.rail');
  const fill = q('.fill');
  const marker = q('.marker');
  const stops = qa('.stop');
  const dots = qa('.stop b');
  const world = q('.world');
  const windowLight = q('.window-light');
  const door = q('.door');
  const doorLight = q('.door-light');
  const knob = q('.knob');
  const pizza = q('.pizza');
  const steam = qa('.steam path');
  const scooter = q('.scooter');
  const bike = q('.bike');
  const head = q('.head');
  const wheels = qa('.wheel');
  const lid = q('.lid');
  const puffs = qa('.puffs circle');
  const done = q('.done');
  const check = q('.check');
  const ring = q('.ring');
  const tick = q('.check path');
  const doneLines = qa('.done-title, .done-meta');

  const FIRST_TITLE = title.textContent;
  const AXLE = '30 84';
  const WHEEL_TURN = 360 / (2 * Math.PI * 12 * 0.9);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let orderCounter = 4821;
  let state = 'idle';
  let tl = null;

  function setStepper(stepIndex, liveState, liveLabel, captionHtml) {
    livePill.dataset.state = liveState;
    liveText.textContent = liveLabel;
    stepCaption.innerHTML = captionHtml;

    const pct = (Math.max(0, Math.min(3, stepIndex)) / 3) * 100;
    stepperFill.style.width = `${pct}%`;

    stepperItems.forEach((el, idx) => {
      el.classList.toggle('is-done', idx < stepIndex || (liveState === 'done' && idx <= stepIndex));
      el.classList.toggle('is-active', idx === stepIndex && liveState !== 'done');
    });
  }

  function resetVisuals() {
    gsap.set(button, { width: Math.min(320, button.parentElement.clientWidth || 320), height: 64, borderRadius: 14, scale: 1, backgroundColor: '#f2eadc', clearProps: 'background,boxShadow' });
    gsap.set(idle, { opacity: 1, y: 0, filter: 'blur(0px)' });
    gsap.set(card, { opacity: 0 });
    gsap.set(headParts, { opacity: 1, y: 0, filter: 'blur(0px)' });
    gsap.set(scene, { opacity: 1, y: 0, scale: 1 });
    gsap.set(route, { opacity: 1, y: 0 });
    gsap.set(done, { opacity: 0 });
    gsap.set(check, { scale: 1, opacity: 1 });
    gsap.set(ring, { scale: 1, opacity: 0 });
    gsap.set(tick, { strokeDashoffset: 24 });
    gsap.set(doneLines, { opacity: 1, x: 0, filter: 'blur(0px)' });
    gsap.set(world, { x: 0 });
    gsap.set(windowLight, { opacity: 0 });
    gsap.set(door, { scaleX: 1, transformOrigin: '0% 50%' });
    gsap.set(doorLight, { opacity: 0 });
    gsap.set(knob, { opacity: 1 });
    gsap.set(scooter, { x: -130, y: 13.6 });
    gsap.set(bike, { x: 0, y: 0, rotation: 0 });
    gsap.set(head, { rotation: 0 });
    gsap.set(wheels, { rotation: 0 });
    gsap.set(lid, { rotation: 0 });
    gsap.set(pizza, { x: 332, y: 90, opacity: 0, scale: 0.7, rotation: 0, transformOrigin: '50% 50%' });
    gsap.set(steam, { y: 0, opacity: 0 });
    gsap.set(puffs, { x: 0, y: 0, scale: 0.4, opacity: 0 });
    gsap.set(fill, { scaleX: 0 });
    gsap.set(marker, { x: 0, scale: 0, opacity: 0 });
    gsap.set(dots, { backgroundColor: '#312c26', scale: 1 });
    gsap.set(stops, { color: '#8a8073' });
    title.textContent = FIRST_TITLE;
    gsap.set(title, { opacity: 1, y: 0, filter: 'blur(0px)' });
  }

  function buildTimeline() {
    const slotW = button.parentElement.clientWidth || window.innerWidth - 48;
    const expandedW = Math.min(440, Math.max(290, slotW));
    const railSpan = Math.max(200, expandedW - 48);

    const swapTitle = (text) => gsap.timeline()
      .to(title, { opacity: 0, y: -8, filter: 'blur(4px)', duration: 0.24, ease: 'power2.in' })
      .call(() => { title.textContent = text; })
      .fromTo(title, { y: 8, filter: 'blur(4px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.42, ease: 'power3.out' });

    const reachStop = (i) => gsap.timeline()
      .fromTo(dots[i], { scale: 1 }, { scale: 1.45, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1 })
      .to(dots[i], { backgroundColor: ACCENT, duration: 0.3 }, 0)
      .to(stops[i], { color: TEXT, duration: 0.3 }, 0);

    const ridingBob = (duration) => gsap.fromTo(bike, { y: 0 },
      { y: -0.9, duration: 0.13, yoyo: true, repeat: Math.round(duration / 0.13) | 1, ease: 'sine.inOut' });

    const timeline = gsap.timeline({
      onComplete() {
        state = 'done';
        orderAgainBtn.hidden = false;
        setStepper(
          3,
          'done',
          'Out for delivery',
          `Order <strong>#${orderCounter}</strong> is on the way — tap <strong>Order Again</strong> to replay.`
        );
      }
    });

    if (reduced) {
      timeline
        .to(idle, { opacity: 0, duration: 0.15 })
        .set(button, { width: Math.min(320, slotW), height: 64, borderRadius: 14, backgroundColor: '#1b1815' })
        .set(done, { opacity: 1 })
        .set(tick, { strokeDashoffset: 0 });
      return timeline;
    }

    timeline
      // 1. Press + morph into tracking card
      .to(button, { scale: 0.97, duration: 0.12, ease: 'power2.out' })
      .to(button, { scale: 1, duration: 0.45, ease: 'power3.out' })
      .to(idle, { opacity: 0, y: -8, filter: 'blur(4px)', duration: 0.24, ease: 'power2.in' }, '<')
      .to(button, {
        width: expandedW,
        height: 268,
        borderRadius: 18,
        backgroundColor: '#1b1815',
        boxShadow: '0 24px 50px -14px rgba(0,0,0,.7), 0 0 0 1px rgba(242,223,192,.12)',
        duration: 0.78,
        ease: 'expo.inOut'
      }, '<.05')
      .set(card, { opacity: 1 }, '-=.34')
      .from(headParts, { opacity: 0, y: 12, filter: 'blur(6px)', duration: 0.56, stagger: 0.06, ease: 'power3.out' }, '<')
      .from(scene, { opacity: 0, y: 12, scale: 0.985, duration: 0.65, ease: 'power3.out' }, '<.08')
      .from(route, { opacity: 0, y: 12, duration: 0.55, ease: 'power3.out' }, '<.08')
      .to(windowLight, { opacity: 0.2, duration: 0.8, ease: 'sine.inOut' }, '<.1')
      .call(() => setStepper(1, 'running', 'Order confirmed', 'Pizzeria received your order — firing up the wood oven.'))
      .add(reachStop(0), '<.15')
      .to(marker, { opacity: 1, scale: 1, duration: 0.42, ease: 'power3.out' }, '<')

      // 2. Rider arrives
      .addLabel('arrive', '-=.2')
      .to(scooter, { x: 150, duration: 1.65, ease: 'power3.out' }, 'arrive')
      .to(wheels, { rotation: `+=${280 * WHEEL_TURN}`, transformOrigin: '50% 50%', duration: 1.65, ease: 'power3.out' }, 'arrive')
      .add(ridingBob(1.15), 'arrive')
      .to(bike, { rotation: 2.5, svgOrigin: AXLE, duration: 0.42, ease: 'sine.inOut' }, 'arrive+=1.05')
      .to(bike, { rotation: 0, svgOrigin: AXLE, duration: 0.55, ease: 'power3.out' }, '>')
      .to(head, { rotation: 8, svgOrigin: '60 27', duration: 0.34, ease: 'sine.inOut', yoyo: true, repeat: 1 }, '<.1')

      // 3. Handoff
      .addLabel('pickup', '-=.22')
      .call(() => setStepper(2, 'running', 'Picking up', 'Fresh Margherita loaded straight into the insulated carrier.'))
      .add(swapTitle('Picking up your order'), 'pickup')
      .fromTo(bike, { y: 0 }, { y: 0.4, duration: 0.07, yoyo: true, repeat: 25, ease: 'sine.inOut' }, 'pickup')
      .to(fill, { scaleX: 0.5, duration: 2.1, ease: 'power3.inOut' }, 'pickup')
      .to(marker, { x: () => (rail.offsetWidth || railSpan) * 0.5, duration: 2.1, ease: 'power3.inOut' }, 'pickup')
      .to(door, { scaleX: 0.1, transformOrigin: '0% 50%', duration: 0.52, ease: 'power3.inOut' }, 'pickup')
      .to(doorLight, { opacity: 0.24, duration: 0.52, ease: 'sine.inOut' }, 'pickup')
      .to(knob, { opacity: 0, duration: 0.14 }, 'pickup')
      .to(lid, { rotation: -105, svgOrigin: '3 20', duration: 0.55, ease: 'power3.out' }, 'pickup+=.18')
      .to(pizza, { opacity: 1, scale: 1, y: 84, duration: 0.42, ease: 'power3.out' }, 'pickup+=.32')
      .fromTo(steam, { y: 2, opacity: 0 },
        { y: -3, opacity: 0.58, duration: 0.42, stagger: 0.14, yoyo: true, repeat: 2, ease: 'sine.inOut' }, 'pickup+=.36')
      .addLabel('toss', 'pickup+=.92')
      .to(pizza, { x: 172, duration: 0.82, ease: 'power1.inOut' }, 'toss')
      .to(pizza, { y: 12, duration: 0.4, ease: 'power2.out' }, 'toss')
      .to(pizza, { y: 50, duration: 0.42, ease: 'power2.in' }, 'toss+=.4')
      .fromTo(pizza, { rotation: 0 }, { rotation: -10, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 'toss')
      .set(pizza, { opacity: 0 })
      .to(bike, { y: 1.6, duration: 0.12, ease: 'power2.out' }, '<')
      .to(bike, { y: 0, duration: 0.48, ease: 'power3.out' }, '>')
      .to(lid, { rotation: 0, svgOrigin: '3 20', duration: 0.44, ease: 'power3.inOut' }, '<-.05')
      .to(door, { scaleX: 1, duration: 0.52, ease: 'power3.inOut' }, '<.1')
      .to(doorLight, { opacity: 0, duration: 0.52 }, '<')
      .to(knob, { opacity: 1, duration: 0.14 }, '>-.1')
      .add(reachStop(1), '<-.2')

      // 4. Depart & camera pan
      .addLabel('leave', '+=.08')
      .call(() => setStepper(3, 'running', 'On the way', 'Courier is speeding across town with your hot pizza.'))
      .add(swapTitle('On the way'), 'leave')
      .to(bike, { x: '+=.6', duration: 0.04, repeat: 7, yoyo: true, ease: 'none' }, 'leave')
      .fromTo(puffs, { x: 0, y: 0, scale: 0.4, opacity: 0.52, transformOrigin: '50% 50%' },
        { x: -18, y: -5, scale: 2.2, opacity: 0, duration: 0.58, stagger: 0.14, repeat: 3, ease: 'power2.out' }, 'leave+=.18')
      .addLabel('go', 'leave+=.32')
      .to(bike, { rotation: -3.5, svgOrigin: AXLE, duration: 0.42, ease: 'power2.out' }, 'go')
      .to(bike, { rotation: 0, svgOrigin: AXLE, duration: 0.78, ease: 'sine.inOut' }, 'go+=.42')
      .add(ridingBob(2.0), 'go')
      .to(scooter, { x: 190, duration: 1.35, ease: 'power2.inOut' }, 'go')
      .to(world, { x: -400, duration: 2.0, ease: 'power2.in' }, 'go')
      .to(scooter, { x: 440, duration: 0.78, ease: 'power2.in' }, 'go+=1.3')
      .to(wheels, { rotation: '+=2500', duration: 2.05, ease: 'power2.in' }, 'go')
      .to(fill, { scaleX: 1, duration: 2.0, ease: 'power3.inOut' }, 'go')
      .to(marker, { x: () => (rail.offsetWidth || railSpan), duration: 2.0, ease: 'power3.inOut' }, 'go')
      .add(reachStop(2), 'go+=1.85')

      // 5. Fold back into confirmed pill
      .addLabel('close', 'go+=2.25')
      .to([...headParts, scene, route], { opacity: 0, y: -8, filter: 'blur(4px)', duration: 0.28, stagger: 0.04, ease: 'power2.in' }, 'close')
      .to(button, { width: Math.min(320, slotW), height: 64, borderRadius: 14, duration: 0.74, ease: 'expo.inOut' }, 'close+=.12')
      .set(done, { opacity: 1 }, 'close+=.56')
      .fromTo(check, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.56, ease: 'power3.out' }, 'close+=.56')
      .to(tick, { strokeDashoffset: 0, duration: 0.44, ease: 'power2.out' }, 'close+=.74')
      .fromTo(ring, { scale: 1, opacity: 0.6 }, { scale: 1.9, opacity: 0, duration: 0.85, ease: 'power2.out' }, 'close+=.78')
      .from(doneLines, { opacity: 0, x: -10, filter: 'blur(4px)', duration: 0.52, stagger: 0.08, ease: 'power3.out' }, 'close+=.64');

    return timeline;
  }

  function resetOrder() {
    if (tl) {
      tl.kill();
      tl = null;
    }
    orderCounter += 1;
    orderNumEl.textContent = `#${orderCounter}`;
    cardMetaEl.textContent = `Margherita, large · Order #${orderCounter}`;
    orderAgainBtn.hidden = true;
    state = 'idle';
    resetVisuals();
    button.classList.add('is-idle');
    setStepper(0, 'idle', 'Ready to order', 'Click <strong>Place order</strong> to watch the kitchen handoff animation.');
  }

  button.addEventListener('click', (e) => {
    e.preventDefault();
    if (state === 'idle') {
      state = 'running';
      button.classList.remove('is-idle');
      orderAgainBtn.hidden = true;
      resetVisuals();
      tl = buildTimeline();
    } else if (state === 'done') {
      resetOrder();
    }
  });

  orderAgainBtn.addEventListener('click', () => {
    resetOrder();
    button.focus();
  });

  window.addEventListener('resize', () => {
    if (state === 'idle') {
      gsap.set(button, { width: Math.min(320, button.parentElement.clientWidth || 320) });
    }
  });

  resetVisuals();
  button.classList.add('is-idle');
  setStepper(0, 'idle', 'Ready to order', 'Click <strong>Place order</strong> to watch the kitchen handoff animation.');
});
