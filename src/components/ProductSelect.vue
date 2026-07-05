<template>
  <div class="cart-page">
    <div class="cart-header">
      <div>
        <h2>Shopping Cart</h2>
        <p class="cart-subtitle">Review your selection, update quantities, or continue shopping.</p>
      </div>
      <router-link to="/products" class="back-link">← Continue shopping</router-link>
    </div>

    <div v-if="groupedCart.length === 0" class="empty-cart">
      <p>Your cart is empty.</p>
      <router-link to="/products" class="shop-link">Browse products</router-link>
    </div>

    <div v-else class="cart-content">
      <div class="cart-title-row">
        <span>Item</span>
        <span>Quantity</span>
        <span>Price</span>
        <span>Total</span>
        <span></span>
      </div>

      <div v-for="item in groupedCart" :key="item.id" class="cart-item">
        <div class="item-preview">
          <img :src="item.image" :alt="item.name" />
          <div>
            <h3>{{ item.name }}</h3>
            <p>{{ item.genre }}</p>
          </div>
        </div>

        <div class="quantity-controls">
          <button @click="decreaseQuantity(item.id)">-</button>
          <span>{{ item.quantity }}</span>
          <button @click="increaseQuantity(item.id)">+</button>
        </div>

        <div class="price-cell">${{ item.price.toFixed(2) }}</div>
        <div class="price-cell">${{ (item.price * item.quantity).toFixed(2) }}</div>
        <button class="remove-btn" @click="removeItem(item.id)">Remove</button>
      </div>

      <div class="cart-summary">
        <div>
          <p>Total items</p>
          <strong>{{ totalItems }}</strong>
        </div>
        <div>
          <p>Cart total</p>
          <strong>${{ totalAmount.toFixed(2) }}</strong>
        </div>
        <button class="checkout-btn">Proceed to Checkout</button>
      </div>
    </div>
  </div>
</template>

<script>
import { cart } from '../data/products'

export default {
  data() {
    return {
      cart,
    }
  },
  computed: {
    groupedCart() {
      const map = new Map()
      this.cart.forEach((product) => {
        const existing = map.get(product.id)
        if (existing) {
          existing.quantity += 1
        } else {
          map.set(product.id, {
            ...product,
            quantity: 1,
          })
        }
      })
      return Array.from(map.values())
    },
    totalItems() {
      return this.groupedCart.reduce((sum, item) => sum + item.quantity, 0)
    },
    totalAmount() {
      return this.groupedCart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    },
  },
  methods: {
    increaseQuantity(id) {
      const product = this.cart.find((item) => item.id === id)
      if (product) {
        this.cart.push({ ...product })
      }
    },
    decreaseQuantity(id) {
      const index = this.cart.findIndex((item) => item.id === id)
      if (index !== -1) {
        this.cart.splice(index, 1)
      }
    },
    removeItem(id) {
      const remaining = this.cart.filter((item) => item.id !== id)
      this.cart.splice(0, this.cart.length, ...remaining)
    },
  },
}
</script>

<style scoped>
.cart-page {
  max-width: 1080px;
  margin: 32px auto;
  padding: 24px;
  background: #f8fafc;
  border-radius: 24px;
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.08);
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  margin-bottom: 28px;
}

.cart-header h2 {
  margin: 0;
  color: #0f172a;
}

.cart-subtitle {
  margin: 8px 0 0;
  color: #64748b;
}

.back-link,
.shop-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  color: #0f172a;
  background: #e2e8f0;
  border-radius: 16px;
  text-decoration: none;
  font-weight: 600;
}

.empty-cart {
  text-align: center;
  padding: 48px 32px;
  background: white;
  border-radius: 20px;
  border: 1px dashed #cbd5e1;
}

.empty-cart p {
  margin: 0 0 16px;
  color: #475569;
  font-size: 1.05rem;
}

.cart-content {
  display: grid;
  gap: 18px;
}

.cart-title-row {
  display: grid;
  grid-template-columns: 3fr 1fr 1fr 1fr 0.9fr;
  gap: 12px;
  padding: 16px 20px;
  background: #e2e8f0;
  border-radius: 18px;
  font-weight: 700;
  color: #0f172a;
}

.cart-item {
  display: grid;
  grid-template-columns: 3fr 1fr 1fr 1fr 0.9fr;
  gap: 12px;
  align-items: center;
  padding: 18px 20px;
  background: white;
  border-radius: 18px;
  border: 1px solid #cbd5e1;
}

.item-preview {
  display: flex;
  align-items: center;
  gap: 16px;
}

.item-preview img {
  width: 92px;
  height: 92px;
  object-fit: cover;
  border-radius: 18px;
  background: #f1f5f9;
}

.item-preview h3 {
  margin: 0 0 6px;
  font-size: 1rem;
}

.item-preview p {
  margin: 0;
  color: #64748b;
}

.quantity-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.quantity-controls button {
  width: 34px;
  height: 34px;
  border: none;
  border-radius: 12px;
  background: #0f172a;
  color: white;
  font-size: 1rem;
  cursor: pointer;
}

.price-cell {
  color: #0f172a;
  font-weight: 600;
  text-align: center;
}

.remove-btn {
  border: none;
  background: transparent;
  color: #ef4444;
  font-weight: 700;
  cursor: pointer;
}

.cart-summary {
  display: flex;
  justify-content: flex-end;
  gap: 24px;
  align-items: center;
  padding: 22px 24px;
  background: #0f172a;
  border-radius: 20px;
  color: white;
}

.cart-summary div {
  min-width: 160px;
}

.cart-summary p {
  margin: 0 0 6px;
  opacity: 0.8;
}

.cart-summary strong {
  font-size: 1.3rem;
}

.checkout-btn {
  background: #f59e0b;
  border: none;
  border-radius: 16px;
  color: #0f172a;
  font-weight: 700;
  padding: 14px 24px;
  cursor: pointer;
}
</style>