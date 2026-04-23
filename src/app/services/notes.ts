import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { Note } from '../models/note.model';
import { ApiService } from './api';

@Injectable({
  providedIn: 'root'
})
export class NotesService {
  private storage: Storage | null = null;
  private notes: Note[] = [];

  constructor(private storageCtrl: Storage, private apiService: ApiService) {
    this.init();
  }

  async init() {
    this.storage = await this.storageCtrl.create();

    const stored = await this.storage.get('notes');

    if (stored && stored.length > 0) {
      this.notes = stored;
    } else {
      this.loadFromApi();
    }
  }

  getNotes() {
    return this.notes;
  }

  getNote(id: string) {
    return this.notes.find(n => n.id === id);
  }

  async addNote(title: string, content: string) {
    const note: Note = {
      id: Date.now().toString(),
      title,
      content,
      date: Date.now()
    };

    this.notes.unshift(note);
    await this.storage?.set('notes', this.notes);
  }

  async deleteNote(id: string) {
    this.notes = this.notes.filter(n => n.id !== id);
    await this.storage?.set('notes', this.notes);
  }

  async updateNote(updated: any) {
    const index = this.notes.findIndex(n => n.id === updated.id);

    if (index !== -1) {
      this.notes[index] = updated;
      await this.storage?.set('notes', this.notes);
    }
  }

  loadFromApi() {
    this.apiService.getNotes().subscribe(async data => {

      this.notes = data.slice(0, 10).map(item => ({
        id: item.id.toString(),
        title: item.title,
        content: item.body,
        date: Date.now()
      }));

      await this.storage?.set('notes', this.notes);
    });
  }
}
