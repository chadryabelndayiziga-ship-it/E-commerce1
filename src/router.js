import {createRouter,createWebHistory} from 'vue-router'
import Home from './Home.vue'
import products from './components/products.vue'
import ProductSelect from './components/ProductSelect.vue'

const routes =[
    { path: '/', 
      component: Home },
    { path: '/products',
    component: products },
    { path:'/ProductSelect',
        component:ProductSelect
    }
]
const router = createRouter({
    history: createWebHistory(),
    routes
})
export default router