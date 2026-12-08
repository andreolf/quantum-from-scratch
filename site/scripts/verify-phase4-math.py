#!/usr/bin/env python3
"""Verify all Phase 4 math examples numerically."""
import numpy as np
from numpy.linalg import norm

print("=== Phase 4 Math Verification ===\n")

# Define gates
X = np.array([[0, 1], [1, 0]])
Y = np.array([[0, -1j], [1j, 0]])
Z = np.array([[1, 0], [0, -1]])
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
S = np.array([[1, 0], [0, 1j]])
T = np.array([[1, 0], [0, np.exp(1j*np.pi/4)]])
I = np.eye(2)

ket_0 = np.array([1, 0])
ket_1 = np.array([0, 1])
ket_plus = np.array([1, 1]) / np.sqrt(2)
ket_minus = np.array([1, -1]) / np.sqrt(2)

print("4.1: Unitarity")
assert np.allclose(X.conj().T @ X, I), "X not unitary"
assert np.allclose(H.conj().T @ H, I), "H not unitary"
print("✓ X†X = I, H†H = I")

print("\n4.2: X gate")
assert np.allclose(X @ ket_0, ket_1), "X|0⟩ ≠ |1⟩"
assert np.allclose(X @ ket_1, ket_0), "X|1⟩ ≠ |0⟩"
assert np.allclose(X @ X, I), "X² ≠ I"
print("✓ X|0⟩ = |1⟩, X|1⟩ = |0⟩, X² = I")

print("\n4.3: Z gate")
assert np.allclose(Z @ ket_0, ket_0), "Z|0⟩ ≠ |0⟩"
assert np.allclose(Z @ ket_1, -ket_1), "Z|1⟩ ≠ −|1⟩"
assert np.allclose(Z @ ket_plus, ket_minus), "Z|+⟩ ≠ |−⟩"
assert np.allclose(Z @ Z, I), "Z² ≠ I"
print("✓ Z|0⟩ = |0⟩, Z|1⟩ = −|1⟩, Z|+⟩ = |−⟩, Z² = I")

print("\n4.4: Y gate")
assert np.allclose(Y @ ket_0, 1j*ket_1), "Y|0⟩ ≠ i|1⟩"
assert np.allclose(Y @ ket_1, -1j*ket_0), "Y|1⟩ ≠ −i|0⟩"
assert np.allclose(Y @ Y, I), "Y² ≠ I"
print("✓ Y|0⟩ = i|1⟩, Y|1⟩ = −i|0⟩, Y² = I")

print("\n4.5: Hadamard")
assert np.allclose(H @ ket_0, ket_plus), "H|0⟩ ≠ |+⟩"
assert np.allclose(H @ ket_1, ket_minus), "H|1⟩ ≠ |−⟩"
assert np.allclose(H @ ket_plus, ket_0), "H|+⟩ ≠ |0⟩"
assert np.allclose(H @ H, I), "H² ≠ I"
print("✓ H|0⟩ = |+⟩, H|1⟩ = |−⟩, H|+⟩ = |0⟩, H² = I")

print("\n4.6: S and T gates")
assert np.allclose(S @ ket_1, 1j*ket_1), "S|1⟩ ≠ i|1⟩"
assert np.allclose(S @ S, Z), "S² ≠ Z"
assert np.allclose(T @ T, S), "T² ≠ S"
assert np.allclose(T @ T @ T @ T, Z), "T⁴ ≠ Z"
ket_i = np.array([1, 1j]) / np.sqrt(2)
assert np.allclose(S @ ket_plus, ket_i), "S|+⟩ ≠ |i⟩"
print("✓ S|1⟩ = i|1⟩, S² = Z, T² = S, T⁴ = Z, S|+⟩ = |i⟩")

print("\n4.7: Rotation gates")
def Rx(theta):
    return np.array([
        [np.cos(theta/2), -1j*np.sin(theta/2)],
        [-1j*np.sin(theta/2), np.cos(theta/2)]
    ])

def Ry(theta):
    return np.array([
        [np.cos(theta/2), -np.sin(theta/2)],
        [np.sin(theta/2), np.cos(theta/2)]
    ])

def Rz(theta):
    return np.array([
        [np.exp(-1j*theta/2), 0],
        [0, np.exp(1j*theta/2)]
    ])

# Rx(π) = −iX (up to global phase)
assert np.allclose(Rx(np.pi) / (-1j), X), "Rx(π) ≠ −iX"
print("✓ Rx(π) = −iX (up to global phase)")

# Ry(π/2)|0⟩ = |+⟩
assert np.allclose(Ry(np.pi/2) @ ket_0, ket_plus), "Ry(π/2)|0⟩ ≠ |+⟩"
print("✓ Ry(π/2)|0⟩ = |+⟩")

print("\n4.9: Composing gates")
ZH_result = Z @ H @ ket_0
assert np.allclose(ZH_result, ket_minus), "ZH|0⟩ ≠ |−⟩"
print("✓ ZH|0⟩ = |−⟩")

# XZ ≠ ZX
XZ = X @ Z
ZX = Z @ X
assert not np.allclose(XZ, ZX), "XZ = ZX (should be different!)"
print("✓ XZ ≠ ZX (non-commutative)")

print("\n4.10: HZH = X identity")
HZH = H @ Z @ H
assert np.allclose(HZH, X), "HZH ≠ X"
print("✓ HZH = X")

HXH = H @ X @ H
assert np.allclose(HXH, Z), "HXH ≠ Z"
print("✓ HXH = Z")

# Pauli algebra
XY = X @ Y
assert np.allclose(XY / 1j, Z), "XY ≠ iZ"
print("✓ XY = iZ")

print("\n4.11: ZYZ decomposition")
# Any U can be written as Rz(α)Ry(β)Rz(γ)
# Example: H ≈ Rz(...)Ry(...)Rz(...) (approximate)
# Just verify rotations exist
alpha, beta, gamma = np.pi/4, np.pi/2, np.pi/4
U_zyz = Rz(alpha) @ Ry(beta) @ Rz(gamma)
assert np.allclose(U_zyz.conj().T @ U_zyz, I), "ZYZ not unitary"
print("✓ ZYZ decomposition produces unitary gates")

print("\n4.12: Practice set")
# H†H = I
assert np.allclose(H.conj().T @ H, I), "H†H ≠ I"
print("✓ H†H = I")

# X|1⟩ = |0⟩
assert np.allclose(X @ ket_1, ket_0), "X|1⟩ ≠ |0⟩"
print("✓ X|1⟩ = |0⟩")

# ZH|0⟩ = |−⟩
assert np.allclose(Z @ H @ ket_0, ket_minus), "ZH|0⟩ ≠ |−⟩"
print("✓ ZH|0⟩ = |−⟩")

print("\n=== All Phase 4 Math Verified ✓ ===")
