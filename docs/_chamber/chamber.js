/* Adapted from apexSolarKiss/pipeline for method-ASK.
   Method-specific topics, interaction regions and poster comparison.
   Copyright 2026 Andrew S Klug // ASK. Apache License 2.0. See NOTICE. */
(() => {
  'use strict';
  const chamber = document.getElementById('chamber');
  if (!chamber) return;
  const $ = s => chamber.querySelector(s);
  const narrow = matchMedia('(max-width:900px), (pointer:coarse)');
  const panel = $('#ch-panel'), art = $('#ch-art'), stage = $('#ch-stage');
  const explore = $('#ch-explore'), choices = $('#ch-topics'), map = $('#ch-map');
  const fallback = $('#ch-fallback'), say = $('#ch-announce'), close = $('#ch-close');
  const topics = new Map();
  let selected = null, expanded = false, hover = null, attention = null;

  const root = document.documentElement;
  const back = document.createElement('a');
  back.id = 'ch-back';
  back.className = 'surface-text-link';
  back.href = '#ch-stage';
  back.textContent = 'Back to image';
  stage.tabIndex = -1;
  stage.setAttribute('role','group');
  stage.setAttribute('aria-label','Chamber illustration');

  let compactOpen = true;
  function placeMaterial() {
    // Standard material on the page. Protect text on the light illustration.
    chamber.dataset.glass = chamber.classList.contains('over') ? 'boost' : 'ds';
  }
  function safeTop() {
    const fade=document.querySelector('.surface-nav-fade');
    return root.dataset.surfaceNavMode==='desktop' && fade ? Math.ceil(fade.getBoundingClientRect().height) : 0;
  }
  function disclosure() {
    const inline = narrow.matches;
    choices.hidden = inline ? !compactOpen : !expanded;
    explore.setAttribute('aria-expanded', String(!choices.hidden));
  }

  function trace() {
    for (const t of topics.values()) {
      t.region.classList.toggle('selected',t === selected);
      t.region.classList.toggle('trace',t === hover || t === attention);
      t.button.setAttribute('aria-pressed',String(t === selected));
    }
  }

  function revealPicture(force=false) {
    if(window.visualViewport && visualViewport.scale>1)return;
    const img = stage.getBoundingClientRect();
    const end = panel.hidden ? img.bottom : panel.getBoundingClientRect().bottom;
    const top = safeTop()+12;
    const floor = innerHeight - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingBottom)||0) - 6;
    if(force || img.top<top || end>floor)window.scrollBy({top:img.top-top,behavior:'instant'});
  }
  back.onclick=e=>{e.preventDefault();stage.focus({preventScroll:true});revealPicture(true)};
  function orderPanel(){
    const active=panel.contains(document.activeElement)?document.activeElement:null;
    const inline = !chamber.classList.contains('over');
    if (inline && panel.previousElementSibling!==null) $('.bar').before(panel);
    if (!inline && panel.previousElementSibling!==say) say.after(panel);
    if (selected) {
      if (back.parentNode!==selected.answer.querySelector('.read')) selected.answer.querySelector('.read').append(back);
    }
    else back.remove();
    placeMaterial();
    if(active && document.activeElement!==active) (active.isConnected ? active : close).focus({preventScroll:true});
  }
  function showTopic(t) {
    expanded = true;
    compactOpen = true;
    selected = t;
    updateExercise(t);
    disclosure();
    panel.querySelector('h3').textContent = t.name;
    panel.querySelector('.content').replaceChildren(t.answer);
    panel.hidden = false;
    say.textContent = t.name + '. ' + t.answer.querySelector('h4').textContent;
    trace();
    orderPanel();
    if(!chamber.classList.contains('over')) {
      revealPicture();
      return;
    }
    // Only scroll if the reader otherwise can't see the answer.
    const r = panel.getBoundingClientRect();
    const root = getComputedStyle(document.documentElement);
    const top = parseFloat(root.scrollPaddingTop) || 0;
    const bottom = parseFloat(root.scrollPaddingBottom) || 0;
    if (window.visualViewport && window.visualViewport.scale > 1) return;
    if (r.bottom > window.innerHeight - bottom || r.top < top) {
      panel.scrollIntoView({block: 'nearest',inline:'nearest',behavior:'instant'});
    }
  }

  function inView(node) {
    const r = node.getBoundingClientRect();
    const foot = parseFloat(getComputedStyle(root).scrollPaddingBottom) || 0;
    return r.top >= safeTop() && r.bottom <= innerHeight - foot - 6;
  }

  function focusAnswer(topic) {
    // On short screens the illustration and its controls cannot fit together.
    // Keep the answer in view and give focus to a visible control.
    const target = chamber.classList.contains('over') && inView(topic.button) ? topic.button : close;
    target.focus({preventScroll:true});
    if (!inView(target)) {
      const y = panel.getBoundingClientRect().top - safeTop() - 8;
      window.scrollBy({top:y, behavior:'instant'});
      if (!inView(target)) target.scrollIntoView({block:'center',behavior:'instant'});
    }
  }

  function dismiss(restore = true) {
    const prev = selected;
    selected = null;
    updateExercise(null);
    panel.hidden = true;
    hover = null;
    attention = null;
    say.textContent = '';
    trace();
    back.remove();
    if(prev && restore && choices.hidden && !explore.hidden) {
      explore.focus({preventScroll:true});
      const rect=explore.getBoundingClientRect();
      const inset=parseFloat(getComputedStyle(root).scrollPaddingBottom)||0;
      if(rect.top<safeTop() || rect.bottom>innerHeight-inset-6)
        explore.scrollIntoView({block:'center',behavior:'instant'});
      return;
    }
    if(prev && restore && !chamber.classList.contains('over')){
      prev.button.focus({preventScroll:true});
      attention = prev.button.matches(':focus-visible') ? prev : null;
      trace();
      revealPicture();
      if (!inView(prev.button) && !inView(stage)) {
        prev.button.scrollIntoView({block:'center',behavior:'instant'});
      } else if (!inView(prev.button)) {
        stage.focus({preventScroll:true});
        if(stage.matches(':focus-visible')) {
          attention=prev;trace();
          stage.addEventListener('blur',()=>{if(attention===prev){attention=null;trace()}},{once:true});
        }
      }
      return;
    }
    if (prev && restore) {
      prev.button.focus({preventScroll:true});
      // Escape on the already focused topic won't dispatch a second focus event.
      attention = prev.button.matches(':focus-visible') ? prev : null;
      trace();
      if (!inView(prev.button)) prev.button.scrollIntoView({block:'center',behavior:'instant'});
    }
  }

  // Measure the longest explanation, including its actual font and wrapping.
  // Keep the same position and height for every topic above the beam.
  const meter = document.createElement('div');
  meter.id = 'ch-meter';
  meter.inert = true;
  meter.setAttribute('aria-hidden','true');
  function place() {
    const box = stage.getBoundingClientRect();
    let fits = box.width >= 960 && !narrow.matches;
    if (fits) {
      const clones = Array.from(topics.values(),t => {
        const clone = panel.cloneNode(true);
        clone.removeAttribute('id');
        clone.removeAttribute('aria-labelledby');
        clone.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
        clone.hidden = false;
        clone.querySelector('h3').textContent = t.name;
        clone.querySelector('.content').replaceChildren(t.answer.cloneNode(true));
        const links=clone.querySelector('.read');
        if (!links.querySelector('#ch-back')) links.append(back.cloneNode(true));
        links.querySelector('#ch-back')?.removeAttribute('id');
        return clone;
      });
      meter.replaceChildren(...clones);
      const h = Math.ceil(Math.max(...clones.map(item => item.getBoundingClientRect().height)));
      fits = h <= .36 * box.height && clones.every(item => item.scrollWidth <= item.clientWidth);
      meter.replaceChildren();
      chamber.style.setProperty('--inset-y',(box.height * .04) + 'px');
      chamber.style.setProperty('--box-h',h + 'px');
    }
    chamber.classList.toggle('over',fits);
    orderPanel();
    if (!tray.hidden && document.activeElement===rule && !inView(rule) && !(window.visualViewport && visualViewport.scale>1)) {
      rule.scrollIntoView({block:'center',behavior:'instant'});
    }
  }

  function wire(t) {
    const button = t.button;
    button.type = 'button';
    button.textContent = t.name;
    button.dataset.topic = t.key;
    button.className = 'surface-choice';
    button.setAttribute('aria-controls','ch-panel');
    button.onclick = () => {
      if(t === selected) return dismiss();
      showTopic(t);
      focusAnswer(t);
    };
    button.onfocus = () => {attention = button.matches(':focus-visible') ? t : null; trace()};
    button.onblur = () => {attention = null;trace()};
    button.onkeydown = event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const list = Array.from(topics.values()), i = list.indexOf(t);
      const dx = {ArrowLeft:-1,ArrowRight:1}[event.key];
      if (dx) {event.preventDefault();list[(i + dx + list.length) % list.length].button.focus()}
    };
    for(const target of [button,t.region]) {
      target.addEventListener('pointerenter', event => {
        if(event.pointerType !== 'touch' && matchMedia('(any-hover: hover)').matches) {hover=t;trace()}
      });
      target.addEventListener('pointerleave', () => {if(hover===t){hover=null;trace()}});
    }
    choices.append(button);
  }

  const tray = $('#try'), rule = $('#rule'), posters = $('#posters');
  function updateExercise(topic) {
    tray.hidden = !['aperture','variance'].includes(topic?.key);
    $('#prompt').hidden = !tray.hidden;
  }
  function setupExercise() {
    const count = $('#count'), lesson = $('#lesson');
    tray.querySelector('.bottom-links').before(posters);
    function reflect(tight) {
      rule.setAttribute('aria-checked',String(tight));
      chamber.dataset.tight=String(tight);
      let n = 0;
      for(const sign of posters.children) {
        const accepted = !tight || sign.dataset.first==='TONIGHT';
        sign.setAttribute('aria-hidden',String(!accepted));
        if(accepted) n++;
      }
      posters.setAttribute('aria-label',n+' permitted signs');
      count.textContent=n+' of 6 signs';
      lesson.textContent=tight ? 'Narrowing the possibilities still leaves a choice.' : 'Any line can come first.';
      topics.get('execution').answer.querySelector('.current').textContent=tight
        ? 'With TONIGHT fixed at the top, there is one permitted first line and one pair of signs.'
        : 'With all three first lines available, you get three pairs of signs.';
    }
    rule.onclick = () => {
      rule.focus({preventScroll:true});
      reflect(rule.getAttribute('aria-checked')!=='true');
      say.textContent=count.textContent+'. '+lesson.textContent;
    };
    for(const t of topics.values()) {
      const link=t.answer.querySelector('.compare');
      if(link) link.onclick=e=>{
        e.preventDefault();
        rule.focus({preventScroll:true});
        tray.scrollIntoView({block:'start',behavior:'instant'});
      };
    }
    $('.return').onclick=()=>{
      stage.focus({preventScroll:true});
      revealPicture(true);
    };
    reflect(false);
  }
  function setupZoom() {
    const open=$('#ch-full'), dialog=document.getElementById('full-view');
    const viewer=dialog.querySelector('.full-art'), pane=dialog.querySelector('.pan');
    const zoom=dialog.querySelector('#zoom');
    function scale(actual, x=.5, y=.5) {
      viewer.classList.toggle('actual',actual);
      zoom.textContent=actual?'Fit image':'Actual size';
      pane.scrollLeft=viewer.offsetWidth*x-pane.clientWidth*.5;
      pane.scrollTop=viewer.offsetHeight*y-pane.clientHeight*.5;
    }
    open.hidden=false;
    open.onclick=()=>{
      if(!viewer.childElementCount){
        const image=art.cloneNode();
        image.removeAttribute('id');
        viewer.append(image);
        viewer.insertAdjacentHTML('beforeend',$('.labels').outerHTML.replaceAll('mask-','zoom-mask-'));
      }
      dialog.showModal();
      scale(false);
    };
    dialog.querySelector('#full-close').onclick=()=>dialog.close();
    dialog.addEventListener('close',()=>open.focus({preventScroll:true}));
    zoom.onclick=()=>scale(!viewer.classList.contains('actual'));
    viewer.onclick=e=>{
      const r=viewer.getBoundingClientRect();
      scale(!viewer.classList.contains('actual'),(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
    };
  }
  function enhance() {
    // Leave the native links, disclosures and articles intact if enhancement cannot run.
    if (!window.HTMLDialogElement?.prototype.showModal || !document.fonts) return;
    if(art.naturalWidth !== 2720 || art.naturalHeight !== 1530) {stage.classList.add('failed');return}
    // A slow image may arrive while someone is reading or navigating the disclosures.
    // Wait for all of them to close and focus to leave before replacing the controls.
    if(fallback.contains(document.activeElement) || fallback.querySelector('details[open]')) {
      const retry = () => {
        fallback.removeEventListener('toggle',retry,true);
        fallback.removeEventListener('focusout',retry);
        requestAnimationFrame(enhance);
      };
      fallback.addEventListener('toggle',retry,true);
      fallback.addEventListener('focusout',retry);
      return;
    }
    for(const detail of fallback.querySelectorAll('details')) {
      const key = detail.dataset.key;
      const region = map.querySelector('[data-region="'+key+'"]');
      const name = detail.querySelector('summary').textContent;
      const answer = detail.querySelector('.answer');
      if(!region || !name || !answer || topics.has(key)) return;
      topics.set(key,{key, region, name, answer, button:document.createElement('button')});
    }
    if(topics.size !== 7) return;
    topics.forEach(wire);

    // On touch screens a browser can retarget a click to a nearby tiny shape.
    // Use the original contact point. Never claim a drag or pinch as a tap.
    let touch;
    const regionOf = node => node?.closest('[data-region]')?.dataset.region;
    stage.addEventListener('pointerdown', e => {
      touch = undefined;
      if(e.pointerType !== 'touch' || !stage.contains(e.target)) return;
      hover = null;
      touch = e.isPrimary ? {key:regionOf(document.elementFromPoint(e.clientX,e.clientY))} : {};
    },{capture:true,passive:true});
    stage.addEventListener('pointercancel', () => {touch = {}});
    stage.addEventListener('click',e => {
      const key = touch ? touch.key : regionOf(e.target);
      touch = undefined;
      if(!topics.has(key)) return;
      const topic = topics.get(key);
      attention = null;
      showTopic(topic);
      focusAnswer(topic);
    });
    explore.onclick = () => {
      if(narrow.matches) {
        compactOpen=!compactOpen;
        disclosure();
        return;
      }
      expanded = !expanded;
      if (!expanded) dismiss(false);
      disclosure();
    };
    close.onclick = () => dismiss();
    chamber.addEventListener('keydown',event => {
      if(event.key !== 'Escape' || event.defaultPrevented) return;
      if(selected) dismiss();
      else if(expanded && !narrow.matches) {
        expanded=false; disclosure(); explore.focus({preventScroll:true});
      }
    });
    narrow.addEventListener('change', () => {disclosure();place()});
    chamber.querySelector('figcaption').append(meter);
    let frame = 0;
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(() => {frame = 0; place()});
    };
    window.addEventListener('resize',schedule, {passive:true});
    if(window.ResizeObserver) {
      const observer = new ResizeObserver(schedule);
      observer.observe(stage);
      observer.observe($('.cue'));
      observer.observe($('#ch-full'));
    }
    document.fonts.ready.then(schedule);
    document.fonts.addEventListener('loadingdone',schedule);
    $('#ch-caption').hidden = true;
    explore.hidden = false;
    setupExercise();
    setupZoom();
    map.removeAttribute('hidden');
    fallback.remove();
    $('.cue').hidden = false;
    disclosure(); trace(); place();
    chamber.dataset.ready = 'true';
  }
  if(art.complete) enhance();
  else {
    art.addEventListener('load',enhance,{once:true});
    art.addEventListener('error',()=>stage.classList.add('failed'),{once:true});
  }
})();
