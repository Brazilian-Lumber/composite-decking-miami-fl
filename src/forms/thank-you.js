(function() {
  "use strict";
  var first = "", lead = null;
  try {
    first = sessionStorage.getItem("bl_first_name") || "";
    lead = JSON.parse(sessionStorage.getItem("bl_lead") || "null");
    sessionStorage.removeItem("bl_first_name");
    sessionStorage.removeItem("bl_lead");
  } catch (e) {
  }
  var slot = document.querySelector("[data-bl-first-name]");
  if (slot && first) slot.textContent = ", " + first;
  var takeoff = document.querySelector("[data-bl-takeoff]");
  if (takeoff && lead && lead.form_type === "Takeoff") takeoff.hidden = false;
  if (lead && lead.form_type) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "generate_lead", form_type: lead.form_type, brand: lead.brand || "" });
  }
})();
