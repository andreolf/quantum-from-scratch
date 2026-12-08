#!/usr/bin/env python3
"""Verify all Phase 5 math examples numerically."""
import numpy as np

print("=== Phase 5 Math Verification ===\n")

# Define gates
I = np.eye(2)
X = np.array([[0, 1], [1, 0]])
Z = np.array([[1, 0], [0, -1]])
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)

# 2-qubit basis states
ket_00 = np.array([1, 0, 0, 0])
ket_01 = np.array([0, 1, 0, 0])
ket_10 = np.array([0, 0, 1, 0])
ket_11 = np.array([0, 0, 0, 1])

# CNOT matrix (control=q0, target=q1)
CNOT = np.array([
    [1, 0, 0, 0],
    [0, 1, 0, 0],
    [0, 0, 0, 1],
    [0, 0, 1, 0]
])

# CZ matrix
CZ = np.array([
    [1, 0, 0, 0],
    [0, 1, 0, 0],
    [0, 0, 1, 0],
    [0, 0, 0, -1]
])

# SWAP matrix
SWAP = np.array([
    [1, 0, 0, 0],
    [0, 0, 1, 0],
    [0, 1, 0, 0],
    [0, 0, 0, 1]
])

print("5.1: Two qubits, four amplitudes")
# |++⟩ = (1/2)(|00⟩ + |01⟩ + |10⟩ + |11⟩)
ket_plus = np.array([1, 1]) / np.sqrt(2)
ket_plus_plus = np.kron(ket_plus, ket_plus)
expected = np.array([1, 1, 1, 1]) / 2
assert np.allclose(ket_plus_plus, expected), "|++⟩ incorrect"
print("✓ |++⟩ = (1/2)(|00⟩ + |01⟩ + |10⟩ + |11⟩)")

# Bell state
bell = np.array([1, 0, 0, 1]) / np.sqrt(2)
assert np.allclose(np.linalg.norm(bell), 1), "Bell state not normalized"
print("✓ Bell state |Φ+⟩ = (1/√2)(|00⟩ + |11⟩) normalized")

print("\n5.2: Reading a circuit diagram")
# H ⊗ I on |00⟩
HI = np.kron(H, I)
result = HI @ ket_00
expected = np.array([1, 0, 1, 0]) / np.sqrt(2)
assert np.allclose(result, expected), "H ⊗ I incorrect"
print("✓ (H ⊗ I)|00⟩ = (1/√2)(|00⟩ + |10⟩)")

print("\n5.3: CNOT")
# CNOT|00⟩ = |00⟩
assert np.allclose(CNOT @ ket_00, ket_00), "CNOT|00⟩ incorrect"
print("✓ CNOT|00⟩ = |00⟩")

# CNOT|10⟩ = |11⟩
assert np.allclose(CNOT @ ket_10, ket_11), "CNOT|10⟩ incorrect"
print("✓ CNOT|10⟩ = |11⟩")

# CNOT|11⟩ = |10⟩
assert np.allclose(CNOT @ ket_11, ket_10), "CNOT|11⟩ incorrect"
print("✓ CNOT|11⟩ = |10⟩")

# Bell state creation: H ⊗ I then CNOT
result = CNOT @ (HI @ ket_00)
expected_bell = np.array([1, 0, 0, 1]) / np.sqrt(2)
assert np.allclose(result, expected_bell), "Bell state creation incorrect"
print("✓ H ⊗ I then CNOT creates |Φ+⟩")

# CNOT is unitary
assert np.allclose(CNOT.T.conj() @ CNOT, np.eye(4)), "CNOT not unitary"
print("✓ CNOT is unitary")

# CNOT² = I
assert np.allclose(CNOT @ CNOT, np.eye(4)), "CNOT² ≠ I"
print("✓ CNOT² = I")

print("\n5.4: CZ and controlled gates")
# CZ|11⟩ = -|11⟩
assert np.allclose(CZ @ ket_11, -ket_11), "CZ|11⟩ incorrect"
print("✓ CZ|11⟩ = −|11⟩")

# CZ is symmetric
assert np.allclose(CZ, CZ.T), "CZ not symmetric"
print("✓ CZ is symmetric")

# CZ is unitary
assert np.allclose(CZ.T.conj() @ CZ, np.eye(4)), "CZ not unitary"
print("✓ CZ is unitary")

print("\n5.5: SWAP")
# SWAP|01⟩ = |10⟩
assert np.allclose(SWAP @ ket_01, ket_10), "SWAP|01⟩ incorrect"
print("✓ SWAP|01⟩ = |10⟩")

# SWAP|10⟩ = |01⟩
assert np.allclose(SWAP @ ket_10, ket_01), "SWAP|10⟩ incorrect"
print("✓ SWAP|10⟩ = |01⟩")

# SWAP² = I
assert np.allclose(SWAP @ SWAP, np.eye(4)), "SWAP² ≠ I"
print("✓ SWAP² = I")

# SWAP = 3 CNOTs
# CNOT₀₁, CNOT₁₀, CNOT₀₁
CNOT_01 = CNOT  # control=0, target=1
CNOT_10 = np.array([  # control=1, target=0
    [1, 0, 0, 0],
    [0, 0, 0, 1],
    [0, 0, 1, 0],
    [0, 1, 0, 0]
])
swap_from_cnots = CNOT_01 @ CNOT_10 @ CNOT_01
assert np.allclose(swap_from_cnots, SWAP), "SWAP ≠ 3 CNOTs"
print("✓ SWAP = 3 CNOTs")

print("\n5.12: Practice set")
# Normalize (|01⟩ + |10⟩)
unnorm = ket_01 + ket_10
norm = unnorm / np.linalg.norm(unnorm)
expected = (ket_01 + ket_10) / np.sqrt(2)
assert np.allclose(norm, expected), "Normalization incorrect"
print("✓ (|01⟩ + |10⟩) normalized = (1/√2)(|01⟩ + |10⟩)")

print("\n=== All Phase 5 Math Verified ✓ ===")
