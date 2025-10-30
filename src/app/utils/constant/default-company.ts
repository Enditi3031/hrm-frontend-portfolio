import { environment } from "src/environments/environment";
import { CompanyName } from "./common.types";

// Thêm công đoạn, default của trường có setup phí không
export const checkedClassSetupCost =
    environment.company == CompanyName.nakano ? '0' :
        environment.company == CompanyName.ohno ? '1' :
            ''
