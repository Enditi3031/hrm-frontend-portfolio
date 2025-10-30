import { environment } from "src/environments/environment";
import { IFile } from "~/services/api";

export class ImageErrorHandlerUtils {
  constructor() { }

  static onLoadLogoError(event: ErrorEvent): void {
    event.preventDefault();
    const element = event.target as HTMLImageElement;
    element.src = 'assets/logo/' + environment.company + '.png';

   // element.src = 'assets/logo/' + (environment.domain==environment.domain_dev?'chips':environment.company) + '.png';
  }

  static onLoadImageError(event: ErrorEvent, file?:IFile): void {
    event.preventDefault();
      const element = event.target as HTMLImageElement;

      let et:string = '';

      if(file){
         et = file.extension || this.getExtension(file);
      }

      switch (et) {
        case 'pdf':
          element.src = '/assets/img/pdf.png';
          break;
        case 'ppt':
          element.src = '/assets/img/ppt.png';
          break;
        case 'pptx':
          element.src = '/assets/img/ppt.png';
          break;
        case 'doc':
          element.src = '/assets/img/doc.png';
          break;
        case 'docx':
          element.src = '/assets/img/doc.png';
          break;
        case 'xls':
          element.src = '/assets/img/excel.png';
          break;
        case 'xlsx':
            element.src = '/assets/img/excel.png';
            break;
        default:
          element.src = '/assets/img/image.png';
          break;
      }

  }



  static  getExtension(file: IFile): string {
    const lastDotIndex = (file?.name || '').lastIndexOf('.');
    if (lastDotIndex === -1 || lastDotIndex === 0) return ''; 
    return file.name.substring(lastDotIndex + 1);
  }
}
