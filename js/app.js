document.addEventListener('DOMContentLoaded', ()=>{
  const navBtns = document.querySelectorAll('.nav-btn');
  const sections = document.querySelectorAll('.tab-section');

  function showSection(id){
    sections.forEach(s=> s.id===id ? s.classList.remove('hidden') : s.classList.add('hidden'));
    navBtns.forEach(b=> b.dataset.target===id ? b.classList.add('active') : b.classList.remove('active'));
    window.scrollTo({top:0,behavior:'smooth'});
  }

  navBtns.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const t = btn.dataset.target;
      showSection(t);
    })
  })

  // CTA links
  document.querySelectorAll('[data-target]').forEach(el=>{
    el.addEventListener('click', (e)=>{
      const t = e.currentTarget.dataset.target;
      if(t) showSection(t);
    })
  })

  // Mascote Interativo - Coelho Roxo
  const mascotContainer = document.getElementById('mascot-container');
  const mascotBubble = document.querySelector('.mascot-bubble');
  const messages = [
    'Bem-vindo à Loja de Carros!',
    'Encontre o carro dos seus sonhos! 🚗',
    'Aproveite nossas ofertas incríveis! 🎉',
    'Quer agendar um test drive? 🏁',
    'Adorei sua visita! 💜',
    'Sou um coelho roxo muito feliz! 🐰'
  ];

  let messageIndex = 0;

  if(mascotContainer) {
    mascotContainer.addEventListener('click', ()=>{
      mascotBubble.textContent = messages[messageIndex % messages.length];
      messageIndex++;
      mascotContainer.style.animation = 'none';
      setTimeout(()=>{
        mascotContainer.style.animation = 'bounce 2.5s ease-in-out infinite';
      }, 10);
    });
  }

  // Sample inventory data
  const inventory = [
    {id:1, title:'Sport Coupe 2022', price:'R$ 129.900', img:'./images/site.png', km:'12.000 km', color:'Vermelho'},
    {id:2, title:'SUV Explorer 2021', price:'R$ 189.000', img:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=60', km:'40.000 km', color:'Preto'},
    {id:3, title:'Hatch Compact 2023', price:'R$ 69.900', img:'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=60', km:'3.200 km', color:'Azul'},
    {id:4, title:'Pickup Utility 2020', price:'R$ 149.500', img:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=60', km:'85.000 km', color:'Branco'}
  ];

  const grid = document.getElementById('inventory-grid');
  inventory.forEach(car=>{
    const card = document.createElement('article');
    card.className='card';
    card.innerHTML = `
      <img class="car-img" src="${car.img}" alt="${car.title}">
      <h3>${car.title}</h3>
      <p class="price">${car.price}</p>
      <p class="muted">${car.km} · ${car.color}</p>
      <div style="margin-top:10px;display:flex;gap:8px">
        <button class="btn btn-primary" style="padding:8px 12px">Ver Detalhes</button>
        <button class="btn" style="background:rgba(255,255,255,0.06);color:white">Agendar Test Drive</button>
      </div>
    `;
    grid.appendChild(card);
  })

  // Contact form
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = new FormData(form);
    // Simples feedback — em app real aqui enviaria ao servidor
    alert('Obrigado, ' + (data.get('name')||'') + '! Sua mensagem foi enviada.');
    form.reset();
  })

})
