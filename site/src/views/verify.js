export function renderVerify(container) {
  container.innerHTML = `
    <div class="wrap page-wrap">
      <h1>Verify a Certificate</h1>
      <p>Enter a certificate code to verify its authenticity.</p>
      <div class="verify-form">
        <input type="text" id="cert-code" placeholder="Certificate code" />
        <button class="btn btn-primary" id="verify-btn">Verify</button>
      </div>
      <div id="verify-result"></div>
    </div>
  `;
}
