import { ResumeModel } from '../models/ResumeModel';

export abstract class AbstractImporter {
  // Наш шаблонний метод
  public import(rawJson: any): void {
    this.validate(rawJson);
    const model = this.map(rawJson);
    this.render(model);
  }

  protected abstract validate(json: any): void;
  protected abstract map(json: any): ResumeModel;
  protected abstract render(model: ResumeModel): void;
}