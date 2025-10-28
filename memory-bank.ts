export class MemoryBank {
    private internalRam: Uint8Array; 

    constructor() {
        this.internalRam = new Uint8Array(0x0800); // 2KB of memory. This is the size of my internal NES RAM ($0000–$07FF Size $0800)
    }


    read = (address: number): number => {
        switch(true) {
            case address >= 0x0000 && address <= 0x07ff: {
                return this.internalRam[address & 0x07ff];
            }
            default: {
                console.warn(`Unhandled memory read at address ${address.toString(16)}`);
                return 0;
            }
        }
    }
    write = (address: number, value: number): void => {
        switch(true) {
            case address >= 0x0000 && address <= 0x07ff: {
                this.internalRam[address & 0x07ff] = value;
                break;
            }
            default: {
                console.warn(`Unhandled memory write at address ${address.toString(16)} with value ${value.toString(16)}`);
            }
        }
    }
}