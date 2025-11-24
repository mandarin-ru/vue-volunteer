import { createRouter, createWebHistory } from 'vue-router'

import VolunteersList from '../components/Volunteer.vue'
import VolunteerDetail from '../components/VolunteerDetail.vue'


const routes = [
    {
        path: '/',
        name: 'home',
        component: VolunteersList
    },
    {
        path: '/volunteer/:id',
        name: 'volunteerDetail',
        component: VolunteerDetail,
        props: true
    }
]

export const router = createRouter({
    history: createWebHistory(),
    routes
})