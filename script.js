let menuOpen=false;
let cart=[];
let productsData = {
  electronics: [
    {name:"Mobile", price:15000, img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"},
    {name:"Laptop", price:55000, img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8"}
  ],
  clothes: [
    {name:"T-Shirt", price:500, img:"https://images.unsplash.com/photo-1520975916090-3105956dac38"},
    {name:"Jeans", price:1200, img:"https://images.unsplash.com/photo-1542272605-7e9c30f31c2f"}
  ]
};

const menu=document.getElementById("menu");
const main=document.getElementById("main");
const cartCount=document.getElementById("cartCount");
const cartItems=document.getElementById("cartItems");
const totalEl=document.getElementById("total");
const orderMsg=document.getElementById("orderMsg");
const loginMsg=document.getElementById("loginMsg");
const productsContainer=document.getElementById("productsContainer");
const categoryTitle=document.getElementById("categoryTitle");

// MENU TOGGLE
function toggleMenu(){
  menu.style.transform = menuOpen ? "translateX(-220px)" : "translateX(0)";
  main.style.marginLeft = menuOpen ? "0" : "220px";
  menuOpen=!menuOpen;
}

// SHOW SECTION
function showSection(id){
  document.querySelectorAll(".section").forEach(s=>s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  toggleMenu();
}

// SHOW CATEGORY PRODUCTS
function showCategory(category){
  showSection('productsArea');
  categoryTitle.innerText = category.charAt(0).toUpperCase() + category.slice(1);
  renderProducts(productsData[category]);
}

// RENDER PRODUCTS
function renderProducts(products){
  productsContainer.innerHTML="";
  products.forEach(p=>{
    const card=document.createElement('div');
    card.className="card";
    card.innerHTML=`<img src="${p.img}" alt="${p.name}"><h3>${p.name}</h3><p>₹${p.price}</p>
    <button onclick="addToCart('${p.name}',${p.price})">Add</button>`;
    productsContainer.appendChild(card);
  });
}

// SEARCH FUNCTION
function searchProduct(){
  const query=document.getElementById("searchInput").value.toLowerCase();
  let allProducts = [...productsData.electronics, ...productsData.clothes];
  let filtered = allProducts.filter(p=>p.name.toLowerCase().includes(query));
  showSection('productsArea');
  categoryTitle.innerText = query ? `Search: ${query}` : 'Products';
  renderProducts(filtered);
}

// CART FUNCTIONS
function addToCart(name,price){
  let item=cart.find(i=>i.name===name);
  if(item) item.qty++;
  else cart.push({name,price,qty:1});
  updateCart();
}

function updateCart(){
  cartItems.innerHTML="";
  let total=0,count=0;
  cart.forEach((item,index)=>{
    total+=item.price*item.qty;
    count+=item.qty;
    cartItems.innerHTML+=`
      <div class="cart-item">
        <b>${item.name}</b> - ₹${item.price} × ${item.qty}<br>
        <button onclick="changeQty(${index},1)">+</button>
        <button onclick="changeQty(${index},-1)">−</button>
        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });
  cartCount.innerText=count;
  totalEl.innerText=total;
}

function changeQty(index,change){
  cart[index].qty+=change;
  if(cart[index].qty<=0) cart.splice(index,1);
  updateCart();
}

function removeItem(index){
  cart.splice(index,1);
  updateCart();
}

// PLACE ORDER
function placeOrder(){
  const name=document.getElementById("name").value;
  const address=document.getElementById("address").value;
  const phone=document.getElementById("phone").value;
  if(cart.length===0){ orderMsg.innerText="Cart is empty!"; return; }
  if(!name||!address||!phone){ orderMsg.innerText="Fill all details!"; return; }
  cart=[]; updateCart();
  document.getElementById("name").value="";
  document.getElementById("address").value="";
  document.getElementById("phone").value="";
  orderMsg.innerText="✅ Order Placed Successfully!";
}

// LOGIN DEMO
function login(){
  const username=document.getElementById("loginUsername").value;
  const password=document.getElementById("loginPassword").value;
  if(username && password){ showSection('home'); loginMsg.innerText=""; }
  else loginMsg.innerText="Enter username and password!";
}
