import { Routes } from "@angular/router";

const baseTitle = "Bootcamp IA";

export const routes: Routes = [

    // Chargement à la demande
    {
        title: baseTitle + ' | Démonstrations',
        path: '',
        loadComponent: () => import("./demo-intro/demo-intro").then(f => f.DemoIntro)
    },
    {
        title: baseTitle + ' | Bindings',
        path: 'demo01',
        loadComponent: () => import("./demo01/demo01").then(f => f.Demo01)
    },
    {
        title: baseTitle + ' | Directives',
        path: 'demo02',
        loadComponent: () => import("./demo02/demo02").then(f => f.Demo02)
    },
];