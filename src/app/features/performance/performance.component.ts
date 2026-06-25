import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-performance',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './performance.component.html',
  styleUrls: ['./performance.component.css']
})
export class PerformanceComponent implements OnInit {

  /**
   * 📊 Dataset principal affiché dans le tableau de performance
   * Contient les statistiques des employés (score, tâches, etc.)
   */
  performances: any[] = [];

  /**
   * ⏳ State de chargement utilisé pour gérer l'affichage UI
   * (loader / table conditionnelle)
   */
  loading = false;

  /**
   * 🌐 Base URL de l'API backend
   * Centralisé pour faciliter la maintenance et migration (dev → prod)
   */
  private baseUrl = 'http://127.0.0.1:8000/api';

  /**
   * 📡 Endpoint spécifique pour récupérer le classement performance
   */
  private endpoint = '/performance/ranking';

  constructor(
    /**
     * 🌐 HttpClient Angular pour appels REST API
     */
    private http: HttpClient,

    /**
     * 🔄 ChangeDetectorRef utilisé pour forcer la mise à jour UI
     * utile après opérations async hors cycle Angular
     */
    private cdr: ChangeDetectorRef,

    /**
     * 🧭 Router Angular pour navigation programmatique
     */
    private router: Router
  ) {}

  /**
   * 🔁 Lifecycle Angular
   * Déclenche le chargement des performances au montage du composant
   */
  ngOnInit(): void {
    this.loadPerformance();
  }

  /**
   * 📡 Charge les données de performance depuis l’API backend
   * Étapes :
   * 1. Activation du loader UI
   * 2. Appel HTTP GET
   * 3. Mise à jour state Angular
   * 4. Gestion erreur propre (UI safe)
   */
  loadPerformance(): void {

    // 🔗 Construction dynamique de l’URL API
    const url = `${this.baseUrl}${this.endpoint}`;

    // ⏳ Activation du loader avant requête
    this.loading = true;

    // 🔄 Force refresh UI immédiat (UX amélioration)
    this.cdr.detectChanges();

    // 📡 Appel API backend
    this.http.get<any[]>(url).subscribe({
      next: (data) => {

        // ✅ Assignation sécurisée du dataset
        this.performances = data || [];

        // ⛔ Désactivation loader
        this.loading = false;

        // 🔄 Synchronisation UI Angular
        this.cdr.detectChanges();
      },

      error: () => {

        // ❌ En cas d’erreur API :
        // - reset dataset pour éviter affichage cassé
        // - désactiver loader
        this.performances = [];
        this.loading = false;

        // 🔄 mise à jour UI
        this.cdr.detectChanges();
      }
    });
  }

  /**
   * 🔙 Navigation retour vers dashboard admin
   * Centralise la logique de routing
   */
  goBack(): void {
    this.router.navigate(['/operations/admin']);
  }
}