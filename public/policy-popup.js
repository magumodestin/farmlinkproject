// Policy Popup
const farmlinkPrivacyHTML = `<h2>FarmLink Privacy Policy</h2><p style="font-size:13px;color:#64748b;">Last Updated: 28 November 2026</p><p><b>1. What we collect:</b> Name, phone number, email when you register, farm location (town / area), listings, crops, prices, photos you upload, device info.</p><p><b>2. What we DO NOT collect:</b> We do NOT collect your bank card, PIN, or ID number. Never share those with anyone claiming to be FarmLink.</p><p><b>3. How we use it:</b> To show your produce to buyers near you, to let buyers contact you, to improve FarmLink and fix bugs.</p><p><b>4. Who sees it:</b> Buyers only see Name, Town, Produce, Price, and Phone Number if you make your listing public. We never sell your personal data.</p><p><b>5. Location:</b> If you allow location, we use it only to show farms near the buyer. You can turn it off in settings.</p><p><b>6. Your Rights (POPIA):</b> You can ask us to see, change, or delete your data at any time.</p><p><b>7. Contact:</b> magumodestiny@gmail.com - South Africa</p>`;
const farmlinkTermsHTML = `<h2>FarmLink - Terms of Use</h2><p>By installing or using FarmLink, you agree to:</p><p>1. FarmLink is a platform connecting farmers and buyers. FarmLink does not buy or sell produce itself.</p><p>2. You are responsible for the accuracy of your prices, stock, and contact details.</p><p>3. You are responsible for your account password. Do not share it.</p><p>4. FarmLink is provided "as is". We work to keep it online, but we do not guarantee it will never have errors or downtime.</p><p>5. You must not use FarmLink for fraud, scams, or illegal activity. Accounts doing this will be blocked.</p><p>6. Your data is handled as described in our Privacy Policy, in line with South Africa's POPIA Act.</p><p>If you do not agree, do not install or use FarmLink.</p><p>Contact: magumodestiny@gmail.com</p>`;
function openPolicyPopup(type) {
  document.getElementById("policyPopupContent").innerHTML =
    type === "privacy" ? farmlinkPrivacyHTML : farmlinkTermsHTML;
  document.getElementById("policyPopup").style.display = "flex";
}
function closePolicyPopup() {
  document.getElementById("policyPopup").style.display = "none";
}
document.getElementById("privacyLink").addEventListener("click", function (e) {
  e.preventDefault();
  openPolicyPopup("privacy");
});
document.getElementById("termsLink").addEventListener("click", function (e) {
  e.preventDefault();
  openPolicyPopup("terms");
});
document
  .getElementById("closePolicyPopup")
  .addEventListener("click", closePolicyPopup);
document
  .getElementById("okPolicyPopup")
  .addEventListener("click", closePolicyPopup);
document.getElementById("policyPopup").addEventListener("click", function (e) {
  if (e.target.id === "policyPopup") closePolicyPopup();
});
