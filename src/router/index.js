import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import FlightsView from '../views/FlightsView.vue'
import CrewView from '../views/CrewView.vue'

export default createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: HomeView },
        { path: '/flights', component: FlightsView },
        { path: '/crew', component: CrewView }
    ]
})