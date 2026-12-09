(() => {
  const config = window.APP_CONFIG || {};
  const form = document.getElementById("name-form");
  const input = document.getElementById("name-input");
  const message = document.getElementById("form-message");
  let supabase = null;

  const configured = config.SUPABASE_URL && config.SUPABASE_ANON_KEY &&
    !config.SUPABASE_URL.includes("YOUR_") && !config.SUPABASE_ANON_KEY.includes("YOUR_");

  if (configured && window.supabase) {
    supabase = window.supabase.createClient(config.SUPABASE_URL, config.SUPABASE_ANON_KEY);
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = input.value.trim().replace(/\s+/g, " ");
    if (name.length < 2) {
      message.textContent = "कृपया आफ्नो नाम लेख्नुहोस्।";
      message.className = "error";
      return;
    }
    if (!supabase) {
      message.textContent = "Database connect गरिएको छैन।";
      message.className = "error";
      return;
    }
    input.disabled = true;
    message.textContent = "सेभ हुँदैछ…";
    message.className = "";
    const { error } = await supabase.from("names").insert({ name });
    input.disabled = false;
    if (error) {
      console.error(error);
      message.textContent = "नाम सेभ भएन। फेरि प्रयास गर्नुहोस्।";
      message.className = "error";
      return;
    }
    input.value = "";
    message.textContent = "धन्यवाद!";
    message.className = "";
    input.focus();
  });
})();
