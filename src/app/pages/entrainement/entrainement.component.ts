import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Animal } from '../../models/animal.model';

interface Training {
  name: string;
  icon: string;
  description: string;
  effect: string;
  fatigueCost: number;
  action: (animal: Animal) => void;
}

@Component({
  selector: 'app-entrainement',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './entrainement.component.html',
  styleUrl: './entrainement.component.scss'
})
export class EntrainementComponent implements OnInit {
  animaux: Animal[] = [];
  selectedAnimal: Animal | null = null;
  loading = false;
  message = '';
  messageType = '';
  trainingInProgress = false;

  trainings: Training[] = [
    {
      name: 'Course',
      icon: '🏃',
      description: 'Entraînement de vitesse sur piste',
      effect: '+3 Vitesse, +1 Endurance',
      fatigueCost: 25,
      action: (animal) => this.entrainerVitesse(animal)
    },
    {
      name: 'Balade',
      icon: '🌳',
      description: 'Promenade tranquille en extérieur',
      effect: '+15 Bonheur, +1 Endurance',
      fatigueCost: 10,
      action: (animal) => this.balade(animal)
    },
    {
      name: 'Travail à plat',
      icon: '🎩',
      description: 'Dressage en carrière',
      effect: '+3 Dressage, +2 Agilité',
      fatigueCost: 20,
      action: (animal) => this.travailAPlat(animal)
    },
    {
      name: 'Saut',
      icon: '🦘',
      description: 'Parcours d\'obstacles',
      effect: '+3 Saut, +2 Agilité',
      fatigueCost: 30,
      action: (animal) => this.entrainerSaut(animal)
    },
    {
      name: 'Longe',
      icon: '🔄',
      description: 'Travail en cercle',
      effect: '+2 Dressage, +2 Endurance',
      fatigueCost: 15,
      action: (animal) => this.longe(animal)
    },
    {
      name: 'Complet',
      icon: '⭐',
      description: 'Séance intensive (coûte 30💰)',
      effect: '+2 Toutes aptitudes',
      fatigueCost: 40,
      action: (animal) => this.entrainementComplet(animal)
    }
  ];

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
      error: () => {
        this.showMessage('Erreur de chargement', 'error');
        this.loading = false;
      }
    });
  }

  selectAnimal(animal: Animal): void {
    this.selectedAnimal = animal;
  }

  canTrain(training: Training): boolean {
    if (!this.selectedAnimal) return false;
    return this.selectedAnimal.fatigue >= training.fatigueCost;
  }

  doTraining(training: Training): void {
    if (!this.selectedAnimal || !this.canTrain(training)) return;
    training.action(this.selectedAnimal);
  }

  private entrainerVitesse(animal: Animal): void {
    this.trainingInProgress = true;
    this.apiService.entrainerVitesse(animal).subscribe({
      next: (updated) => {
        this.updateAnimal(updated);
        this.showMessage('Course terminée ! +3 Vitesse', 'success');
        this.trainingInProgress = false;
      },
      error: (err) => this.handleError(err)
    });
  }

  private balade(animal: Animal): void {
    this.trainingInProgress = true;
    this.apiService.balade(animal).subscribe({
      next: (updated) => {
        this.updateAnimal(updated);
        this.showMessage('Belle balade ! +15 Bonheur', 'success');
        this.trainingInProgress = false;
      },
      error: (err) => this.handleError(err)
    });
  }

  private travailAPlat(animal: Animal): void {
    this.trainingInProgress = true;
    this.apiService.travailAPlat(animal).subscribe({
      next: (updated) => {
        this.updateAnimal(updated);
        this.showMessage('Bon travail ! +3 Dressage', 'success');
        this.trainingInProgress = false;
      },
      error: (err) => this.handleError(err)
    });
  }

  private entrainerSaut(animal: Animal): void {
    this.trainingInProgress = true;
    this.apiService.entrainerSaut(animal).subscribe({
      next: (updated) => {
        this.updateAnimal(updated);
        this.showMessage('Jolis sauts ! +3 Saut', 'success');
        this.trainingInProgress = false;
      },
      error: (err) => this.handleError(err)
    });
  }

  private longe(animal: Animal): void {
    this.trainingInProgress = true;
    this.apiService.longe(animal).subscribe({
      next: (updated) => {
        this.updateAnimal(updated);
        this.showMessage('Séance de longe terminée !', 'success');
        this.trainingInProgress = false;
      },
      error: (err) => this.handleError(err)
    });
  }

  private entrainementComplet(animal: Animal): void {
    this.trainingInProgress = true;
    this.apiService.entrainementComplet(animal).subscribe({
      next: (updated) => {
        this.updateAnimal(updated);
        this.showMessage('Entraînement complet ! +2 Toutes stats (-30💰)', 'success');
        this.trainingInProgress = false;
      },
      error: (err) => this.handleError(err)
    });
  }

  private handleError(err: any): void {
    this.showMessage(err.error || 'Erreur', 'error');
    this.trainingInProgress = false;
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
