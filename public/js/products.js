function watchSvg(color) {
  const safe = /^#[0-9a-fA-F]{6}$/.test(color) ? color : '#1f3a5f';
  const r = parseInt(safe.slice(1, 3), 16), g = parseInt(safe.slice(3, 5), 16), b = parseInt(safe.slice(5, 7), 16);
  const light = (r * 299 + g * 587 + b * 114) / 1000 > 140;
  const mark = light ? '#12202d' : '#f3ead8';
  let ticks = '';
  for (let i = 0; i < 12; i++) {
    ticks += `<line x1="0" y1="-47" x2="0" y2="${i % 3 === 0 ? -38 : -42}" transform="rotate(${i * 30})"/>`;
  }
  return `<svg viewBox="0 0 200 240" role="img" aria-label="Watch">
    <rect x="68" y="0" width="64" height="70" rx="8" fill="#222a31"/>
    <rect x="68" y="170" width="64" height="70" rx="8" fill="#222a31"/>
    <g transform="translate(100 120)">
      <rect x="58" y="-5" width="10" height="10" rx="2" fill="#8a6d35"/>
      <circle r="60" fill="#c9b27c" stroke="#8a6d35" stroke-width="2"/>
      <circle r="52" fill="${safe}"/>
      <g stroke="${mark}" stroke-width="2.5" stroke-linecap="round">${ticks}
        <line y2="-24" transform="rotate(305)" stroke-width="4"/>
        <line y2="-36" transform="rotate(60)" stroke-width="3"/>
      </g>
      <circle r="4" fill="#a98445"/>
    </g></svg>`;
}

function makeCard(p) {
  const card = document.createElement('article');
  card.className = 'card';

  // ---- picture ----
  const pic = document.createElement('div');
  pic.className = 'pic';

  const saved = p.image && /^(https?:\/\/|\/)/.test(p.image) ? p.image : null;
  const autoName = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');   

  const img = document.createElement('img');
  img.src = saved || '/images/watches/' + autoName + '.jpg';
  img.alt = p.name;
  img.onerror = () => { pic.innerHTML = watchSvg(p.color); };          
  pic.appendChild(img);

  const info = document.createElement('div');
  info.className = 'info';
  const name = document.createElement('h3');
  name.textContent = p.name;
  const desc = document.createElement('p');
  desc.className = 'desc';
  desc.textContent = p.description || '';
  const price = document.createElement('p');
  price.className = 'price';
  price.textContent = '₹' + Number(p.price).toLocaleString('en-IN');
  const btn = document.createElement('button');
  btn.className = 'btn';
  btn.textContent = 'Buy Now';
  btn.addEventListener('click', () => showToast(p.name + ' added to your order'));

  info.append(name, desc, price, btn);
  card.append(pic, info);
  return card;
}

async function loadProducts() {
  const grid = document.getElementById('products');
  try {
    const res = await fetch('/api/products');
    if (!res.ok) throw new Error('Server answered with status ' + res.status);
    const products = await res.json();

    grid.textContent = '';                                
    if (!products.length) {
      grid.textContent = 'No watches yet. Run "node seed.js" once.';
      return;
    }
    products.forEach((p) => grid.appendChild(makeCard(p)));
  } catch (err) {
    console.log('Watch loading error:', err);            
    grid.textContent = 'Could not load watches. Please try again.';
  }
}
loadProducts();