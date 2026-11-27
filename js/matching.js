// Simulated JSON Database
const db = {
    refugees: [
        { id: 1, name: "Amir Haddad", title: "Software Engineer", skills: "JavaScript, React, Node.js" },
        { id: 2, name: "Elena Petrova", title: "Accountant", skills: "Bookkeeping, Excel, Auditing" }
    ],
    projects: [
        { id: 101, title: "Frontend Dev Sprint", company: "BrightWeb", requiredSkill: "React", status: "Open" },
        { id: 102, title: "Accounting Audit", company: "Global Finance", requiredSkill: "Auditing", status: "Open" }
    ]
};

function render() {
    // Render Talent
    const tList = document.getElementById('talent-list');
    tList.innerHTML = db.refugees.map(r => `
        <div class="card" style="border-left: 4px solid #0ea5e9;">
            <h3>${r.name}</h3>
            <p style="color: #64748b; font-size: 0.9rem;">${r.title}</p>
            <p style="margin-top: 0.5rem;"><strong>Skills:</strong> ${r.skills}</p>
        </div>
    `).join('');

    // Render Projects
    const pList = document.getElementById('project-list');
    pList.innerHTML = db.projects.map(p => {
        if(p.status === "Open") {
            return `
            <div class="card">
                <h3>${p.title}</h3>
                <p style="color: #64748b; font-size: 0.9rem;">${p.company}</p>
                <p style="margin: 0.5rem 0;"><strong>Needs:</strong> <span class="tag">${p.requiredSkill}</span></p>
                <button class="btn" onclick="match(${p.id})">Match Me</button>
            </div>`;
        } else {
            return `
            <div class="card" style="border: 2px solid #10b981;">
                <h3>${p.title}</h3>
                <p class="tag" style="background:#dcfce7; color:#166534;">Matched!</p>
                <button class="btn btn-success" style="margin-top: 1rem; width: 100%;" onclick="generateRef('${p.matchedTo}', '${p.title}')">Generate Local Reference</button>
            </div>`;
        }
    }).join('');
}

function match(projectId) {
    const project = db.projects.find(p => p.id === projectId);
    // Simple AI: Just pick the first refugee for the demo
    const refugee = db.refugees[0]; 
    
    project.status = "Matched";
    project.matchedTo = refugee.name;
    
    render();
    alert(`Success! ${refugee.name} is now matched to ${project.title}.`);
}

function generateRef(name, title) {
    document.getElementById('ref-text').innerHTML = `"To whom it may concern,<br><br><strong>${name}</strong> successfully completed our short-term project: <em>${title}</em>. They demonstrated excellent skills and are highly recommended for future roles."`;
    document.getElementById('modal').style.display = 'flex';
}

// Initialize page
document.addEventListener("DOMContentLoaded", render);