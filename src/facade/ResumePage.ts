import { ResumeImporter } from '../importer/ResumeImporter';
import '../styles.css'; // Імпортуємо стилі у Vite під фасад

export class ResumePage {
  public static init(jsonData: any): void {
    const importer = new ResumeImporter();
    importer.import(jsonData);
    console.log('[Facade] Resume System Initialized & Rendered successfully.');
  }
}