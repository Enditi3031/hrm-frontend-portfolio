import { environment } from "src/environments/environment";
import { IFile } from "~/services/api";

export class FileUtils {

    static formatLink(file:IFile): string {
        if (!file) return '';
        return `${environment.domain}upload/${file.path}/${file.file_path}`



}

}