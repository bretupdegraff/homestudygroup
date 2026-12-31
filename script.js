// Tab functionality for schedule
function showWeek(weekNumber) {
    // Hide all week content
    const weekContents = document.querySelectorAll('.week-content');
    weekContents.forEach(content => {
        content.classList.remove('active');
    });

    // Remove active class from all buttons
    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(button => {
        button.classList.remove('active');
    });

    // Show selected week
    const selectedWeek = document.getElementById(`week${weekNumber}`);
    if (selectedWeek) {
        selectedWeek.classList.add('active');
    }

    // Add active class to clicked button
    event.target.classList.add('active');
}

// Filter functionality for notes
function filterNotes(filterType) {
    const notes = document.querySelectorAll('.note-card');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // Update active button
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter notes
    notes.forEach(note => {
        note.classList.remove('hidden');
        
        if (filterType === 'upcoming' && !note.classList.contains('upcoming')) {
            note.classList.add('hidden');
        } else if (filterType === 'completed' && !note.classList.contains('completed')) {
            note.classList.add('hidden');
        }
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation to cards on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe schedule items and note cards
document.querySelectorAll('.schedule-item, .note-card').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(item);
});

console.log('Luke Bible Study Group website loaded successfully!');
