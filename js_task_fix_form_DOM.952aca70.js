"use strict";var inputs=document.querySelectorAll("form input");inputs.forEach(function(t){var e=t.getAttribute("name"),r=document.createElement("label");r.classList.add("field-label"),r.setAttribute("for",t.id),r.textContent=e;var a=e.charAt(0).toUpperCase()+e.slice(1);t.setAttribute("placeholder",a),t.parentElement.append(r)});
//# sourceMappingURL=js_task_fix_form_DOM.952aca70.js.map
