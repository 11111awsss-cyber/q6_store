
let config;
let cart = [];

fetch('config.json')
.then(r=>r.json())
.then(data=>{
  config = data;
  renderProducts();
});

function renderProducts(){
  const container = document.getElementById('products');
  config.products.forEach(p=>{
    const div = document.createElement('div');
    div.className='card';
    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>${p.price} ${p.currency}</p>
      <button onclick="add('${p.name}',${p.price})">إضافة</button>
    `;
    container.appendChild(div);
  });
}

function add(name,price){
  cart.push({name,price});
  renderCart();
}

function renderCart(){
  let html='';
  let total=0;

  cart.forEach(i=>{
    html+=i.name+' - '+i.price+'<br>';
    total+=i.price;
  });

  document.getElementById('cart').innerHTML=html;
  document.getElementById('total').innerText='Total: '+total;
}

function checkout(){
  alert(
`Payment Methods:
- PayPal
- Crypto
- Visa/MasterCard
- Apple Pay
- Click
- Zain Cash

(هنا يتم ربط API لاحقاً)`
  );
}
