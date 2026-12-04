import AdminLayout from '../layouts/AdminLayout.vue';

export default [
    {
        path: '/',
        component: AdminLayout,
        children: [
            {path: '', name: 'dashboard', component: () => import('../components/dashboard.vue'), },
            {path: 'photo-cards/design-1', name: 'Design_1', component: () => import('../components/pages/PhotoCard/facebook/Design_1.vue'), },
            {path: 'photo-cards/design-2', name: 'Design_2', component: () => import('../components/pages/PhotoCard/facebook/Design2.vue'), },
            {path: 'photo-cards/design-3', name: 'Design_3', component: () => import('../components/pages/PhotoCard/facebook/Design_3.vue'), },
            {path: 'photo-cards/design-4', name: 'Design_4', component: () => import('../components/pages/PhotoCard/facebook/Design_4.vue'), },
            {path: 'photo-cards/design-5', name: 'Design_5', component: () => import('../components/pages/PhotoCard/facebook/Design_5.vue'), },
            {path: 'photo-cards/design-6', name: 'Design_6', component: () => import('../components/pages/PhotoCard/facebook/Design_6.vue'), },
            {path: 'photo-cards/design-7', name: 'Design_7', component: () => import('../components/pages/PhotoCard/facebook/Design_7.vue'), },
        ],
    },
];