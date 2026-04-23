import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NotesService } from '../../services/notes';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage {
  notes: any[] = [];
  filteredNotes: any[] = [];
  searchTerm: string = '';

  constructor(
    private notesService: NotesService,
    private router: Router,
    private apiService: ApiService,
  ) { }

  ionViewWillEnter() {
    this.notes = this.notesService.getNotes();
    this.filteredNotes = this.notes;
  }

  openNote(id: string) {
    this.router.navigate(['/note', id]);
  }

  addNote() {
    this.router.navigate(['/add']);
  }

  searchNotes(event: any) {
    const value = event.target.value.toLowerCase();

    this.filteredNotes = this.notes.filter(note =>
      note.title.toLowerCase().includes(value) ||
      note.content.toLowerCase().includes(value)
    );
  }
}
