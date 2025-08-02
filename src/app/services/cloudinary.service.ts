import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { saveAs } from 'file-saver';


@Injectable({
  providedIn: 'root'
})
export class CloudinaryService {
  private cloudName = environment.cloudinary.cloudName;
  private uploadPreset = environment.cloudinary.uploadPreset;



  async uploadImage(file : File): Promise<string>{
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', this.uploadPreset);
    try{
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${this.cloudName}/image/upload`,
        {
          method: 'POST',
          body: formData
        }
      );
      const data = await response.json();
      return data.secure_url;
    } catch (error){
      console.error('CLoudinary upload error : ', error);
      throw new Error('Echec de l\' upload vers Cloudinary ');
    }
  }

  async uploadCv(file : File): Promise<string>{
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', this.uploadPreset);
    try{
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${this.cloudName}/image/upload`,
        {
          method: 'POST',
          body: formData
        }
      );
      const data = await response.json();
      return data.secure_url;
    } catch (error){
      console.error('CLoudinary upload error : ', error);
      throw new Error('Echec de l\' upload vers Cloudinary ');
    }
  }

  async downloadFile(url: string, fileName: string): Promise<void> {
    try {
      // Ajoutez le paramètre de signature si nécessaire
      const downloadUrl = new URL(url);
      
      // Option 1 : Forcer le téléchargement avec transformation Cloudinary
      downloadUrl.pathname = downloadUrl.pathname.replace('/upload/', '/upload/fl_attachment/');
      
      // Option 2 : Si vous utilisez des URL signées
      // downloadUrl.searchParams.append('signature', 'VOTRE_SIGNATURE');
      // downloadUrl.searchParams.append('api_key', environment.cloudinary.apiKey);
      
      const response = await fetch(downloadUrl.toString());
      
      if (!response.ok) {
        throw new Error(`Erreur ${response.status}: ${response.statusText}`);
      }
      
      const blob = await response.blob();
      saveAs(blob, fileName);
    } catch (error) {
      console.error('Erreur de téléchargement:', error);
      throw new Error(`Échec du téléchargement: `);
    }
  }
  

  constructor() { }
  
}
