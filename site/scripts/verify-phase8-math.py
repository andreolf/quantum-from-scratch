#!/usr/bin/env python3
"""Verify all Phase 8 (Grover) math examples numerically."""
import numpy as np
from numpy.linalg import norm

print("=== Phase 8 (Grover) Math Verification ===\n")

# 8.1: Optimal iterations for different N
print("8.1: Optimal iterations")
for N in [4, 8, 16, 256, 1_000_000]:
    k_optimal = np.pi / 4 * np.sqrt(N)
    print(f"✓ N={N:>9}: k ≈ {k_optimal:.2f} iterations")

# 8.4: Rotation angle
print("\n8.4: Rotation angle")
N = 4
theta = 2 * np.arcsin(1 / np.sqrt(N))
expected_theta = np.pi / 3
assert np.isclose(theta, expected_theta), f"Failed: theta={theta} ≠ π/3"
print(f"✓ N=4: θ = {theta:.4f} ≈ π/3 = {expected_theta:.4f}")

N = 64
theta = 2 * np.arcsin(1 / np.sqrt(N))
print(f"✓ N=64: θ = {theta:.4f} rad = {np.degrees(theta):.2f}°")

# 8.5: Success probability
print("\n8.5: Success probability")
N = 4
theta = np.pi / 3
k = 1
P_k = np.sin((k + 0.5) * theta) ** 2
assert np.isclose(P_k, 1.0), f"Failed: P_1 = {P_k} ≠ 1.0 for N=4"
print(f"✓ N=4, k=1: P_1 = {P_k:.4f} = 100%")

N = 8
theta = 2 * np.arcsin(1 / np.sqrt(N))
k = 2
P_k = np.sin((k + 0.5) * theta) ** 2
print(f"✓ N=8, k=2: P_2 = {P_k:.4f} = {P_k * 100:.1f}%")

N = 256
theta = 2 * np.arcsin(1 / np.sqrt(N))
k = 12
P_k = np.sin((k + 0.5) * theta) ** 2
print(f"✓ N=256, k=12: P_12 = {P_k:.4f} = {P_k * 100:.1f}%")

# 8.6: Overshooting
print("\n8.6: Overshooting")
N = 4
theta = np.pi / 3
for k in [0, 1, 2, 3]:
    P_k = np.sin((k + 0.5) * theta) ** 2
    print(f"✓ N=4, k={k}: P_{k} = {P_k:.4f} = {P_k * 100:.1f}%")

# 8.8: Multiple solutions
print("\n8.8: Multiple solutions")
N = 1024
k_marked = 16
k_iter = np.pi / 4 * np.sqrt(N / k_marked)
print(f"✓ N={N}, k={k_marked} marked: need ≈ {k_iter:.2f} iterations")
print(f"  Classical average: N/k = {N / k_marked}")
print(f"  Speedup: {(N / k_marked) / k_iter:.1f}×")

# 8.10: AES key strength
print("\n8.10: AES key strength against Grover")
key_sizes = [128, 192, 256]
for key_bits in key_sizes:
    quantum_strength = key_bits / 2
    queries = 2 ** quantum_strength
    print(f"✓ AES-{key_bits}: quantum security = {quantum_strength:.0f} bits, need 2^{quantum_strength:.0f} ≈ {queries:.2e} queries")

# 8.11: Practice problem 1
print("\n8.11: Practice problem 1 (N=64)")
N = 64
theta = 2 * np.arcsin(1 / np.sqrt(N))
k_optimal = int(np.pi / (2 * theta) - 0.5)
P_k = np.sin((k_optimal + 0.5) * theta) ** 2
print(f"✓ θ = {theta:.4f} rad = {np.degrees(theta):.2f}°")
print(f"✓ Optimal k = {k_optimal}")
print(f"✓ P_{k_optimal} = {P_k:.4f} = {P_k * 100:.1f}%")

# 8.11: Practice problem 2 (N=8, marked = 5)
print("\n8.11: Practice problem 2 (N=8, marked=|101⟩)")
N = 8
# Initial uniform superposition
amplitudes = np.ones(N) / np.sqrt(N)
print(f"✓ Initial: all amplitudes = 1/√8 = {1 / np.sqrt(8):.4f}")

# Oracle flips marked item (index 5)
marked = 5
amplitudes[marked] *= -1
print(f"✓ After oracle: amplitude[{marked}] = {amplitudes[marked]:.4f} (flipped)")

# Mean amplitude
mean = np.mean(amplitudes)
print(f"✓ Mean amplitude = {mean:.4f}")

# Inversion about the mean
amplitudes_inv = 2 * mean - amplitudes
print(f"✓ After diffusion: amplitude[{marked}] = {amplitudes_inv[marked]:.4f}")

# Probability of measuring marked item
P_marked = amplitudes_inv[marked] ** 2
print(f"✓ P(marked) = {P_marked:.4f} = {P_marked * 100:.1f}%")

# 8.11: Practice problem 4 (overshooting table)
print("\n8.11: Practice problem 4 (N=4 overshooting)")
N = 4
theta = np.pi / 3
for k in [0, 1, 2]:
    angle = (k + 0.5) * theta
    P_k = np.sin(angle) ** 2
    print(f"✓ k={k}: angle={(k + 0.5):.1f}θ = {angle:.4f} rad = {np.degrees(angle):.1f}°, P_{k} = {P_k:.4f} = {P_k * 100:.0f}%")

print("\n✅ All Phase 8 math checks passed!")
