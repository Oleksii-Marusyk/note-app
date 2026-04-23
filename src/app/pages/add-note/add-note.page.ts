import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NotesService } from '../../services/notes';
import { Toast } from '@capacitor/toast';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-add-note',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './add-note.page.html',
  styleUrls: ['./add-note.page.scss']
})
export class AddNotePage {
  title = '';
  content = '';

  constructor(
    private notesService: NotesService,
    private router: Router
  ) { }

  async save() {
    await this.notesService.addNote(this.title, this.content);

    if (Capacitor.getPlatform() === 'web') {
      alert('Note added successfully');
    } else {
      await Toast.show({
        text: 'Note added successfully'
      });
    }

    this.router.navigate(['/home']);
  }
}
