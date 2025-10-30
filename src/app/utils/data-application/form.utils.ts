import { FormControl } from "@angular/forms";
import { merge, Observable, of } from "rxjs";
import { debounceTime, switchMap } from "rxjs/operators";

export class FormUtils {
    static mergeValueChanges(inputs: FormControl[]): Observable<any> {
        return merge(...inputs.map(input => input.valueChanges)).pipe(debounceTime(500), switchMap((v)=> of(v)));
    }


}
