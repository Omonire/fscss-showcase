// Engineered by Omonire (github.com/omonire)
// Small helper for demo API forms.
async function postDemo(url, data) {
  var res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  var json = await res.json().catch(function () { return { ok: false, message: "Unexpected response" }; });
  if (!res.ok || !json.ok) throw new Error(json.message || "Request failed");
  return json;
}

function bindDemoForm(formId, statusId, url, getData, onOk) {
  var form = document.getElementById(formId);
  var status = document.getElementById(statusId);
  if (!form || !status) return;
  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    status.textContent = "Sending...";
    status.className = "status";
    try {
      var json = await postDemo(url, getData(form));
      status.textContent = json.message || "Done.";
      status.className = "status ok";
      if (onOk) onOk(json, form);
      if (form.reset) form.reset();
    } catch (err) {
      status.textContent = err.message;
      status.className = "status err";
    }
  });
}
