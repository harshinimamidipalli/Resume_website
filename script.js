function showSection(section) {
  let content = document.getElementById("content");

  if (section === "career") {
    content.innerHTML = `
      <h2>Career Objective</h2>
      <p>Seeking a Software Developer role in a product-based company within the web and mobile app development domain. 
      Skilled in React Native, Node.js, and problem-solving using data structures and algorithms. 
      Passionate about building scalable, user-friendly applications while growing professionally.</p>
    `;
  }

  else if (section === "education") {
    content.innerHTML = `
      <h2>Education</h2>
      <table border="1" cellspacing="0" cellpadding="6">
        <tr><th>Qualification</th><th>Institution</th><th>Year</th><th>Score</th></tr>
        <tr><td>B.E - CSE</td><td>CMR Institute of Technology, Bengaluru</td><td>2027</td><td>CGPA 9.26</td></tr>
        <tr><td>PUC - Science</td><td>Narayana PU College, Bengaluru</td><td>2023</td><td>94%</td></tr>
        <tr><td>10th Grade</td><td>Narayana E-Techno School, Bengaluru</td><td>2021</td><td>92%</td></tr>
      </table>
    `;
  }

  else if (section === "skills") {
    content.innerHTML = `
      <h2>Technical Skills</h2>
      <ul>
        <li>Programming Languages: Java, Python, C</li>
        <li>Software & Tools: PostgreSQL, AWS, GenAI, Git</li>
        <li>Operating Systems: Windows, MacOS</li>
        <li>Web Technologies: HTML, CSS, React Native, Node.js</li>
        <li>Concepts: Data Structures & Algorithms</li>
      </ul>
    `;
  }

  else if (section === "projects") {
    content.innerHTML = `
      <h2>Projects</h2>
      <ul>
        <li><strong>Approval Process Manager:</strong> Mobile app for real-time request approvals. Built with React Native & Node.js.</li>
        <li><strong>Restaurant Management System:</strong> Console app in Python for menu and billing management.</li>
        <li><strong>Unit Conversion Application:</strong> C-based program for length & weight conversions.</li>
        <li><strong>Gantt Chart Generator:</strong> Java + PostgreSQL app for scheduling algorithms (FCFS, SJF, Priority).</li>
      </ul>
    `;
  }

  else if (section === "activities") {
    content.innerHTML = `
      <h2>Co-Curricular and Extra-Curricular</h2>
      <ul>
        <li>Completed Udemy courses on Python, C, and AWS.</li>
        <li>Participated in Smart India Hackathon 2024.</li>
        <li>Participated in Myntra’s HackerRamp: WeForShe 2025.</li>
        <li>Class Representative during 2nd year at CMRIT.</li>
      </ul>
    `;
  }

  else if (section === "achievements") {
    content.innerHTML = `
      <h2>Achievements</h2>
      <ul>
        <li>2nd Rank for Academic Excellence at College.</li>
        <li>Captain, Girls’ Cricket Team at Vydehi School of Excellence.</li>
        <li>Qualified for National Round in Spell Bee Competition.</li>
      </ul>
    `;
  }

  else if (section === "personal") {
    content.innerHTML = `
      <h2>Personal Details</h2>
      <p><strong>Date of Birth:</strong> 28th December 2004</p>
      <p><strong>Gender:</strong> Female</p>
      <p><strong>Nationality:</strong> Indian</p>
      <p><strong>Languages Known:</strong> English, Telugu, Hindi</p>
      <p><strong>Hobbies:</strong> Watching shows, Playing Badminton, Reading books</p>
      <p><strong>Address:</strong> #406, GSA Greenwoods Apartments, beside Maramma temple, Chinnapanahalli, Bengaluru - 560048</p>
    `;
  }
}
