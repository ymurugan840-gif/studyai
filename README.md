# studyai
study
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>SmartStudy AI - About</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <nav class="topnav">
    <div class="brand">SmartStudy AI</div>
    <ul class="navlinks">
      <li><a href="index.html">Home</a></li>
      <li><a class="active" href="about.html">About</a></li>
      <li><a href="courses.html">Courses</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
  </nav>

  <main>
    <section class="content">
      <h1>About SmartStudy AI</h1>
      <p>SmartStudy AI helps students learn faster by summarising lessons, answering doubts, and organizing study plans with simple tools.</p>
      <h3>Mission</h3>
      <p>To make high-quality study help available to every student.</p>
    </section>
  </main>

  <footer>
    <p>© 2025 SmartStudy AI</p>
  </footer>

  <script src="script.js"></script>
</body>
</html>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>SmartStudy AI - Contact</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <nav class="topnav">
    <div class="brand">SmartStudy AI</div>
    <ul class="navlinks">
      <li><a href="index.html">Home</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="courses.html">Courses</a></li>
      <li><a class="active" href="contact.html">Contact</a></li>
    </ul>
  </nav>

  <main>
    <section class="content">
      <h1>Contact Us</h1>
      <p>For help, email: support@smartstudy.ai</p>

      <form id="contactForm" onsubmit="return handleContact(event)">
        <label>
          Your name
          <input type="text" id="name" required />
        </label>
        <label>
          Your email
          <input type="email" id="email" required />
        </label>
        <label>
          Message
          <textarea id="message" rows="4" required></textarea>
        </label>
        <button type="submit">Send Message</button>
      </form>
      <p id="contactStatus" class="muted"></p>
    </section>
  </main>

  <footer>
    <p>© 2025 SmartStudy AI</p>
  </footer>

  <script src="script.js"></script>
</body>
</html>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Courses | SmartStudy AI</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<header>
    <h1>Our Courses</h1>
</header>

<section class="container">
    <div class="card">
        <h2>Math AI Course</h2>
        <p>Learn math with AI-powered explanation tools.</p>
    </div>

    <div class="card">
        <h2>Science AI Course</h2>
        <p>Explore physics, chemistry & biology with interactive tools.</p>
    </div>

    <div class="card">
        <h2>Programming Course</h2>
        <p>Start coding with beginner-friendly AI help.</p>
    </div>
</section>

</body>
</html>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>SmartStudy AI - Home</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <nav class="topnav">
    <div class="brand">SmartStudy AI</div>
    <ul class="navlinks">
      <li><a class="active" href="index.html">Home</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="courses.html">Courses</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
  </nav>

  <main>
    <section class="hero">
      <h1>Welcome to SmartStudy AI</h1>
      <p>Your personal AI-powered study assistant. Explore courses, read about us, or contact support.</p>
      <button id="startBtn">Get Started</button>
    </section>

    <section class="features">
      <div class="card">
        <h3>Notes Generator</h3>
        <p>Auto-generate concise study notes from long transcripts or lessons.</p>
      </div>
      <div class="card">
        <h3>Doubt Solver</h3>
        <p>Ask questions and get step-by-step explanations.</p>
      </div>
      <div class="card">
        <h3>Study Planner</h3>
        <p>Create a simple weekly study plan tailored to your goals.</p>
      </div>
    </section>
  </main>

  <footer>
    <p>© 2025 SmartStudy AI</p>
  </footer>

  <script src="script.js"></script>
</body>
</html>
// script.js - shared behavior for pages

// Simple "Get Started" button on Home
const startBtn = document.getElementById('startBtn');
if (startBtn) {
  startBtn.addEventListener('click', () => {
    window.location.href = 'courses.html';
  });
}

// Contact form handling
function handleContact(e) {
  e.preventDefault();
  const name = document.getElementById('name')?.value || '';
  const email = document.getElementById('email')?.value || '';
  const message = document.getElementById('message')?.value || '';
  const status = document.getElementById('contactStatus');
  if (!name || !email || !message) {
    if (status) status.textContent = 'Please fill all fields.';
    return false;
  }
  // We are not sending email — just show a success message for now
  if (status) status.textContent = 'Message sent — thank you! (Demo only)';
  // reset form
  const form = document.getElementById('contactForm');
  if (form) form.reset();
  return false;
}
window.handleContact = handleContact; // expose to the contact form inline handler
/* style.css - shared for all pages */
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: "Segoe UI", Roboto, Arial, sans-serif;
  background: #f4f7fb;
  color: #222;
  line-height: 1.5;
}

/* NAV */
.topnav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(90deg,#0d6efd,#0069d9);
  color: white;
  padding: 14px 18px;
}
.brand { font-weight: 700; font-size: 20px; }
.navlinks { list-style: none; display: flex; gap: 14px; margin: 0; padding: 0; }
.navlinks li a { color: white; text-decoration: none; padding: 6px 8px; border-radius: 4px; }
.navlinks li a.active, .navlinks li a:hover { background: rgba(255,255,255,0.12); }

/* LAYOUT */
main { max-width: 1000px; margin: 28px auto; padding: 0 18px; }
.hero {
  background: #fff;
  border-radius: 10px;
  padding: 40px;
  text-align: center;
  box-shadow: 0 6px 20px rgba(16,24,40,0.06);
}
.features { display:flex; gap:18px; margin-top: 18px; justify-content:center; flex-wrap:wrap; }
.card {
  background: #fff;
  padding: 18px;
  width: 300px;
  border-radius: 8px;
  box-shadow: 0 6px 20px rgba(16,24,40,0.04);
}

/* CONTENT PAGES */
.content { background: #fff; padding: 28px; border-radius: 10px; box-shadow: 0 6px 20px rgba(16,24,40,0.04); }

/* COURSES */
.course-list { display:flex; flex-wrap:wrap; gap:16px; margin-top:16px; }
.course { background:#fff; padding:16px; border-radius:8px; width:300px; box-shadow:0 6px 20px rgba(16,24,40,0.04); }

/* CONTACT FORM */
form { margin-top: 12px; display:flex; flex-direction:column; gap:10px; max-width:600px; }
form label { display:flex; flex-direction:column; font-weight:600; }
input, textarea { padding:10px; border:1px solid #ddd; border-radius:6px; font-size:15px; }
button { padding:10px 16px; border:none; border-radius:6px; background:#0d6efd; color:white; cursor:pointer; font-weight:600; }
button:hover { background:#0b5ed7; }

/* FOOTER */
footer { text-align:center; margin:28px 0; color:#666; }

/* SMALL SCREEN */
@media (max-width:720px) {
  .features, .course-list { flex-direction:column; align-items:center; }
  .navlinks { gap:8px; }
}
