import {
    Directive,
    ElementRef,
    EventEmitter,
    Input,
    Output
} from "@angular/core";
import keyscanner from 'keyscanner';

@Directive({
    selector: "[d-input-scan]"
})
export class ActionScanDirective {
    constructor(private element: ElementRef<any>) {

    }

    @Input() qr  =false;
    @Output() e_data_scan = new EventEmitter<any>();

    valueKeyScannerConfig: any;


    ngOnInit(): void {
        const input_element = this.element.nativeElement as HTMLInputElement;
        input_element.addEventListener("focus", (event) => {
            if(!this.qr) return;
            this.valueKeyScannerConfig = this.keyScannerConfig();
        }
        );
        input_element.addEventListener("focusout", (event) => {
            if (this.valueKeyScannerConfig) {
                this.valueKeyScannerConfig.stop();
            }
        }
        );
    }


    ngOnDestroy(): void {
        if (this.valueKeyScannerConfig) {
            this.valueKeyScannerConfig.stop();
        }
    }

    focusInput(): void {

    }

    keyScannerConfig = () => {

        return new keyscanner((barcodeValue: any) => {
            if (barcodeValue && !barcodeValue.includes('Backspace')) {
                let keyScannerValue = barcodeValue.replace('È', 'F')
                keyScannerValue = keyScannerValue.replace('Backspace', '');   
             this.e_data_scan.emit(keyScannerValue);
            }
        })
    }


}
