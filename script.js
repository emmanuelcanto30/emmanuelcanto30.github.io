(function(){
  const buttons=document.querySelectorAll('[data-language-button]');
  const languageFromURL=new URLSearchParams(location.search).get('lang');
  function setLanguage(lang,update){
    const en=lang==='en';document.body.classList.toggle('lang-en',en);document.body.classList.toggle('lang-es',!en);
    document.documentElement.lang=en?'en':'es';
    const title=document.documentElement.dataset[en?'titleEn':'titleEs'];if(title)document.title=title;
    buttons.forEach(b=>{const active=b.dataset.languageButton===lang;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
    document.querySelectorAll('a[href]').forEach(a=>{
      const original=a.getAttribute('href');if(original.startsWith('#')||original.includes(':')||original.startsWith('//'))return;
      const path=new URL(original,location.href);if(en)path.searchParams.set('lang','en');else path.searchParams.delete('lang');
      a.setAttribute('href',path.pathname.split('/').pop()+path.search+path.hash);
    });
    if(update){const url=new URL(location.href);if(en)url.searchParams.set('lang','en');else url.searchParams.delete('lang');history.replaceState(null,'',url);}
  }
  buttons.forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.languageButton,true)));
  setLanguage(languageFromURL==='en'?'en':'es',false);
})();
