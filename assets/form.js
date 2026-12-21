for (const form of document.querySelectorAll('.zgl')) {
  const button = form.querySelector('button[type=submit]');
  const status = form.querySelector('[role=status]');
  const files = new Map();
  const mini = form.querySelector('.mini');
  let busy = false;
  function remove(file) {
    URL.revokeObjectURL(files.get(file).src);
    files.get(file).parentElement.remove();
    files.delete(file);
    status.textContent = '';
  }
  form.oninput = () => { if (!busy) status.textContent = ''; };
  for (const input of form.querySelectorAll('[type=file]')) input.onchange = () => {
    const chosen = Array.from(input.files);
    input.value = '';
    for (const f of chosen) {
      if (!['image/jpeg','image/webp','image/png'].includes(f.type) || !f.size || f.size > 5000000) {
        status.textContent = 'Wybierz JPG, PNG lub WebP do 5 MB. Możesz też użyć MMS.';
        continue;
      }
      if (files.size >= 4 || [...files.keys(),f].reduce((n,x)=>n+x.size,0)>10000000) {
        status.textContent = 'Limit wynosi 4 zdjęcia i 10 MB łącznie. Usuń zdjęcie lub wybierz mniejsze.';
        break;
      }
      const box = document.createElement('div'), img = new Image(), del = document.createElement('button');
      img.alt = 'Podgląd ' + f.name;
      img.onerror = () => { if(files.has(f)) remove(f); status.textContent='Nie można odczytać zdjęcia.'; };
      img.src = URL.createObjectURL(f);
      files.set(f,img);
      del.type='button';
      del.textContent='Usuń';
      del.setAttribute('aria-label','Usuń ' + f.name);
      del.onclick=()=>remove(f);
      box.append(img,del);
      mini.append(box);
    }
  };
  form.onsubmit = async e => {
    e.preventDefault();
    if (busy) return;
    const data = new FormData();
    for(const input of form.querySelectorAll('[data-key]')) data.set(input.dataset.key,input.value.trim());
    if(!/^(?:\+?48)?[1-9]\d{8}$/.test(data.get('phone').replace(/[ -]/g,''))) {
      status.textContent='Wpisz 9 cyfr polskiego numeru, opcjonalnie z +48.';
      return;
    }
    const city=data.get('city');
    if ((mini || city) && !/^\p{L}[\p{L} .’'-]{1,79}$/u.test(city)) {
      status.textContent='Podaj miejscowość bez adresu.';
      return;
    }
    if (mini && !files.size) { status.textContent='Dodaj co najmniej jedno zdjęcie.'; return; }
    data.set('kind',form.id);
    for(const f of files.keys()) data.append('images[]',f,'foto');
    if (!window.przekaz) { status.textContent='Demo sprawdzone. Niczego nie wysłano.'; return; }
    busy=true;
    for(const x of form.elements) x.disabled=true;
    status.textContent='Wysyłanie…';
    try {
      const result=await window.przekaz(data);
      if(result.ok) {
        form.reset();
        for(const f of files.keys()) remove(f);
      }
      status.textContent=result.message;
    } catch {
      status.textContent='Nie można potwierdzić wysyłki. Zadzwoń pod 730 043 479.';
    } finally {
      busy=false;
      for(const x of form.elements) x.disabled=false;
    }
  };
  button.disabled=false;
}
