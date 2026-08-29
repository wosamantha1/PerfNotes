/* Set this to a Formspree endpoint (https://formspree.io/f/your-form-id) to receive contact messages on Vercel. */
const contactFormEndpoint = "";

const byType = (type) => window.RESOURCES.filter((item) => item.type === type);
const escapeHtml = (value) => value.replace(/[&<>'"]/g, (character) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", "'":"&#39;", '"':"&quot;" }[character]));

function renderCards(container, items, emptyMessage) {
  container.innerHTML = items.length ? items.map((item) => `
    <a class="resource-card" href="${item.url}" target="_blank" rel="noopener noreferrer">
      <span class="resource-tag">${escapeHtml(item.subject)}</span><h3>${escapeHtml(item.title)}</h3><span>Open resource ↗</span>
    </a>`).join("") : `<p class="empty">${emptyMessage}</p>`;
}

function start() {
  const notes = byType("note"); const quizlets = byType("quizlet"); const sat = byType("sat"); const college = byType("college");
  renderCards(document.querySelector("#notes-content"), notes, "No notes available.");
  renderCards(document.querySelector("#sat-content"), sat, "No SAT resources available.");
  const filter = document.querySelector("#quizlet-filter");
  [...new Set(quizlets.map((item) => item.subject))].sort().forEach((subject) => filter.add(new Option(subject, subject)));
  const updateQuizlets = () => { const query = document.querySelector("#quizlet-search").value.toLowerCase(); const subject = filter.value; renderCards(document.querySelector("#quizlets-content"), quizlets.filter((item) => (subject === "all" || item.subject === subject) && `${item.title} ${item.subject}`.toLowerCase().includes(query)), "No matching Quizlets found."); };
  const updateCollege = () => { const query = document.querySelector("#college-search").value.toLowerCase(); renderCards(document.querySelector("#college-content"), college.filter((item) => `${item.title} ${item.subject}`.toLowerCase().includes(query)), "No matching opportunities found."); };
  document.querySelector("#quizlet-search").addEventListener("input", updateQuizlets); filter.addEventListener("change", updateQuizlets); document.querySelector("#college-search").addEventListener("input", updateCollege); updateQuizlets(); updateCollege();
  const menu = document.querySelector(".menu-toggle"); const nav = document.querySelector("#site-nav"); menu.addEventListener("click", () => { const open = nav.classList.toggle("is-open"); menu.setAttribute("aria-expanded", String(open)); });
  document.querySelector("#contact-form").addEventListener("submit", async (event) => { event.preventDefault(); const status = document.querySelector("#form-status"); if (!event.currentTarget.reportValidity()) return; if (!contactFormEndpoint) { status.textContent = "Contact delivery is not configured yet. Add your Formspree endpoint in app.js before publishing."; return; } try { const response = await fetch(contactFormEndpoint, { method:"POST", headers:{ Accept:"application/json" }, body:new FormData(event.currentTarget) }); if (!response.ok) throw new Error(); event.currentTarget.reset(); status.textContent = "Thanks—your message was sent."; } catch { status.textContent = "Your message could not be sent. Please try again later."; } });
}
start();
