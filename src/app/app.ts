import { Component, OnInit, ChangeDetectorRef, signal } from '@angular/core';
import { Menu } from "./components/menu/menu";
import { Header } from "./components/header/header";
import { NosAdresses } from "./components/nos-adresses/nos-adresses";
import { BandeauRouge } from "./components/bandeau-rouge/bandeau-rouge";
import { SavoirFaire } from "./components/savoir-faire/savoir-faire";
import { ReseauxSociaux } from "./components/reseaux-sociaux/reseaux-sociaux";
import { Contact } from "./components/contact/contact";
import { Footer } from "./components/footer/footer";
import { FormulaireReservation } from './components/formulaire-reservation/formulaire-reservation';
// import * as jsonData from './assets/data.json'
import { DataService } from './data-service';


@Component({
  selector: 'app-root',
  imports: [Menu, Header, NosAdresses, BandeauRouge, SavoirFaire, ReseauxSociaux, Contact,FormulaireReservation, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  title: string = 'soif200';

  dataAdresses = signal<any>([]);
  dataMenu = signal<any>([]);
  dataAtricles = signal<any>([]);
  dataReseaux = signal<any>([]);

  constructor(private data: DataService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.data.getJsonData().subscribe({
      next: (response) => {
        let result = JSON.parse(response);
        // Assignation des valeurs directement avec la clé du tableau JSON
        // Plutôt qu'un push pour qu'Angular détecte bien le changement.
        this.dataAdresses.set(result.adresses);
        this.dataMenu.set(result.menu);
        this.dataAtricles.set(result.articles);
        this.dataReseaux.set(result.reseauxSociaux);

        // On déclenche le ChangeDetectorRef à la main pour qu'il relise les données et détecte les changements.
        this.cdr.detectChanges();
      },
      // Si on a eu une erreur lors de la requête HTTP, on log l'erreur en console
      error: (err) => console.error('Erreur API :', err)
    });
  }
}
