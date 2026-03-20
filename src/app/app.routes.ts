import { Routes } from '@angular/router';
import { TestComponentComponent } from './test-features/test-component/test-component.component';

export const routes:Routes= [
    {
        path:'',
        component:TestComponentComponent
    },
    {
        path:"use",
        loadComponent:()=>import('./test-features/use-component/use-component.component').then(c => c.UseComponentComponent)
    },
    {
        path:"forms",
        loadComponent:()=>import('./test-features/dynamic-form/dynamic-form.component').then(c => c.DynamicFormComponent)
    },
    {
        path:"common-forms",
        loadComponent:()=>import('./test-features/common-form/common-form.component').then(c => c.CommonFormComponent)
    },
        {
        path:"type",
        loadComponent:()=>import('./test-features/typeahead/typeahead.component').then(c => c.TypeaheadComponent)
    }

]
