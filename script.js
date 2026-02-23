const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  toggleBtn.textContent = document.body.classList.contains("light") ? "🌙" : "☀️";
});


const scrollLinks = document.querySelectorAll(".scroll-link");

scrollLinks.forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    window.scrollTo({
      top: target.offsetTop - 100, 
      behavior: "smooth"
    });
  });
});


document.addEventListener("DOMContentLoaded", () => {
 
  function loadSection(sectionId, fileName) {
    fetch(fileName)
      .then(response => response.text())
      .then(data => {
        document.getElementById(sectionId).innerHTML = data;
       
        setTimeout(() => {
          const fadeInSections = document.querySelectorAll('.fade-in');
          fadeInSections.forEach(section => {
            section.classList.add('show'); 
          });
        }, 100);
      })
      .catch(err => {
        console.error("Error loading section: " + err);
      });
  }

  
  loadSection("home", "home.html");
  loadSection("about", "about.html");
  loadSection("projects", "projects.html");
  loadSection("contact", "contact.html");
});


const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0.3, 
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("show"); 
    observer.unobserve(entry.target); 
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});