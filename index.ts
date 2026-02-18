// Oscar Parra
// Oscar Parra

// 1. Identificadores Técnicos (Hexadecimal y Binario)
let productId: number = 0x1A2B;
const storeCode: number = 0b1010;

// 2. Estado de Disponibilidad (Booleano)
let CoffeTecActivo: boolean = true;

// 3. Registro de Lote (Tupla Heterogénea: Fecha, ID, Nombre)
let registroLote: [Date, number, string] = [new Date(), 505, "Proveedor Tec-Café"];

// 4. Historial de Precios (Arreglo con Unión: Date o string[])
let historialPrecios: (Date | string[])[] = [new Date(), ["Precio inicial", "Aumento por temporada"]];

// 5. Coordenadas de Entrega (Tupla Numérica: Lat, Lon, Alt)
let coordenadasEntrega: [number, number, number] = [20.6, -103.3, 1500];

console.log("Modelado de datos completado.");

// --- FASE 3: Lógica y Análisis ---
// 1. Imprimir valores iniciales
console.log("Valores iniciales:", productId, storeCode, CoffeTecActivo, registroLote);

// 2. Cambio de valor (De Hex a Decimal)
productId = 100; 
console.log("Nuevo ID (decimal):", productId);

// 3. Acceder al Nombre del proveedor
console.log("Proveedor:", registroLote[2]);





console.log("Modelado de datos completado.");

