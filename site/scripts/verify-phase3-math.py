#!/usr/bin/env python3
"""Verify all Phase 3 math examples numerically."""
import numpy as np
from numpy.linalg import norm

print("=== Phase 3 Math Verification ===\n")

# 3.1: Normalization
print("3.1: Normalization")
alpha, beta = 3/5, 4/5
assert np.isclose(alpha**2 + beta**2, 1), f"Failed: {alpha}² + {beta}² ≠ 1"
print(f"✓ (3/5)² + (4/5)² = {alpha**2 + beta**2} = 1")

psi = np.array([1/np.sqrt(2), 1/np.sqrt(2)])
assert np.isclose(norm(psi), 1), "Failed: |+⟩ not normalized"
print(f"✓ |+⟩ normalized: ||ψ|| = {norm(psi)}")

# 3.2: Probabilities
print("\n3.2: Probabilities")
psi = np.array([1/np.sqrt(3), np.sqrt(2/3)])
P0 = np.abs(psi[0])**2
P1 = np.abs(psi[1])**2
assert np.isclose(P0, 1/3), f"Failed: P(0) = {P0} ≠ 1/3"
assert np.isclose(P1, 2/3), f"Failed: P(1) = {P1} ≠ 2/3"
assert np.isclose(P0 + P1, 1), f"Failed: P(0)+P(1) = {P0+P1} ≠ 1"
print(f"✓ P(0) = {P0:.4f} ≈ 1/3, P(1) = {P1:.4f} ≈ 2/3")

psi = np.array([1/np.sqrt(2), 1j/np.sqrt(2)])
P0 = np.abs(psi[0])**2
P1 = np.abs(psi[1])**2
assert np.isclose(P0, 0.5), f"Failed: P(0) = {P0} ≠ 0.5"
assert np.isclose(P1, 0.5), f"Failed: P(1) = {P1} ≠ 0.5"
print(f"✓ For (1/√2)|0⟩ + (i/√2)|1⟩: P(0)=P(1)={P0}")

# 3.4: Born rule examples
print("\n3.4: Born rule")
assert np.isclose(np.abs(1j)**2, 1), "Failed: |i|² ≠ 1"
print(f"✓ |i|² = {np.abs(1j)**2}")

psi = np.array([1/np.sqrt(3), np.sqrt(2/3)])
P0 = np.abs(psi[0])**2
assert np.isclose(P0, 1/3), f"Failed: P(0) = {P0} ≠ 1/3"
print(f"✓ P(0) for (1/√3)|0⟩ + (√(2/3))|1⟩ = {P0:.4f}")

theta = np.pi/4
assert np.isclose(np.abs(np.exp(1j*theta))**2, 1), f"Failed: |e^(iθ)|² ≠ 1"
print(f"✓ |e^(iθ)|² = 1 for any θ")

# 3.6: Measuring in other bases
print("\n3.6: X basis")
ket_plus = np.array([1/np.sqrt(2), 1/np.sqrt(2)])
ket_minus = np.array([1/np.sqrt(2), -1/np.sqrt(2)])
ket_0 = np.array([1, 0])

# |0⟩ = (|+⟩ + |−⟩)/√2
reconstructed = (ket_plus + ket_minus) / np.sqrt(2)
assert np.allclose(reconstructed, ket_0), "Failed: |0⟩ ≠ (|+⟩+|−⟩)/√2"
print(f"✓ |0⟩ = (|+⟩ + |−⟩)/√2")

P_plus = np.abs(np.vdot(ket_plus, ket_0))**2
P_minus = np.abs(np.vdot(ket_minus, ket_0))**2
assert np.isclose(P_plus, 0.5) and np.isclose(P_minus, 0.5), "Failed: X measurement of |0⟩"
print(f"✓ Measure |0⟩ in X basis: P(+)={P_plus}, P(−)={P_minus}")

# 3.8: Global vs relative phase
print("\n3.8: Global phase")
psi1 = ket_plus
psi2 = np.exp(1j * np.pi/3) * ket_plus
P0_1 = np.abs(psi1[0])**2
P0_2 = np.abs(psi2[0])**2
assert np.isclose(P0_1, P0_2), f"Failed: global phase changed probability"
print(f"✓ |+⟩ and e^(iπ/3)|+⟩ have same P(0): {P0_1:.4f} = {P0_2:.4f}")

# Check orthogonality
inner = np.vdot(ket_plus, ket_minus)
assert np.isclose(inner, 0), f"Failed: ⟨+|−⟩ = {inner} ≠ 0"
print(f"✓ ⟨+|−⟩ = {inner:.6f} ≈ 0 (orthogonal)")

# 3.9: Bloch sphere
print("\n3.9: Bloch sphere")
# |0⟩ → north pole (0,0,1)
# Bloch vector: n = ⟨ψ|σ|ψ⟩ where σ = (X,Y,Z)
X = np.array([[0, 1], [1, 0]])
Y = np.array([[0, -1j], [1j, 0]])
Z = np.array([[1, 0], [0, -1]])

ket_0 = np.array([1, 0])
n_x = np.vdot(ket_0, X @ ket_0).real
n_y = np.vdot(ket_0, Y @ ket_0).real
n_z = np.vdot(ket_0, Z @ ket_0).real
bloch_0 = np.array([n_x, n_y, n_z])
expected_0 = np.array([0, 0, 1])
assert np.allclose(bloch_0, expected_0), f"Failed: Bloch(|0⟩) = {bloch_0} ≠ {expected_0}"
print(f"✓ Bloch(|0⟩) = {bloch_0} (north pole)")

ket_plus = np.array([1/np.sqrt(2), 1/np.sqrt(2)])
n_x = np.vdot(ket_plus, X @ ket_plus).real
n_y = np.vdot(ket_plus, Y @ ket_plus).real
n_z = np.vdot(ket_plus, Z @ ket_plus).real
bloch_plus = np.array([n_x, n_y, n_z])
expected_plus = np.array([1, 0, 0])
assert np.allclose(bloch_plus, expected_plus), f"Failed: Bloch(|+⟩) = {bloch_plus} ≠ {expected_plus}"
print(f"✓ Bloch(|+⟩) = {bloch_plus} (positive x-axis)")

# 3.10: Hadamard
print("\n3.10: Hadamard")
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
ket_0 = np.array([1, 0])
H_ket_0 = H @ ket_0
expected_plus = np.array([1/np.sqrt(2), 1/np.sqrt(2)])
assert np.allclose(H_ket_0, expected_plus), f"Failed: H|0⟩ = {H_ket_0} ≠ |+⟩"
print(f"✓ H|0⟩ = {H_ket_0} = |+⟩")

H_ket_plus = H @ ket_plus
expected_0 = np.array([1, 0])
assert np.allclose(H_ket_plus, expected_0), f"Failed: H|+⟩ = {H_ket_plus} ≠ |0⟩"
print(f"✓ H|+⟩ = {H_ket_plus} = |0⟩")

# 3.12: Shots calculation
print("\n3.12: Shots")
epsilon = 0.01
delta = 0.05
N = (1/(4*epsilon**2)) * np.log(2/delta)
print(f"✓ N ≈ {N:.0f} shots for ε={epsilon}, δ={delta}")

# 3.13: Interference
print("\n3.13: Interference")
A1 = 1/np.sqrt(2)
A2 = -1/np.sqrt(2)
P_quantum = np.abs(A1 + A2)**2
P_classical = np.abs(A1)**2 + np.abs(A2)**2
assert np.isclose(P_quantum, 0), f"Failed: |A1+A2|² = {P_quantum} ≠ 0"
assert np.isclose(P_classical, 1), f"Failed: |A1|²+|A2|² = {P_classical} ≠ 1"
print(f"✓ Destructive interference: |1/√2 − 1/√2|² = {P_quantum}")
print(f"✓ Classical (no interference): 1/2 + 1/2 = {P_classical}")

A1 = 1/np.sqrt(2)
A2 = 1j/np.sqrt(2)
P_quantum = np.abs(A1 + A2)**2
print(f"✓ Constructive interference: |1/√2 + i/√2|² = {P_quantum}")

# 3.14: Practice set
print("\n3.14: Practice set")
alpha, beta = 3/5, 4/5
assert np.isclose(alpha**2 + beta**2, 1), "Failed: normalization"
print(f"✓ (3/5)² + (4/5)² = 1")

psi = np.array([1/np.sqrt(3), np.sqrt(2/3)])
assert np.isclose(np.abs(psi[0])**2, 1/3), "Failed: P(0)"
assert np.isclose(np.abs(psi[1])**2, 2/3), "Failed: P(1)"
print(f"✓ P(0)=1/3, P(1)=2/3 for (1/√3)|0⟩ + (√(2/3))|1⟩")

ket_plus = np.array([1/np.sqrt(2), 1/np.sqrt(2)])
ket_0 = np.array([1, 0])
P0 = np.abs(np.vdot(ket_0, ket_plus))**2
assert np.isclose(P0, 0.5), "Failed: measure |+⟩ in Z"
print(f"✓ Measure |+⟩ in Z: P(0)=P(1)=0.5")

inner = np.vdot(ket_plus, ket_minus)
assert np.isclose(inner, 0), "Failed: orthogonality"
print(f"✓ ⟨+|−⟩ = 0")

print("\n=== All Phase 3 Math Verified ✓ ===")
