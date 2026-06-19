const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Hardcoded Mock Data (No MongoDB needed!)
const staticProjects = [
  {
    _id: "1",
    title: "Static E-Commerce App",
    description: "A fast online store built without a database connection.",
    technologies: ["React", "Node.js", "Express"],
    liveLink: "https://example.com",
    githubLink: "https://github.com",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500"
  },
  {
    _id: "2",
    title: "Weather Dashboard",
    description: "Real-time weather tracking using third-party APIs.",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveLink: "https://example.com",
    githubLink: "https://github.com",
    image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=500"
  }
];

// The API endpoint still works exactly the same for your frontend HTML
app.get('/api/projects', (req, res) => {
  res.json(staticProjects);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT} (Database Bypassed)`);
});