import { AbstractImporter } from './AbstractImporter';
import { ResumeModel } from '../models/ResumeModel';
import { BlockFactory } from '../blocks/BlockFactory';
import { HighlightDecorator } from '../decorators/HighlightDecorator';

export class ResumeImporter extends AbstractImporter {
  protected validate(json: any): void {
    const requiredBlocks = ['header', 'summary', 'experience', 'education', 'skills'];
    requiredBlocks.forEach(block => {
      if (!json[block]) {
        throw new Error(`Validation Error: Missing required structural resume block: '${block}'`);
      }
    });
  }

  protected map(json: any): ResumeModel {
    // Трансформуємо сирий JSON у надійні типи ResumeModel
    return {
      header: json.header,
      summary: json.summary,
      experience: json.experience,
      education: json.education,
      skills: json.skills
    };
  }

  protected render(model: ResumeModel): void {
    const rootContainer = document.getElementById('resume-content');
    if (!rootContainer) return;
    rootContainer.innerHTML = '';

    // Створюємо екземпляр фабрики
    const factory = new BlockFactory();
    const blocksToRender = ['header', 'summary', 'experience', 'education', 'skills'];
    
    blocksToRender.forEach(type => {
      const data = model[type as keyof ResumeModel];
      // Викликаємо метод у створеного об'єкта фабрики
      const block = factory.createBlock(type, data);
      rootContainer.appendChild(block.render());
    });

    // Застосовуємо патерн Декоратор для виділення недавніх проектів
    const projectCards = document.querySelectorAll('.project-item') as NodeListOf<HTMLElement>;
    HighlightDecorator.decorate(projectCards);
  }
}