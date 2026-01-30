import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DataService } from '../../data-service';


@Component({
  selector: 'app-formulaire-reservation',
  imports: [ReactiveFormsModule],
  templateUrl: './formulaire-reservation.html',
  styleUrl: './formulaire-reservation.scss',
})
export class FormulaireReservation {
  @Input() listeAdresse: any = [];
   //on contient notre formulaires ici
  formulaire: FormGroup;
  //on injecte notre FormBuilder
  constructor(private fb: FormBuilder, private mesDataService: DataService) {
    //on se sert du FormBuilder pour generer un objet FormGroup
    //et on l'assigne a la propriete "formulaire" de ma classe
    this.formulaire = this.fb.group({
      nbPersonne: ['', [Validators.required]],
      date: ['', [Validators.required]],
      restau: ['', [Validators.required]],
      heure: ['', [Validators.required]],
      text: ['', [Validators.minLength(15)]],
    });
  }

  maFonction(e: Event): void {
    let value = (e.target as HTMLSelectElement).value;
    console.log(value);
  }

  soumettre(): void {
    if (this.formulaire.valid) {
      console.log(this.formulaire.value);
      let formData = new FormData();
      for (let key in this.formulaire.value) {
        formData.append(key, this.formulaire.value[key]);
      }
      this.mesDataService.envoyerFormulaire(formData).subscribe({
        next: (response) => {
          console.log(response);
          document.getElementById('monFormulaire')?.classList.add('d-none');
          let maReponse = JSON.parse(response);
          if(maReponse.success) {
            //si success == ture
            document.getElementById('confirmation')?.classList.remove('d-none');
          } else {
            //si success == false
            document.getElementById('erreur')?.classList.remove('d-none');
          }
        },
        error: (err) => {
          switch (err.status) {
            case 404:
              console.log('Erreur 401: Unauthorized');
              break;
            case 403:
              console.log('Erreur 4013 Forbidden');
              break;
          }
        },
      });
    } else {
      console.log('Formulaire invalide');
    }
  }
}


