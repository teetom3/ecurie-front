import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Animal } from '../../models/animal.model';

@Component({
  selector: 'app-ecurie',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ecurie.component.html',
  styleUrl: './ecurie.component.scss'
})
export class EcurieComponent implements OnInit {
  animaux: Animal[] = [];
  selectedAnimal: Animal | null = null;
  loading = false;
  message = '';
  messageType = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadAnimaux();
  }

  loadAnimaux(): void {
    this.loading = true;
    this.apiService.getMesAnimaux().subscribe({
      next: (data) => {
        this.animaux = data;
        this.loading = false;
      },
      error: (err) => {
        this.showMessage('Erreur de chargement', 'error');
        this.loading = false;
      }
    });
  }

  selectAnimal(animal: Animal): void {
    this.selectedAnimal = animal;
  }

  nourrir(): void {
    if (!this.selectedAnimal) return;
    this.apiService.nourrir(this.selectedAnimal).subscribe({
      next: (updated) => {
        this.updateAnimal(updated);
        this.showMessage('Miam miam !', 'success');
      },
      error: (err) => this.showMessage(err.error || 'Erreur', 'error')
    });
  }

  dormir(): void {
    if (!this.selectedAnimal) return;
    this.apiService.dormir(this.selectedAnimal).subscribe({
      next: (updated) => {
        this.updateAnimal(updated);
        this.showMessage('Zzz... Bonne nuit !', 'success');
      },
      error: (err) => this.showMessage(err.error || 'Erreur', 'error')
    });
  }

  jouer(): void {
    if (!this.selectedAnimal) return;
    this.apiService.jouer(this.selectedAnimal).subscribe({
      next: (updated) => {
        this.updateAnimal(updated);
        this.showMessage('Super moment de jeu !', 'success');
      },
      error: (err) => this.showMessage(err.error || 'Erreur', 'error')
    });
  }

  soigner(): void {
    if (!this.selectedAnimal) return;
    this.apiService.soigner(this.selectedAnimal).subscribe({
      next: (updated) => {
        this.updateAnimal(updated);
        this.showMessage('Soins prodigués ! (-20💰)', 'success');
      },
      error: (err) => this.showMessage(err.error || 'Erreur', 'error')
    });
  }

  private updateAnimal(updated: Animal): void {
    const index = this.animaux.findIndex(a => a.id === updated.id);
    if (index !== -1) {
      this.animaux[index] = updated;
      this.selectedAnimal = updated;
    }
  }

  private showMessage(msg: string, type: string): void {
    this.message = msg;
    this.messageType = type;
    setTimeout(() => this.message = '', 3000);
  }

  getRaceEmoji(race: string): string {
    const emojis: { [key: string]: string } = {
      'Pur-sang': '🏇',
      'Selle Français': '🐴',
      'Arabe': '🐎',
      'Frison': '🖤',
      'Appaloosa': '🔵'
    };
    return emojis[race] || '🐴';
  }
}
