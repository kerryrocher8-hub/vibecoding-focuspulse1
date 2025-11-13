document.addEventListener("DOMContentLoaded", () => {
  console.log("✅ FocusPulse script loaded");

  // ===== TIMER LOGIC =====
  let durationMinutes = 0;
  let timeLeftSeconds = 0;
  let fullSessionSeconds = 0;
  let timerInterval = null;
  let sessionsCompleted = 0;

  const timerDisplay = document.getElementById("timerDisplay");
  const progressFill = document.getElementById("progressFill");
  const sessionCount = document.getElementById("sessionCount");

  // Set time
  document.getElementById("setTimeBtn").addEventListener("click", () => {
    const input = prompt("⏱ Enter session duration (minutes):");
    if (input && !isNaN(input)) {
      durationMinutes = parseInt(input);
      fullSessionSeconds = durationMinutes * 60;
      timeLeftSeconds = fullSessionSeconds;
      timerDisplay.textContent = `Session ${durationMinutes}m`;
      progressFill.style.width = "0%";
    } else {
      alert("Please enter a valid number.");
    }
  });

  // Start timer
  function startTimer() {
    if (timeLeftSeconds <= 0) {
      alert("Set a session time first.");
      return;
    }

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
      const min = Math.floor(timeLeftSeconds / 60);
      const sec = timeLeftSeconds % 60;
      timerDisplay.textContent = `${min}:${sec < 10 ? "0" : ""}${sec}`;

      const progress =
        ((fullSessionSeconds - timeLeftSeconds) / fullSessionSeconds) * 100;
      progressFill.style.width = `${Math.min(progress, 100)}%`;

      timeLeftSeconds--;

      if (timeLeftSeconds < 0) {
        clearInterval(timerInterval);
        timerDisplay.textContent = "🎉 Done!";
        progressFill.style.width = "100%";
        sessionsCompleted++;
        sessionCount.textContent = sessionsCompleted;
        alert("Focus session complete! Great job!");
      }
    }, 1000);
  }

  document.getElementById("startBtn").addEventListener("click", startTimer);

  // Pause
  document.getElementById("pauseBtn").addEventListener("click", () => {
    clearInterval(timerInterval);
    timerDisplay.textContent = "⏸️ Paused";
  });

  // Resume
  document.getElementById("resumeBtn").addEventListener("click", () => {
    if (timeLeftSeconds > 0) {
      startTimer();
    }
  });

  // Reset
  document.getElementById("resetBtn").addEventListener("click", () => {
    clearInterval(timerInterval);
    timeLeftSeconds = fullSessionSeconds;
    timerDisplay.textContent = "00:00";
    progressFill.style.width = "0%";
  });

  // ===== MOOD → FOCUS PLAN =====
  const plans = {
    Calm: "🪷 5-min breathing → 25-min deep focus → 5-min stretch.",
    Motivated: "🔥 30-min focus sprint → 10-min break → repeat once.",
    Tired: "😴 15-min light task → 5-min walk → 20-min focus.",
    Stressed: "🌿 10-min calm music → 20-min focus → 5-min stretch.",
    Happy: "😊 25-min creative work → 10-min fun break.",
    Sad: "💜 10-min journaling → 20-min gentle focus.",
    Creative: "🎨 15-min brainstorm → 15-min building ideas."
  };

  document.getElementById("generatePlanBtn").addEventListener("click", () => {
    const mood = document.getElementById("moodSelect").value;
    const output = document.getElementById("moodResult");
    const lastMoodLabel = document.getElementById("lastMoodLabel");

    if (!mood) {
      output.textContent = "Please select a mood first!";
      return;
    }

    output.textContent = plans[mood] || "No plan found, but you can still start a session!";
    lastMoodLabel.textContent = mood;
  });

  // ===== AI MOTIVATION =====
  const quotes = [
    "💡 Focus is your superpower — even 10 minutes matters.",
    "🔥 You’re closer than you think. Keep going.",
    "🌈 One deep breath can reset your whole mindset.",
    "🚀 Small sessions today = big wins tomorrow.",
    "🌿 Calm mind, sharp focus, strong results."
  ];

  document.getElementById("motivateBtn").addEventListener("click", () => {
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById("motivationResult").textContent = random;
  });

  // ===== THEME TOGGLE =====
  const body = document.body;

  document.getElementById("lightThemeBtn").addEventListener("click", () => {
    body.classList.remove("dark");
    body.classList.add("light");
  });

  document.getElementById("darkThemeBtn").addEventListener("click", () => {
    body.classList.remove("light");
    body.classList.add("dark");
  });
});
