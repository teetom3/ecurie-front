import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Animal } from '../../models/animal.model';
import { BudgetService } from '../../services/budget.service';

@Component({
  selector: 'app-marche',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './marche.component.html',
  styleUrl: './marche.component.scss'
})
export class MarcheComponent implements OnInit {
  animauxMarche: Animal[] = [];
  loading = false;
  message = '';
  messageType = '';

  constructor(
    private apiService: ApiService,
    private budgetService: BudgetService
  ) {}

  ngOnInit(): void {
    this.loadMarche();
  }

  loadMarche(): void {
    this.loading = true;
    this.apiService.getMarche(6).subscribe({
      next: (data) => {
        this.animauxMarche = data;
        this.loading = false;
      },
      error: (err) => {
        this.showMessage('Erreur de chargement du marché', 'error');
        this.loading = false;
      }
    });
  }

  refreshMarche(): void {
    this.loadMarche();
    this.showMessage('Nouveaux chevaux disponibles !', 'info');
  }

  acheter(animal: Animal): void {
    this.apiService.acheterAnimal(animal.nom, animal.race, animal.prixAchat).subscribe({
      next: (bought) => {
        this.showMessage(`${animal.nom} rejoint votre écurie !`, 'success');
        // Retirer du marché
        this.animauxMarche = this.animauxMarche.filter(a => a !== animal);
        this.budgetService.refresh();
      },
      error: (err) => {
        this.showMessage(err.error || 'Budget insuffisant !', 'error');
      }
    });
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

  getTotalStats(animal: Animal): number {
    return animal.vitesse + animal.endurance + animal.agilite + animal.dressage + animal.saut;
  }

  getStatRating(total: number): string {
    if (total >= 400) return '⭐⭐⭐⭐⭐';
    if (total >= 300) return '⭐⭐⭐⭐';
    if (total >= 200) return '⭐⭐⭐';
    if (total >= 150) return '⭐⭐';
    return '⭐';
  }
}
