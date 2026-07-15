import { test } from 'node:test';
import assert from 'node:assert';
import { extraerNumeroCodigo, calcularSiguienteNumero, construirCodigo, generarSiguienteCodigo } from './productCode.ts';

test('extraerNumeroCodigo - extrae número con prefijo exacto', () => {
  assert.strictEqual(extraerNumeroCodigo('C001', 'C'), 1);
});

test('extraerNumeroCodigo - rechaza prefijo parecido pero distinto', () => {
  assert.strictEqual(extraerNumeroCodigo('CM001', 'C'), null);
});

test('extraerNumeroCodigo - rechaza si no empieza con el prefijo', () => {
  assert.strictEqual(extraerNumeroCodigo('X001', 'C'), null);
});

test('extraerNumeroCodigo - rechaza resto no numérico', () => {
  assert.strictEqual(extraerNumeroCodigo('CABC', 'C'), null);
});

test('calcularSiguienteNumero - toma el máximo aunque haya huecos', () => {
  assert.strictEqual(calcularSiguienteNumero(['C001', 'C003', 'C005'], 'C'), 6);
});

test('calcularSiguienteNumero - ignora códigos de otros prefijos', () => {
  assert.strictEqual(calcularSiguienteNumero(['C001', 'CM010', 'C002'], 'C'), 3);
});

test('calcularSiguienteNumero - devuelve 1 si no hay códigos previos', () => {
  assert.strictEqual(calcularSiguienteNumero([], 'C'), 1);
});

test('construirCodigo - aplica padding por defecto', () => {
  assert.strictEqual(construirCodigo('C', 7), 'C007');
});

test('construirCodigo - respeta padding personalizado', () => {
  assert.strictEqual(construirCodigo('C', 7, 4), 'C0007');
});

test('generarSiguienteCodigo - combina cálculo y construcción', () => {
  assert.strictEqual(generarSiguienteCodigo(['C001', 'C002'], 'C'), 'C003');
});
