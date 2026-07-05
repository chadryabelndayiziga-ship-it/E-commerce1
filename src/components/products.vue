<template>
    <div class="product-app">
        <div class="product-filter">
            <p>Categories</p> 
        <button @click="filter = 'all'" :class="filter === 'all' ? 'filter-active' : ''">all</button>
        <button @click="filter = 'running shoes'" :class="filter === 'running shoes' ? 'filter-active' : ''">running shoes</button>
        <button @click="filter = 'soccer cleats'" :class="filter === 'soccer cleats' ? 'filter-active' : ''">soccer cleats</button>
        <button @click="filter = 'sneakers'" :class="filter === 'sneakers' ? 'filter-active' : ''">sneakers</button>
       <button class="cart-btn"><router-link to="/ProductSelect">🛒 {{ cart.length }}</router-link></button>
        </div>
         <div class="back-link">
            <router-link to="/">🏠Home</router-link>
         </div>

         <div v-if="showMessage" :class="['toast', messageType]">
           {{ messageText }}
         </div>

    <div class="product-list">
        <div class="product-card" v-for="product in filteredProducts" :key="product.id">
             <button 
              class="product-favorite" 
             :class="product.favorite ? 'product-active' : ''" 
              aria-label="Favorite"
              @click="toggleFavorite(product.id)">
              ★ 
            </button>
            <img :src="product.image" alt="Product Image" class="product-image">
            <div class="product-info">
                <h2>{{ product.name }}</h2>
                <p>{{ product.genre }}</p>
                <p>${{ product.price.toFixed(2) }}</p>
            </div>
            <button class="add-to-cart-btn" @click="addToCart(product)">Add to Cart 🛒</button>
            <button class="buy-prod">Buy</button>
        </div>
    </div>
    </div>
</template>
<script>
import { products, cart } from '../data/products'
export default {
    data(){
      return{
        filter:'all',
        products,
        cart,
        showMessage: false,
        messageText: '',
        messageType: 'success',
        messageTimer: null,
      }
    },
     computed: {
    filteredProducts() {
      let filtered = this.products
      if (this.filter !== 'all') {
        filtered = filtered.filter((product) => product.genre.toLowerCase().includes(this.filter.toLowerCase()))
      }
      return filtered
    }
  },
  methods:{
    toggleFavorite(id){
        const productIndex=this.products.findIndex((product) => product.id === id)
        if (productIndex !==-1){
            this.products[productIndex].favorite = !this.products[productIndex].favorite
        }
    },
     addToCart(product){
        const alreadyExists = this.cart.some((item) => item.id === product.id)
        if (!alreadyExists) {
          this.cart.push(product)
          this.notify('Produit ajouté au panier.', 'success')
        } else {
          this.notify('Ce produit est déjà dans le panier.', 'warning')
        }
    },
    notify(text, type = 'success') {
      clearTimeout(this.messageTimer)
      this.messageText = text
      this.messageType = type
      this.showMessage = true
      this.messageTimer = setTimeout(() => {
        this.showMessage = false
      }, 2500)
    },
  }
}
</script>
<style>
.product-app{
    gap:90px;
    padding:20px;
    background-color:white;
  
}
.product-filter{
    background-color:#1e293b;
    border-radius:20px;
    width:100%;
    display:flex;
    gap:20px;
    position: sticky;
    z-index: 1000;
    top: 20px;
    align-self:flex-start;
    height: 60px;
}
.product-filter p{
    color:white;
    margin-left:20px;
    margin-top: 20px;
}
.product-filter button{
    display:grid;
    width:21%;
    padding:5px;
    background-color:#0f172a;
    color:white;
    border:none;
    border-radius:15px;
    cursor:pointer;
    gap:10px;
    height:40px;
    margin-top: 10px;
   

}
.product-list{
    display:flex;
    gap:20px;
    flex-wrap:wrap;
   min-height: 100vh;

}
.product-card{
    background-color:aliceblue;
    padding:20px;
    border-radius:10px;
    width:270px;
    text-align:center;
    margin-top: 15px;
    border-radius: 15px;
}
.product-image{
    width:100%;
    height:auto;
    margin-bottom:10px;
    background-color:#f0f0f0;
    border-radius:15px;
    
}
.product-info h2{
    font-size:18px;
    margin-bottom:5px;
     color:#0f172a
}
.product-info p{
    margin-bottom:5px;
    color:#0f172a
}
.add-to-cart-btn,
.buy-prod{
    padding:10px;
    margin-top:0px;
    width:100%;
    border:none;
    border-radius:15px;
    cursor:pointer;
}
.add-to-cart-btn{
    background-color:#0f172a;
    color:white;
    margin-bottom:10px;
}
.buy-prod{
    background-color:red;
    color:white;
    margin-bottom:10px;
}
.product-card:hover{
    transform:translateY(-4px);
    transition:transform 0.3s ease;
    box-shadow:0 0 4px 10px rgba(0,0,0,0.2);
}
.product-filter button:hover{
    background-color:#0f172a;
    color:blue;
    transform:scale(1.05);
    transition:transform 0.3s ease;
}
.filter-active{
    background-color:#0f172a;
    color:blue;
}
body {
  font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}
button:hover {
  opacity: 0.8;
  transform: scale(1.03);
  transition: 0.3s;
}
.product-favorite {
  border: none;
  width: 30px;
  height: 25px;
  border-radius: 30px;
  background: rgba(255, 255, 255, 0.05);
  color: #64748b;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background 180ms ease, color 180ms ease, transform 180ms ease;
  flex-shrink: 0;
}

.product-favorite.product-active {
  color: #0f172a;
  transform: translateY(-1px);
  background: rgb(255, 149, 0);
}
.product-info{
    padding: 2px;
}

.cart-item{
   display: flex;
   align-items: center;
   gap: 3px;

   margin-top: 20px;
}
.cart-btn{
   background: black;
   color: white;

   border: none;

   padding: 12px 20px;

   border-radius: 12px;

   cursor: pointer;
}
.back-link {
  display: inline-block;
  margin: 24px 32px;
  color: #38bdf8;
  text-decoration: none;
  font-weight: 500;
  font-size: 1rem;
  padding: 8px 16px;
  border-radius: 20px;
  background: rgba(56, 189, 248, 0.1);
  transition: all 180ms ease;
}

.toast {
  max-width: 420px;
  margin: 20px auto;
  padding: 14px 18px;
  border-radius: 16px;
  font-weight: 600;
  text-align: center;
  color: white;
}

.toast.success {
  background: #16a34a;
}

.toast.warning {
  background: #f59e0b;
}

    
</style>
