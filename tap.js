// A light tap in the hand for everything you can press, on all pages. Without this file the pages work the same, only without the tap.
// Android vibrates. Safari on iPhone can't, but its own switch control (iOS 17.4 and later) gives a tick when a real finger flips it,
// so each part carries an invisible label with a hidden switch in it. Script clicks give no tick, only real ones.
{
document.addEventListener('touchstart',()=>{},{passive:true}); // lets iPhones show the pressed look
const parts='button,a[href],summary,#fan';
if(navigator.vibrate)document.addEventListener('click',e=>{if(e.isTrusted&&e.target.closest(parts))navigator.vibrate(10)},true);
else if('switch' in HTMLInputElement.prototype&&navigator.maxTouchPoints>0){
const css=document.createElement('style');
css.textContent='.tap{position:absolute;inset:0;z-index:1;touch-action:manipulation;-webkit-tap-highlight-color:transparent}#fan>.tap{z-index:5000;touch-action:pan-y}.tap.in-text{position:static;cursor:inherit}.tap input{position:absolute;width:1px;height:1px;margin:0;visibility:hidden}';
document.head.append(css);
// The label takes the tap, so links and questions are opened from here, once the switch has had its click.
const pass=e=>{const label=e.currentTarget,p=label.parentElement;
if(p.matches('a')){e.stopPropagation();const to=p.getAttribute('href');if(to===null)return;p.removeAttribute('href');setTimeout(()=>{p.setAttribute('href',to);p.click()})}
else if(p.matches('summary')){const d=p.parentElement,was=d.open;setTimeout(()=>{if(d.open===was)d.open=!was})}};
const add=()=>{for(const p of document.querySelectorAll(parts)){
// Links that leave Safari for the App Store or Mail stay untouched: iPhones want the finger on the link itself.
if(p.querySelector(':scope>.tap')||p.matches('a[href^="mailto:"],a[href*="apps.apple.com"]'))continue;
const text=p.matches('a')&&!p.children.length&&getComputedStyle(p).display==='inline';
const l=document.createElement('label'),s=document.createElement('input');l.className='tap';
// A link in running text can break over two lines, so there the label goes around the words. Anywhere else it lies on top.
if(text){l.className='tap in-text';l.append(...p.childNodes)}else{l.setAttribute('aria-hidden','true');if(getComputedStyle(p).position==='static')p.style.position='relative'}

s.type='checkbox';s.setAttribute('switch','');s.tabIndex=-1;s.addEventListener('click',e=>e.stopPropagation());l.addEventListener('click',pass);l.append(s);p.append(l)}};
add();new MutationObserver(add).observe(document.body,{childList:true,subtree:true})}
}
