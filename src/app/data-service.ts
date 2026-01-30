import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class DataService {

  constructor(private monHttpClient: HttpClient) {}

  //c'est ici que l'api vient se connecter avec ce quui lui faut pour qu'elle puissent envoyer les donnée dans ce projet


  //pour la partie get recuperation 
  getJsonData() {
    return this.monHttpClient.get('http://exercice-api.loc/yummy_nouilles.php', {
      headers: {'Authorization' : 'VBnAzKpOLlf5DZSNpNuXJmvg5'},
      responseType: 'text'
    });
  }


//pour la partie post ce qui va partie dans la base de donnée 
  envoyerFormulaire(formValues: FormData) {
    return this.monHttpClient.post('http://exercice-api.loc/yummy_nouilles.php', formValues, {
      headers: { 'Authorization': 'VBnAzKpOLlf5DZSNpNuXJmvg5' },
      responseType: 'text'

    });
  }
}



