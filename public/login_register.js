const client = window.supabaseClient || window.supabase_client || null;
const $ = (id) => document.getElementById(id);
const EYE_OPEN =
  '<svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF =
  '<svg viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
// --- FRIENDLY ERRORS FOR USERS ---
function friendlyError(e) {
  const msg = (e && e.message ? e.message : String(e || "")).toLowerCase();
  if (!navigator.onLine)
    return "Cannot reach server. Check your internet and try again.";
  if (
    msg.includes("failed to fetch") ||
    msg.includes("network") ||
    msg.includes("fetch") ||
    msg.includes("load failed") ||
    msg.includes("cannot reach") ||
    msg.includes("timeout") ||
    msg.includes("offline") ||
    msg.includes("supabase not loaded") ||
    msg.includes("supabaseclient")
  )
    return "Cannot reach server. Check your internet and try again.";
  if (
    msg.includes("invalid login") ||
    msg.includes("invalid email") ||
    msg.includes("invalid credentials")
  )
    return "Wrong email or password. Please try again.";
  if (
    msg.includes("already registered") ||
    msg.includes("already exists") ||
    msg.includes("user already")
  )
    return "That email is already registered. Try logging in.";
  if (
    msg.includes("expired") ||
    (msg.includes("invalid") && msg.includes("otp")) ||
    (msg.includes("invalid") && msg.includes("code"))
  )
    return "That code is wrong or expired. Please request a new code.";
  if (msg.includes("password") && msg.includes("6"))
    return "Password must be at least 8 characters.";
  return e && e.message
    ? e.message
    : "Cannot reach server. Check your internet and try again.";
}
function isOffline() {
  if (!navigator.onLine) return true;
  if (!client) return true;
  return false;
}
function show(id) {
  ["loginPanel", "registerPanel", "verifyPanel"].forEach((p) =>
    $(p).classList.add("hidden"),
  );
  $(id).classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
$("toRegister").onclick = () => show("registerPanel");
$("toLogin").onclick = () => show("loginPanel");
$("backLogin").onclick = () => show("loginPanel");
function openModal(id) {
  $(id).classList.remove("hidden");
}
function closeModal(id) {
  $(id).classList.add("hidden");
}
function acceptTerms(id) {
  $(id).classList.add("hidden");
  const agree = $("agree");
  if (agree) {
    agree.checked = true;
    clearErr("agreeErr", null);
    agree.style.transform = "scale(1.3)";
    setTimeout(() => (agree.style.transform = "scale(1)"), 200);
  }
}
document.querySelectorAll(".modal").forEach(
  (m) =>
    (m.onclick = (e) => {
      if (e.target === m) m.classList.add("hidden");
    }),
);
$("role").onchange = () => {
  $("sellerBox").classList.toggle("hidden", $("role").value !== "seller");
  $("driverBox").classList.toggle("hidden", $("role").value !== "driver");
};
let photoData = null;
$("photoBtn").onclick = () => $("photoInput").click();
$("avatar").onclick = () => $("photoInput").click();
$("photoInput").onchange = () => {
  const f = $("photoInput").files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    photoData = r.result;
    $("avatar").innerHTML = `<img src="${photoData}" alt="Profile photo">`;
  };
  r.readAsDataURL(f);
};
function fail(errId, inputId, msg) {
  const e = $(errId);
  e.textContent = msg;
  e.classList.remove("show");
  void e.offsetWidth;
  e.classList.add("show");
  if (inputId) {
    const inp = $(inputId);
    inp.classList.remove("bad");
    void inp.offsetWidth;
    inp.classList.add("bad");
    inp.focus();
  }
  return false;
}
function clearErr(errId, inputId) {
  const e = $(errId);
  if (e) {
    e.textContent = "";
    e.classList.remove("show");
  }
  if (inputId) $(inputId)?.classList.remove("bad");
}
["fullname", "email", "phone", "regPass", "confirmPass"].forEach((id) => {
  $(id).addEventListener("input", () => clearErr(id + "Err", id));
});
function feed(id, msg, bad) {
  const el = $(id);
  el.textContent = msg;
  el.classList.add("show");
  if (bad) el.classList.add("bad");
  else el.classList.remove("bad");
}
document.querySelectorAll(".eye").forEach((b) => {
  b.onclick = () => {
    const inp = $(b.dataset.eye);
    if (!inp) return;
    const showPass = inp.type === "password";
    inp.type = showPass ? "text" : "password";
    b.innerHTML = showPass ? EYE_OFF : EYE_OPEN;
  };
});
function setRule(id, ok) {
  const li = $(id);
  if (!li) return;
  li.classList.toggle("ok", ok);
  const s = li.querySelector("span");
  if (s) {
    s.textContent = ok ? "✓" : "X";
    s.style.color = ok ? "#4ade80" : "#ff5c7a";
  }
}
function checkPassRules() {
  const p = $("regPass").value,
    c = $("confirmPass").value;
  setRule("ruleLen", p.length >= 8);
  setRule("ruleNum", /\d/.test(p));
  setRule("ruleCap", /[A-Z]/.test(p));
  setRule("ruleSym", /[^A-Za-z0-9]/.test(p));
  const match = p.length > 0 && p === c;
  const mEl = $("ruleMatch");
  if (mEl) {
    mEl.classList.toggle("ok", match);
    mEl.innerHTML =
      (match ? "Passwords match " : "Passwords don't match ") +
      `<span style="color:${match ? "#4ade80" : "#ff5c7a"};font-weight:800">${match ? "✓" : "X"}</span>`;
  }
}
$("regPass").addEventListener("input", checkPassRules);
$("confirmPass").addEventListener("input", checkPassRules);
checkPassRules();
$("registerBtn").onclick = async () => {
  [
    "fullnameErr",
    "emailErr",
    "phoneErr",
    "regPassErr",
    "confirmErr",
    "sellerIdErr",
    "farmLocErr",
    "sellerCheckErr",
    "vehMakeErr",
    "vehYearErr",
    "vehPlateErr",
    "driverAreaErr",
    "licenceErr",
    "addressErr",
    "bankErr",
    "driverCheckErr",
    "agreeErr",
  ].forEach((id) => clearErr(id));
  $("regFeed").classList.remove("show");
  const name = $("fullname").value.trim(),
    email = $("email").value.trim(),
    phone = $("phone").value.trim(),
    pass = $("regPass").value,
    confirm = $("confirmPass").value,
    role = $("role").value;
  if (!name) return fail("fullnameErr", "fullname", "Full Name required");
  if (!email) return fail("emailErr", "email", "Email required");
  if (!email.includes("@"))
    return fail("emailErr", "email", "Valid Email required");
  if (!phone) return fail("phoneErr", "phone", "Phone Number required");
  if (phone.replace(/[^0-9]/g, "").length < 7)
    return fail("phoneErr", "phone", "Valid Phone Number required");
  if (!pass) return fail("regPassErr", "regPass", "Password required");
  if (pass.length < 8)
    return fail(
      "regPassErr",
      "regPass",
      "Password must be at least 8 characters",
    );
  if (!/\d/.test(pass))
    return fail(
      "regPassErr",
      "regPass",
      "Password must include at least 1 number",
    );
  if (!/[A-Z]/.test(pass))
    return fail(
      "regPassErr",
      "regPass",
      "Password must include at least 1 capital letter",
    );
  if (!/[^A-Za-z0-9]/.test(pass))
    return fail(
      "regPassErr",
      "regPass",
      "Password must include at least 1 symbol ($, !, etc.)",
    );
  if (!confirm)
    return fail("confirmErr", "confirmPass", "Confirm Password required");
  if (pass !== confirm)
    return fail("confirmErr", "confirmPass", "Passwords do not match");
  if (role === "seller") {
    if (!$("sellerId").value.trim())
      return fail("sellerIdErr", "sellerId", "Seller ID required");
    if (!$("farmLoc").value.trim())
      return fail("farmLocErr", "farmLoc", "Farm Location required");
    if (!$("sellerCheck").checked)
      return fail("sellerCheckErr", null, "Seller declaration required");
  }
  if (role === "driver") {
    if (!$("vehMake").value.trim())
      return fail("vehMakeErr", "vehMake", "Vehicle Make required");
    if (!$("vehYear").value)
      return fail("vehYearErr", "vehYear", "Vehicle Year required");
    if (!$("vehPlate").value.trim())
      return fail("vehPlateErr", "vehPlate", "Vehicle Plate required");
    if (!$("driverArea").value.trim())
      return fail("driverAreaErr", "driverArea", "Driver Area required");
    if (!$("licence").files.length)
      return fail("licenceErr", null, "Driver's Licence required");
    if (!$("addressDoc").files.length)
      return fail("addressErr", null, "Proof of Address required");
    if (!$("bank").value.trim())
      return fail("bankErr", "bank", "Bank Details required");
    if (!$("driverCheck").checked)
      return fail("driverCheckErr", null, "Driver declaration required");
  }
  if (!$("agree").checked)
    return fail(
      "agreeErr",
      null,
      "You must agree to Terms of Use and Privacy Policy",
    );
  if (isOffline()) {
    feed(
      "regFeed",
      "Cannot reach server. Check your internet and try again.",
      true,
    );
    return;
  }
  $("registerBtn").textContent = "Creating account...";
  $("registerBtn").disabled = true;
  try {
    const { data, error } = await client.auth.signUp({
      email,
      password: pass,
      options: { data: { full_name: name, phone, role } },
    });
    if (error) throw error;
    if (data.user?.identities?.length === 0) {
      feed(
        "regFeed",
        "That email is already registered. Try logging in.",
        true,
      );
      return;
    }
    $("verifyLabel").textContent = email;
    window._pendingEmail = email;
    feed("regFeed", "Account created! Check your email for the code.");
    show("verifyPanel");
  } catch (e) {
    feed("regFeed", friendlyError(e), true);
  } finally {
    $("registerBtn").textContent = "Register";
    $("registerBtn").disabled = false;
  }
};
$("verifyBtn").onclick = async () => {
  const code = $("code").value.trim();
  if (!code) return fail("codeErr", "code", "Verification Code required");
  if (isOffline())
    return feed(
      "verifyFeed",
      "Cannot reach server. Check your internet and try again.",
      true,
    );
  try {
    const { data, error } = await client.auth.verifyOtp({
      email: window._pendingEmail,
      token: code,
      type: "signup",
    });
    if (error) throw error;
    feed("verifyFeed", "Verified! Opening FarmLink...");
    const role = $("role").value;
    try { localStorage.setItem("farmlinkLastRole", role); } catch (_) {}
    const page =
      role === "seller"
        ? "sell-products.html"
        : role === "driver"
          ? "driver-dashboard.html"
          : "dashboard.html";
    setTimeout(() => (location.href = page), 600);
  } catch (e) {
    feed("verifyFeed", friendlyError(e), true);
  }
};
$("resendBtn").onclick = async () => {
  if (isOffline())
    return feed(
      "verifyFeed",
      "Cannot reach server. Check your internet and try again.",
      true,
    );
  const { error } = await client.auth.resend({
    type: "signup",
    email: window._pendingEmail,
  });
  feed("verifyFeed", error ? friendlyError(error) : "New code sent!", !!error);
};
$("loginBtn").onclick = async () => {
  clearErr("loginEmailErr", "loginEmail");
  clearErr("loginPassErr", "loginPass");
  const email = $("loginEmail").value.trim(),
    pass = $("loginPass").value;
  if (!email) return fail("loginEmailErr", "loginEmail", "Email required");
  if (!email.includes("@"))
    return fail("loginEmailErr", "loginEmail", "Valid Email required");
  if (!pass) return fail("loginPassErr", "loginPass", "Password required");
  if (isOffline())
    return feed(
      "loginFeed",
      "Cannot reach server. Check your internet and try again.",
      true,
    );
  try {
    const { data, error } = await client.auth.signInWithPassword({
      email,
      password: pass,
    });
    if (error) throw error;
    feed("loginFeed", "Login successful. Opening FarmLink...");
    const { data: prof } = await client
      .from("profiles")
      .select("role")
      .eq("id", data.user.id)
      .single();
    const role = prof?.role || "buyer";
    try { localStorage.setItem("farmlinkLastRole", role); } catch (_) {}
    const page =
      role === "seller"
        ? "sell-products.html"
        : role === "driver"
          ? "driver-dashboard.html"
          : role === "admin"
            ? "admin.html"
            : "dashboard.html";
    setTimeout(() => (location.href = page), 600);
  } catch (e) {
    if (/not confirmed/i.test(e.message || "")) {
      window._pendingEmail = email;
      try {
        await client.auth.resend({ type: "signup", email });
      } catch (_) {}
      $("verifyLabel").textContent = email;
      show("verifyPanel");
      return;
    }
    feed("loginFeed", friendlyError(e), true);
  }
};
