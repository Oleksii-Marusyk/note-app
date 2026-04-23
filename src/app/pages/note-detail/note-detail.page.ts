import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NotesService } from '../../services/notes';
import { Toast } from '@capacitor/toast';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-note-detail',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './note-detail.page.html',
  styleUrls: ['./note-detail.page.scss']
})
export class NoteDetailPage {
  note: any;

  constructor(
    private route: ActivatedRoute,
    private notesService: NotesService,
    private router: Router
  ) { }

  ionViewWillEnter() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.note = { ...this.notesService.getNote(id) };
  }

  async save() {
    await this.notesService.updateNote(this.note);

    if (Capacitor.getPlatform() === 'web') {
      alert('Note updated');
    } else {
      await Toast.show({
        text: 'Note updated'
      });
    }

    this.router.navigate(['/home']);
  }

  async delete() {
    await this.notesService.deleteNote(this.note.id);

    if (Capacitor.getPlatform() === 'web') {
      alert('Note deleted');
    } else {
      await Toast.show({
        text: 'Note deleted'
      });
    }

    this.router.navigate(['/home']);
  }
}
