const picker=document.querySelector('#screen'),width=document.querySelector('#width'),frame=document.querySelector('iframe');
const list=Array.from(picker.options,o=>o.value);
function fit(){frame.style.maxWidth=width.value}
function show(file){
    if(!list.includes(file)) file='overview.html';
    frame.src=file;
}
function sync(){
    const doc=frame.contentDocument;
    if(!doc?.querySelector('.sample')) return;
    const file=doc.location.pathname.split('/').pop();
    if(!list.includes(file)) return;
    picker.value=file;
    frame.title=picker.selectedOptions[0].textContent;
    document.title=frame.title+' · Epicwin preview';
    history.replaceState(null,'','#'+file.slice(0,-5));
    for(const link of document.querySelectorAll('nav a')){
        const next=list[(picker.selectedIndex+Number(link.dataset.step)+list.length)%list.length];
        link.href='#'+next.slice(0,-5);
    }
    doc.querySelector('.sample').hidden=true;
    const menu=doc.querySelector('.mobile-menu');
    if(menu){
        doc.addEventListener('click',e=>{if(!menu.contains(e.target)) menu.open=false});
        doc.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});
    }
    if(doc.location.hash==='#csv') doc.querySelector('#csv')?.setAttribute('open','');
}
function navigate(){show(location.hash.slice(1)+'.html')}
frame.addEventListener('load',sync);
addEventListener('hashchange',navigate);
width.addEventListener('change',fit);
picker.addEventListener('change',()=>show(picker.value));
fit();navigate();
