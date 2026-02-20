async function generateRoadmap(){
  const degree = document.getElementById("degree").value;
  const goal = document.getElementById("goal").value;
  const skills = document.getElementById("skills").value;
  const box = document.getElementById("responseBox");

  box.innerHTML = `
  <div class="ai-card">
  <h2>🤖 Generating your AI career report...</h2>
  <p>Please wait 5–10 seconds</p>
  </div>
  `;

  const message = `
  My degree: ${degree}
  My goal: ${goal}
  My skills: ${skills}
  Give me personalized career roadmap in India.
  `;

  try{
    const response = await fetch("http://127.0.0.1:3000/ask",
{
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({ message })
    });

    const data = await response.json();

    const formatted = marked.parse(data.reply);

box.innerHTML = `
  <div class="ai-card">
    ${formatted}
    <br><br>
    <button onclick="downloadReport()">📥 Download Career Report</button>
  </div>
`;

window.latestReport = data.reply;

  }catch(err){
    box.innerHTML = "Server error. Is backend running?";
  }
}
function showForm(){
  document.getElementById("formMode").style.display="block";
  document.getElementById("chatMode").style.display="none";
}

function showChat(){
  document.getElementById("formMode").style.display="none";
  document.getElementById("chatMode").style.display="block";
}

async function chatAI(){
  const msg = document.getElementById("chatInput").value;
  const box = document.getElementById("responseBox");

  box.innerHTML = "<div class='ai-card'>🤖 Thinking...</div>";

  try{
    const response = await fetch("http://127.0.0.1:3000/ask",{
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({ message: msg })
    });

    const data = await response.json();

    const formatted = marked.parse(data.reply);

    box.innerHTML = `
      <div class="ai-card">
        ${formatted}
        <br><br>
        <button onclick="downloadReport()">📥 Download Career Report</button>
      </div>
    `;

    window.latestReport = data.reply;

  }catch(err){
    box.innerHTML = "Server error";
  }
}
function toggleMode(){
  const toggle = document.getElementById("modeToggle");
  const chat = document.getElementById("chatMode");
  const form = document.getElementById("formMode");
  const label = document.getElementById("modeLabel");

  if(toggle.checked){
    chat.style.display = "block";
    form.style.display = "none";
    label.innerText = "Chat Mode";
  }else{
    chat.style.display = "none";
    form.style.display = "block";
    label.innerText = "Roadmap Mode";
  }
}
function downloadReport(){
  const text = window.latestReport || "No report available";

  const blob = new Blob([text], { type: "text/plain" });
  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = "PathPilot_Career_Report.txt";

  link.click();
}
