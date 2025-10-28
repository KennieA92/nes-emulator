import {MemoryBank} from './memory-bank';
const memoryBank = new MemoryBank();
const {read, write} = memoryBank;

write(0x0005, 42);
const value = read(0x0005);
console.log(`Value at address 0x0005: ${value}`);

console.log('Hello, World!');

write(0xFFFF, 42);