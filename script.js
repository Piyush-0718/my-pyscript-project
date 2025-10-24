// Faculty Data
const facultyData = [
    {
        name: "Dr. Tamal Pal",
        image: "tamal_pal_sir.jpg",
        email: "tamal@cs.iiests.ac.in",
        qualification: "Ph.D (Engineering), Computer Science and Technology, IIEST",
        subjects: ["Discrete Structures", "Algorithms", "Theory of Computation"],
        research: ["Computer Vision: Multimedia (Image, Video, etc.) processing ","Machine Learning", "NLP", "Algorithms"]
    },
    {
        name: "Dr. Abhik Mukherjee",
        image: "abhik_sir.jpg",
        email: "abhik@cs.iiests.ac.in",
        qualification: "Ph.D. Computer Science Department, BESU Shibpur in 2003.",
        subjects: ["AI", "Machine Learning", "Neural Networks"],
        research: ["Computer Vision", "Deep Learning", "RL"]
    },
    {
        name: "Dr. Malay Kule",
        image: "malay_sir.jpg",
        email: "malay@cs.iiests.ac.in",
        qualification: "Ph.D. in Computer Science and Engineering",
        subjects: ["Database Management Systems", "Big Data Analytics"],
        research: ["Data Warehousing", "Cloud Computing", "NoSQL Databases"]
        },
    {
        name: "Dr.Asit Kumar Das",
        image: "akd sir.png",
        email: "akdas@cs.iiests.ac.in",
        qualification: "Ph.D.(Engineering) from Department of Computer Science and Technology, Bengal Engineering and Science University , 2011",
        subjects: ["Computer Networks", "Cybersecurity", "Cryptography"],
        research: ["Network Security", "IoT Security", "Blockchain"]
    },
    {
        name: "Dr.Samit Biswas",
        image: "samit sir.jpg",
        email: "samit@cs.iiests.ac.in",
        qualification: "PhD degree in Computer Science and Technology from IIEST Shibpur",
        subjects: ["Database Management", "Big Data Analytics", "NoSQL"],
        research: ["Big Data", "Cloud Databases", "Data Mining"]
    }
];

// Tab Navigation
function showTab(tabIndex) {
    const tabs = document.querySelectorAll('.tab-content');
    const buttons = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => tab.classList.remove('active'));
    buttons.forEach(btn => btn.classList.remove('active'));
    tabs[tabIndex].classList.add('active');
    buttons[tabIndex].classList.add('active');
}

// Faculty Search
function searchFaculty() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase().trim();
    const resultsContainer = document.getElementById('faculty-results');
    resultsContainer.innerHTML = '';
    
    if (!searchTerm) {
        resultsContainer.innerHTML = '<div class="no-results">Please enter a name to search.</div>';
        return;
    }
    
    const matches = facultyData.filter(faculty => 
        faculty.name.toLowerCase().includes(searchTerm)
    );
    
    if (matches.length === 0) {
        resultsContainer.innerHTML = '<div class="no-results">No faculty members found. Try a different name.</div>';
        return;
    }
    
    matches.forEach(faculty => {
        const card = document.createElement('div');
        card.className = 'faculty-card';
        card.innerHTML = `
            <img src="${faculty.image}" alt="${faculty.name}" class="faculty-img">
            <div class="faculty-info">
                <h3>${faculty.name}</h3>
                <p><b>Email:</b> ${faculty.email}</p>
                <p><b>Qualification:</b> ${faculty.qualification}</p>
                <p><b>Subjects:</b> ${faculty.subjects.join(", ")}</p>
                <p><b>Research Areas:</b> ${faculty.research.join(", ")}</p>
            </div>`;
        resultsContainer.appendChild(card);
    });
}

// Document Write (External) - Fixed implementation
function generateContent() {
    // Open a new window for the generated content
    const newWindow = window.open('', '_blank');
    
    // Write content to the new window
    newWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Generated Page</title>
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
            <style>
                body { 
                    font-family: Arial, sans-serif; 
                    padding: 40px; 
                    max-width: 800px;
                    margin: 0 auto;
                    line-height: 1.6;
                    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
                }
                h1 { 
                    color: #2c3e50; 
                    text-align: center;
                    border-bottom: 2px solid #3498db;
                    padding-bottom: 10px;
                }
                .content {
                    background: #f9f9f9;
                    padding: 20px;
                    border-radius: 8px;
                    margin: 20px 0;
                    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.08);
                }
                button { 
                    padding: 10px 20px; 
                    background: #3498db; 
                    color: white; 
                    border: none; 
                    border-radius: 4px; 
                    cursor: pointer;
                    margin-right: 10px;
                    font-weight: 600;
                    transition: background 0.3s;
                }
                button:hover {
                    background: #2980b9;
                }
                .print-btn {
                    background: #2c3e50;
                }
                .print-btn:hover {
                    background: #1a252f;
                }
                .button-container {
                    text-align: center;
                    margin-top: 20px;
                }
                @media print {
                    button {
                        display: none;
                    }
                }
            </style>
        </head>
        <body>
            <h1>This page is generated using document.write()</h1>
            <p><strong>Generated on:</strong> ${new Date().toLocaleString()}</p>
            
            <div class="content">
                <h2>About IIEST Shibpur</h2>
                <p>Indian Institute of Engineering Science and Technology, Shibpur (IIEST Shibpur) is a publicly funded autonomous institute of higher education and research in science, engineering and technology located in Shibpur, Howrah, West Bengal, India.</p>
                
                <h2>Computer Science & Technology Department</h2>
                <p>The Department of Computer Science & Technology at IIEST Shibpur offers undergraduate, postgraduate and doctoral programs in computer science and engineering. The department has state-of-the-art laboratories and dedicated faculty members.</p>
                
                <h2>Faculty Information System</h2>
                <p>This page was generated as part of Assignment 3 to demonstrate the use of document.write() method in JavaScript. The assignment required creating a faculty profile system with search functionality.</p>
            </div>
            
            <div class="button-container">
                <button class="print-btn" onclick="window.print()"><i class="fas fa-print"></i> Print Page</button>
                <button onclick="window.close()">Close Window</button>
            </div>
        </body>
        </html>
    `);
    
    // Close the document for writing
    newWindow.document.close();
}