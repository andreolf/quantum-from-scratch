import { test } from 'node:test';
import assert from 'node:assert';

// ECC functions from crypto-toy-rsa-ecc.js
function modInverse(a, m) {
  a = ((a % m) + m) % m;
  for (let x = 1; x < m; x++) {
    if ((a * x) % m === 1) return x;
  }
  return 1;
}

function eccAdd(P, Q) {
  const p = 97;
  const a = 2;
  
  // Handle point at infinity (identity element)
  if (!P) return Q;
  if (!Q) return P;
  
  // Point doubling: P + P
  if (P.x === Q.x && P.y === Q.y) {
    // If y = 0, then 2P = O (point at infinity)
    if (P.y === 0) return null;
    
    const s = ((3 * P.x * P.x + a) * modInverse(2 * P.y, p)) % p;
    const x3 = (s * s - 2 * P.x) % p;
    const y3 = (s * (P.x - x3) - P.y) % p;
    return { x: (x3 + p) % p, y: (y3 + p) % p };
  } 
  // P + (-P) = O
  else if (P.x === Q.x) {
    return null;
  } 
  // General point addition
  else {
    const s = ((Q.y - P.y) * modInverse((Q.x - P.x + p) % p, p)) % p;
    const x3 = (s * s - P.x - Q.x) % p;
    const y3 = (s * (P.x - x3) - P.y) % p;
    return { x: (x3 + p) % p, y: (y3 + p) % p };
  }
}

function eccMul(P, k) {
  if (k === 0) return null;
  let R = null;
  for (let i = 0; i < k; i++) {
    R = eccAdd(R, P);
    // If we hit point at infinity before completing k additions
    if (R === null && i < k - 1) {
      return null;
    }
  }
  return R;
}

function isOnCurve(point) {
  if (!point) return true; // Point at infinity is on the curve
  const { x, y } = point;
  const p = 97;
  const a = 2, b = 3;
  const lhs = (y * y) % p;
  const rhs = (x * x * x + a * x + b) % p;
  return lhs === rhs;
}

test('Point at infinity is identity', () => {
  const P = { x: 17, y: 10 };
  const Q = eccAdd(null, P);
  assert.deepStrictEqual(Q, P);
  
  const R = eccAdd(P, null);
  assert.deepStrictEqual(R, P);
});

test('Point addition is on curve', () => {
  const P = { x: 17, y: 10 };
  const Q = { x: 1, y: 43 };
  
  assert.ok(isOnCurve(P), 'P should be on curve');
  assert.ok(isOnCurve(Q), 'Q should be on curve');
  
  const R = eccAdd(P, Q);
  assert.ok(isOnCurve(R), 'P + Q should be on curve');
});

test('Point doubling is on curve', () => {
  const P = { x: 17, y: 10 };
  const Q = eccAdd(P, P);
  
  assert.ok(isOnCurve(P), 'P should be on curve');
  assert.ok(isOnCurve(Q), '2P should be on curve');
});

test('Scalar multiplication produces valid points', () => {
  const P = { x: 17, y: 10 };
  
  for (let k = 1; k <= 13; k++) {
    const Q = eccMul(P, k);
    assert.ok(isOnCurve(Q), `${k}P should be on curve or at infinity`);
  }
});

test('Point (17,10) has order 50', () => {
  const P = { x: 17, y: 10 };
  
  // Check that multiples up to 49 are not infinity
  for (let k = 1; k <= 49; k++) {
    const Q = eccMul(P, k);
    assert.ok(Q !== null, `${k}P should not be point at infinity`);
  }
  
  // Check that 50P = O (point at infinity)
  const Q = eccMul(P, 50);
  assert.strictEqual(Q, null, '50P should be point at infinity');
});

test('Default discrete log target (1,43) is 3P', () => {
  const P = { x: 17, y: 10 };
  const target = { x: 1, y: 43 };
  
  const Q = eccMul(P, 3);
  assert.deepStrictEqual(Q, target, '3P should equal target (1,43)');
});

test('P + (-P) = O', () => {
  const P = { x: 17, y: 10 };
  const minusP = { x: 17, y: 97 - 10 }; // -P has same x, negated y mod 97
  
  const result = eccAdd(P, minusP);
  assert.strictEqual(result, null, 'P + (-P) should be point at infinity');
});
