import { ClassCode, MaterialGroupCode } from "../constant";

export class ClassStepUtils {
    static getProductGroupCode(data: { class_code: ClassCode, default?: MaterialGroupCode }): MaterialGroupCode {
        switch (data.class_code) {
            case ClassCode.VC: return MaterialGroupCode.DICHVU;
            case ClassCode.MH: return MaterialGroupCode.MATERIAL;
            default: return data.default || MaterialGroupCode.PRODUCT;

        }
    }

}