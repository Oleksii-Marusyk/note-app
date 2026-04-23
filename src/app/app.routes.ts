import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.page').then(m => m.HomePage)
  },

  {
    path: 'add',
    loadComponent: () =>
      import('./pages/add-note/add-note.page').then(m => m.AddNotePage)
  },

  {
    path: 'note/:id',
    loadComponent: () =>
      import('./pages/note-detail/note-detail.page').then(m => m.NoteDetailPage)
  }
];
