const form = document.getElementById("support-form");
const statusEl = document.getElementById("form-status");
const recentList = document.getElementById("recent-list");
const chatForm = document.getElementById("chat-form");
const chatWindow = document.getElementById("chat-window");
const chatQuestion = document.getElementById("chat-question");

const faqBank = [
  {
    keywords: ["chest pain", "chest tight", "severe pain", "breathless"],
    response: "If chest pain or severe breathlessness is present, treat as an emergency. Call local emergency services and do not wait.",
  },
  {
    keywords: ["fever", "temperature"],
    response:
      "Monitor temperature, rest, and hydrate. Seek medical help if fever is above 102°F or persists beyond 48 hours.",
  },
  {
    keywords: ["cough", "cold", "sore throat"],
    response:
      "Rest, warm fluids, and salt-water gargles can help mild coughs/sore throat. If high fever, trouble breathing, or symptoms last >3 days, get clinical advice.",
  },
  {
    keywords: ["first aid", "bleed", "injury", "wound"],
    response:
      "Apply pressure with a clean cloth, elevate the wound if possible, and seek medical care for deep cuts. Clean minor cuts with clean water and cover with a sterile bandage.",
  },
  {
    keywords: ["stress", "anxiety", "mental", "panic"],
    response:
      "Try deep breathing (inhale 4s, hold 4s, exhale 6s), rest, and reach out to a trusted person. Contact local support if symptoms worsen or if there is risk of self-harm.",
  },
  {
    keywords: ["hydration", "water", "dehydration", "vomit", "diarrhea"],
    response:
      "Sip water regularly; use oral rehydration salts if available. Seek care if unable to keep fluids, there is blood in stool, or dizziness persists.",
  },
  {
    keywords: ["asthma", "inhaler", "wheeze"],
    response:
      "Use your prescribed reliever inhaler as directed. If breathing is still hard, lips turn blue, or speaking is difficult, seek emergency care immediately.",
  },
  {
    keywords: ["diabetes", "sugar", "glucose", "insulin"],
    response:
      "If feeling shaky/sweaty, take fast-acting carbs (juice, glucose tablet) and recheck. For very high sugar with vomiting or rapid breathing, seek urgent care.",
  },
  {
    keywords: ["blood pressure", "bp", "hypertension", "headache"],
    response:
      "If on BP meds, take them regularly. Rest, reduce salt, and hydrate. If severe headache, vision changes, or BP is very high, seek medical review.",
  },
  {
    keywords: ["medication", "refill", "prescription"],
    response:
      "List the medication name, dose, and days left. For controlled drugs, a fresh prescription may be needed. Contact the clinic for a refill plan.",
  },
  {
    keywords: ["vaccination", "vaccine", "immunization"],
    response:
      "Carry your vaccine card if available. Mild fever/soreness after vaccination is common; hydrate and rest. Seek care for high fever or swelling that worsens.",
  },
  {
    keywords: ["volunteer", "help"],
    response:
      "Volunteers: confirm your availability, preferred tasks, and location. A coordinator will share assignments soon.",
  },
  {
    keywords: ["appointment", "doctor", "clinic"],
    response:
      "Check nearest clinic hours, carry prior reports, and list current medications. Arrive 15 minutes early if possible.",
  },
];

const roleAutoResponse = {
  Patient: "A volunteer will contact you within 24 hours for next steps.",
  Volunteer: "Thank you for stepping up to help. We will share assignments soon.",
  "General Support": "Thanks for supporting the program. We will route your message to the right team.",
};

function setError(name, message) {
  const errorEl = document.querySelector(`[data-error-for="${name}"]`);
  if (errorEl) errorEl.textContent = message;
}

function clearErrors() {
  document.querySelectorAll(".error").forEach((el) => (el.textContent = ""));
}

function validate(formData) {
  const errors = {};
  if (!formData.name.trim()) errors.name = "Name is required.";
  if (!formData.email.trim() || !formData.email.includes("@")) errors.email = "Valid email is required.";
  if (!formData.role) errors.role = "Select a role.";
  if (!formData.message.trim()) errors.message = "Please add a short message.";
  return errors;
}

function renderRecent(entries) {
  if (!entries.length) {
    recentList.innerHTML = "<li class=\"recent-item\">No submissions yet.</li>";
    return;
  }
  recentList.innerHTML = entries
    .map(
      (e) =>
        `<li class="recent-item"><strong>${e.name}</strong> · ${e.role}<br>${e.message}<br><span class="muted">${new Date(
          e.submittedAt
        ).toLocaleString()}</span></li>`
    )
    .join("");
}

async function fetchRecent() {
  try {
    const res = await fetch("/api/requests");
    const data = await res.json();
    renderRecent(data.recent || []);
  } catch (err) {
    console.error(err);
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearErrors();
  statusEl.textContent = "";

  const formData = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    role: form.role.value,
    message: form.message.value.trim(),
  };

  const errors = validate(formData);
  if (Object.keys(errors).length) {
    Object.entries(errors).forEach(([key, msg]) => setError(key, msg));
    statusEl.textContent = "Fix highlighted fields.";
    return;
  }

  try {
    const res = await fetch("/api/requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (!res.ok) throw new Error("Could not submit");

    const { entry } = await res.json();
    const auto = roleAutoResponse[formData.role] || "We received your message.";
    statusEl.textContent = `${auto} Saved as request #${entry.id}.`;
    form.reset();
    fetchRecent();
  } catch (err) {
    statusEl.textContent = "Something went wrong. Please try again.";
    console.error(err);
  }
});

function addChatBubble(text, isUser = false) {
  const bubble = document.createElement("div");
  bubble.className = `chat-bubble ${isUser ? "chat-bubble--user" : "chat-bubble--bot"}`;
  bubble.textContent = text;
  chatWindow.appendChild(bubble);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function findFaqAnswer(question) {
  const normalized = question.toLowerCase();
  for (const item of faqBank) {
    const matched = item.keywords.some((kw) => normalized.includes(kw));
    if (matched) return item.response;
  }
  return "I could not find an exact match. Please share symptoms, urgency, and location so a volunteer can guide you.";
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = chatQuestion.value.trim();
  if (!question) return;
  addChatBubble(question, true);
  const answer = findFaqAnswer(question);
  addChatBubble(answer, false);
  chatQuestion.value = "";
});

// Seed chat with a friendly intro
addChatBubble(
  "Hi! Ask about chest pain, fever, cough/cold, first aid, stress, hydration, asthma, diabetes, blood pressure, volunteering, or appointments."
);

fetchRecent();
