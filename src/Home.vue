<template>
   <div class="container">
    <nav class="navbar">
      <div>
        <h1>
          BurundiMarket
      </h1>
    </div>
    <!---<div class="logo">
        <img src="./assets/white-nike-logos-on-black-background-22.png" alt="Nike Logo">
    </div>--->
    <ul class="nav-link">
        <li><a href="#" class="active">Home</a></li>
        <li>
        <router-link to="/products">Products</router-link>
        </li> 
        <li ><a href="#">👤contact</a></li>
        <li><a href="#">FAQ</a></li>
        <li><a href="#">Login</a></li>
    </ul>
      <div class="icons">
        <!-- <span class="icon"></span> -->
        <router-link to="/ProductSelect">
          <span class="icon">🛒</span>
        </router-link>
      </div>

  </nav>
<section class="hero">
<div class="hero-text">
    <div class="slider-dots">
        <span 
            v-for="(dot, index) in 4" 
            :key="index"
            :class="{ 'active-dot': currentSlide === index }"
            @click="currentSlide = index"
        ></span>
    </div>
<div class="text-container">
<h1>Nike Shoes</h1>
<h2>Just Do It.</h2>
<p>take on anything throws your way in these functional style</p>

<button class="shop-now">SHOP NOW</button>
</div>
</div>
<div class="hero-image">
<img src="./assets/nike-debuts-groundbreaking-technology-with-launch-of-air-max-dn-shoe.avif" alt="Nike Shoe">
</div>
</section>
</div>
</template>
<script>
export default {
  data() {
    return {
      currentSlide: 0
    }
  }
}
</script>
<style>
  *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, Helvetica,sans-serif;
}
body{
    background-color:#0f172a;
    color: white;

}
.navbar{
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 50px;
    border-radius:20px;
}
.navbar .logo{
    font-weight: bold;
    font-size:30px;
    color:white;
}
.navbar .nav-link{
   display:flex;
  gap:50px;
  list-style:none;

}
.nav-link a{
    color:white ;
   text-decoration:none;
    transition:0.3s;
}
.nav-link a:hover,
.nav-link .active{
  color:red;
}
.icons{
  display:flex;
  gap:20px;
  font-size:20px;
  cursor:pointer;
}
.icons .icon{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  width:36px;
  height:36px;
  border-radius:50%;
  background:rgba(255,255,255,0.08);
  color:white;
}
.hero{
    display:flex;
  justify-content:space-between;
  align-items:center;
  min-height:80vh;
}
.hero-text{
    width: 50%;
    display:flex;
    align-items: center;
    gap: 30px;
}
.hero-text h1{
    font-size: 60px;
    line-height: 1.2;
}
.hero-text h2{
    font-weight: bold;
}
.hero-text p{
  margin:20px 0;
  color:#ccc;
  line-height:1.6;
}
.hero-text button{
  margin-top:20px;

  padding:15px 40px;

  border:none;

  border-radius:40px;

  background:red;

  color:white;

  font-size:16px;

  font-weight:bold;

  cursor:pointer;

  transition:0.4s;

  box-shadow:0 0 20px rgba(255,0,60,0.4);
}
.hero-text button:hover{
  transform:translateY(-5px);
  box-shadow:0 0 30px rgba(255,0,60,0.8);
}
.hero-image img{
  width:500px;
  transition:0.5s;
  position: relative;
  z-index: 1;
  animation:float 3s ease-in-out infinite;
  border-radius: 90px;
}

.hero-image img:hover{
  transform:translateY(-10px);
}
.logo img{
  width:120px;
}
.container{
 background: black;
 border-radius:30px;
 padding: 20px 40px ;
 margin-top: 20px;
 box-shadow: 0 0 40px rgba(0,0,0,0.5);
}
.slider-dots{
    display: flex;
    flex-direction: column;
    gap: 23px;
    margin-bottom: 90px;
}
.slider-dots span{
    width: 10px;
    height: 10px;
    background:white;
   display: block;
    border-radius: 50%;
    opacity: 0.5;
}
.slider-dots .active-dot{
    opacity: 1;
    background: red;
}
.text-container h1{
    font-size:70px;
}
.text-container h2{
    font-size: 45px;
    font-weight: bold;
}
.hero-image{
    position:relative;
}
.hero-image::before{
  content:"";

  position:absolute;

  width:350px;

  height:350px;

  background:rgba(0, 140, 255, 0.25);

  border-radius:50%;

  filter:blur(100px);

  top:50%;

  left:50%;

  transform:translate(-50%, -50%);

  z-index:0;
} 
@keyframes float{
    0%{
        transform: translateY(0px);
    }
    50%{
        transform: translateY(-20px);
    }
    100%{
        transform: translateY(0px);
    }
}
.text-content button{

  margin-top:20px;

  padding:15px 40px;

  border:none;

  border-radius:40px;

  background:#ff003c;

  color:white;

  font-size:16px;

  font-weight:bold;

  cursor:pointer;

  transition:0.4s;

  box-shadow:0 0 20px rgba(255,0,60,0.4);
}
.hero-image::after{
  content:"";

  position:absolute;

  width:300px;

  height:40px;

  background:rgba(255,255,255,0.15);

  filter:blur(25px);

  bottom:-20px;

  left:50%;

  transform:translateX(-50%);

  border-radius:50%;
}

</style>