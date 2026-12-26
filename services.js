/* ========================================
   Services Page JavaScript
   ======================================== */

// Service data - all details reused from each sector detail page
const serviceData = {
    healthcare: {
        title: "Health Care Consultancy",
        badge: "Health Care",
        intro: "Professional health care consultancy services for hospitals, clinics, and medical centers in G9 Markaz Islamabad.",
        sectionTitle: "Our Health Care Services",
        sectionSubtitle: "Hospital management, patient care, medical staffing, clinic licensing, and telemedicine solutions.",
        services: [
            { title: "Hospital Management", desc: "End-to-end hospital administration and operations management." },
            { title: "Patient Care Services", desc: "Quality patient care coordination and support for medical facilities." },
            { title: "Medical Staffing", desc: "Qualified doctors, nurses, and medical staff placement for hospitals and clinics." },
            { title: "Clinic Setup & Licensing", desc: "Complete clinic setup, registration, and licensing support." },
            { title: "Telemedicine Services", desc: "Remote consultation and virtual care solutions for patients." }
        ],
        fact: "Hospitals with structured management systems report better patient outcomes and fewer operational errors.",
        pricing: [
            { name: "Hospital Management", price: "From Rs. 1,50,000", desc: "Hospital administration setup" },
            { name: "Clinic Setup & Licensing", price: "From Rs. 80,000", desc: "Registration & licensing" },
            { name: "Telemedicine Services", price: "From Rs. 50,000", desc: "Virtual care platform" }
        ],
        ctaTitle: "Ready to upgrade your health care facility?",
        ctaDesc: "Get hospital management, patient care, staffing, clinic licensing, and telemedicine solutions for your facility in G9 Markaz Islamabad.",
        ctaButton: "Book Health Care Consultation"
    },
    it: {
        title: "IT Consultancy",
        badge: "IT",
        intro: "Professional IT consultancy services including cyber security, ERP, software, networking, and project delivery in G9 Markaz Islamabad.",
        sectionTitle: "Our IT Services",
        sectionSubtitle: "Cyber security, IT project delivery, software development, ERP system implementation, networking, and IT maintenance.",
        services: [
            { title: "Cyber Security", desc: "Network protection, threat monitoring, and data security solutions." },
            { title: "IT Project", desc: "End-to-end IT project planning, deployment, and delivery." },
            { title: "Software Development", desc: "Custom software development and application solutions." },
            { title: "ERP System", desc: "Enterprise resource planning system setup and integration." },
            { title: "Networking", desc: "Office network design, installation, and configuration." },
            { title: "IT Maintenance", desc: "Ongoing IT support, maintenance, and AMC contracts." }
        ],
        fact: "Strong cyber security and ERP integration can prevent costly downtime and protect business data.",
        pricing: [
            { name: "Cyber Security", price: "From Rs. 60,000", desc: "Protection & monitoring" },
            { name: "ERP System", price: "From Rs. 1,50,000", desc: "Setup & integration" },
            { name: "Software Development", price: "From Rs. 80,000", desc: "Custom application dev" }
        ],
        ctaTitle: "Ready to upgrade your IT?",
        ctaDesc: "Get cyber security, ERP, software, networking, IT project delivery, and maintenance for your business.",
        ctaButton: "Book IT Consultation"
    },
    education: {
        title: "Education Consultancy",
        badge: "Education",
        intro: "Professional education consultancy for schools, colleges, and academic institutions in G9 Markaz Islamabad.",
        sectionTitle: "Our Education Services",
        sectionSubtitle: "School and college setup, curriculum development, teacher training, student counseling, and e-learning solutions.",
        services: [
            { title: "School / College Setup", desc: "Complete setup and registration support for schools and colleges." },
            { title: "Curriculum Development", desc: "Custom curriculum design aligned with academic standards." },
            { title: "Teacher Training", desc: "Professional development programs for teaching staff." },
            { title: "Student Counseling", desc: "Career guidance and counseling support for students." },
            { title: "E-Learning Solutions", desc: "Online learning platforms and digital classroom setup." }
        ],
        fact: "E-learning solutions expand access to quality education while reducing institutional costs.",
        pricing: [
            { name: "School / College Setup", price: "Rs. 1,00,000 - 2,50,000", desc: "Institution setup & registration" },
            { name: "E-Learning Solutions", price: "From Rs. 75,000", desc: "Online learning platform" },
            { name: "Curriculum Development", price: "From Rs. 40,000", desc: "Custom curriculum design" }
        ],
        ctaTitle: "Ready to modernize your institution?",
        ctaDesc: "Get school and college setup, curriculum development, teacher training, counseling, and e-learning solutions for your institution.",
        ctaButton: "Book Education Consultation"
    },
    hr: {
        title: "HR Consultancy",
        badge: "HR",
        intro: "Professional HR solutions for businesses and organizations in G9 Markaz Islamabad.",
        sectionTitle: "Our HR Services",
        sectionSubtitle: "Recruitment and staffing, HR policies, payroll management, employee training, and performance management.",
        services: [
            { title: "Recruitment & Staffing", desc: "End-to-end recruitment and staffing solutions for your organization." },
            { title: "HR Policy Development", desc: "Custom HR policies, employee handbooks, and compliance frameworks." },
            { title: "Payroll Management", desc: "Salary processing, tax deductions, and payslip management." },
            { title: "Employee Training", desc: "Workforce training and skill development programs." },
            { title: "Performance Management", desc: "Performance appraisal systems and employee evaluation." }
        ],
        fact: "Companies with structured performance management see higher employee engagement and productivity.",
        pricing: [
            { name: "Recruitment & Staffing", price: "From Rs. 50,000", desc: "Hiring & staffing solutions" },
            { name: "Payroll Management", price: "From Rs. 30,000", desc: "Salary processing & payslips" },
            { name: "HR Policy Development", price: "From Rs. 45,000", desc: "Policies & employee handbooks" }
        ],
        ctaTitle: "Ready to streamline your HR?",
        ctaDesc: "Get recruitment, HR policies, payroll, training, and performance management solutions for your business.",
        ctaButton: "Book HR Consultation"
    },
    finance: {
        title: "Finance Consultancy",
        badge: "Finance",
        intro: "Professional financial consultancy for businesses in G9 Markaz Islamabad.",
        sectionTitle: "Our Finance Services",
        sectionSubtitle: "Financial planning, tax consultancy, accounting and bookkeeping, audit services, and investment advisory.",
        services: [
            { title: "Financial Planning", desc: "Personal and business financial planning for long-term growth." },
            { title: "Tax Consultancy", desc: "Expert tax planning, compliance, and advisory services." },
            { title: "Accounting & Bookkeeping", desc: "Bookkeeping, financial records, and reporting support." },
            { title: "Audit Services", desc: "Financial audits, compliance checks, and audit reporting." },
            { title: "Investment Advisory", desc: "Investment planning and portfolio advisory for businesses." }
        ],
        fact: "Professional audit and accounting support helps businesses avoid penalties and improves financial credibility.",
        pricing: [
            { name: "Accounting & Bookkeeping", price: "From Rs. 30,000", desc: "Books & financial reporting" },
            { name: "Tax Consultancy", price: "From Rs. 25,000", desc: "Tax planning & filing" },
            { name: "Financial Planning", price: "From Rs. 60,000", desc: "Wealth & growth planning" }
        ],
        ctaTitle: "Ready to organize your finances?",
        ctaDesc: "Get financial planning, tax consultancy, accounting, audit, and investment advisory for your business.",
        ctaButton: "Book Finance Consultation"
    },
    civil: {
        title: "Civil Consultancy",
        badge: "Civil",
        intro: "Professional civil and construction consultancy for builders and developers in G9 Markaz Islamabad.",
        sectionTitle: "Our Civil Services",
        sectionSubtitle: "Construction consultancy, building design and planning, site supervision, quantity surveying, and project estimation.",
        services: [
            { title: "Construction Consultancy", desc: "Expert consultancy for construction projects of all scales." },
            { title: "Building Design & Planning", desc: "Architectural design, planning, and approval support." },
            { title: "Site Supervision", desc: "On-site supervision for quality, safety, and project timelines." },
            { title: "Quantity Surveying", desc: "Cost estimation, material take-offs, and budget control." },
            { title: "Project Estimation", desc: "Accurate project cost estimation and bidding support." }
        ],
        fact: "Accurate quantity surveying and project estimation keep construction projects within budget.",
        pricing: [
            { name: "Construction Consultancy", price: "From Rs. 70,000", desc: "Project consultancy" },
            { name: "Building Design & Planning", price: "From Rs. 1,00,000", desc: "Design & approvals" },
            { name: "Site Supervision", price: "From Rs. 50,000", desc: "On-site supervision" }
        ],
        ctaTitle: "Ready to manage your construction project?",
        ctaDesc: "Get construction consultancy, building design, site supervision, quantity surveying, and project estimation for your project.",
        ctaButton: "Book Civil Consultation"
    },
    socialmedia: {
        title: "Social Media Consultancy",
        badge: "Social Media",
        intro: "Social media management, content creation, advertising, and influencer marketing for brands in G9 Markaz Islamabad.",
        sectionTitle: "Our Social Media Services",
        sectionSubtitle: "Social media management, content creation, ads, and influencer marketing.",
        services: [
            { title: "Social Media Management", desc: "Account setup, daily posting, and community engagement." },
            { title: "Content Creation", desc: "Graphics, reels, videos, and copywriting for your brand." },
            { title: "Social Media Advertising", desc: "Facebook, Instagram, and TikTok ad campaign management." },
            { title: "Influencer Marketing", desc: "Collaborations with local influencers to grow your reach." }
        ],
        fact: "Brands that post consistently on social media see up to 3x more customer engagement and loyalty.",
        pricing: [
            { name: "Monthly Management", price: "From Rs. 40,000 / month", desc: "Posting & engagement" },
            { name: "Ad Campaigns", price: "From Rs. 50,000", desc: "FB, IG & TikTok ads" }
        ],
        ctaTitle: "Ready to grow on social media?",
        ctaDesc: "Get social media management, content creation, and ad campaigns for your brand.",
        ctaButton: "Book Social Media Consultation"
    },
    project: {
        title: "Project Management Consultancy",
        badge: "Project Management",
        intro: "Professional project management consultancy for businesses in G9 Markaz Islamabad.",
        sectionTitle: "Our Project Management Services",
        sectionSubtitle: "Project planning, risk management, budget and cost control, team coordination, and project monitoring & delivery.",
        services: [
            { title: "Project Planning", desc: "Detailed project planning, scheduling, and roadmap development." },
            { title: "Risk Management", desc: "Risk identification, assessment, and mitigation planning." },
            { title: "Budget & Cost Control", desc: "Budget monitoring, cost tracking, and financial control." },
            { title: "Team Coordination", desc: "Team coordination, communication, and resource allocation." },
            { title: "Project Monitoring & Delivery", desc: "Progress monitoring and on-time project delivery." }
        ],
        fact: "Structured project management and strong budget control greatly improve on-time delivery and success rates.",
        pricing: [
            { name: "Project Planning", price: "From Rs. 50,000", desc: "Planning & scheduling" },
            { name: "Budget & Cost Control", price: "From Rs. 40,000", desc: "Budget tracking & control" },
            { name: "Project Monitoring", price: "From Rs. 60,000", desc: "Delivery & reporting" }
        ],
        ctaTitle: "Ready to deliver your project?",
        ctaDesc: "Get project planning, risk management, budget control, team coordination, and on-time delivery for your next project.",
        ctaButton: "Book Project Consultation"
    }
};

// Build modal HTML from service data
function buildModalContent(serviceKey) {
    const data = serviceData[serviceKey];
    if (!data) return "";

    const servicesHtml = data.services.map(s => `
        <div class="modal-service-item">
            <h4>${s.title}</h4>
            <p>${s.desc}</p>
        </div>
    `).join("");

    const pricingHtml = data.pricing.map(p => `
        <div class="modal-price-card">
            <h4>${p.name}</h4>
            <div class="modal-price">${p.price}</div>
            <p class="modal-price-desc">${p.desc}</p>
        </div>
    `).join("");

    return `
        <section class="modal-section">
            <span class="modal-badge">${data.badge}</span>
            <h2 class="modal-title">${data.title}</h2>
            <p class="modal-intro">${data.intro}</p>
        </section>

        <section class="modal-section">
            <h3>${data.sectionTitle}</h3>
            <p style="color:#666666;font-size:13px;line-height:1.6;margin-bottom:20px;">${data.sectionSubtitle}</p>
            <div class="modal-services-list">
                ${servicesHtml}
            </div>
        </section>

        <section class="modal-section">
            <h3>Little Known Fact</h3>
            <div class="modal-fact">
                <p><i class="fas fa-lightbulb" style="color:#f59e0b;"></i> ${data.fact}</p>
            </div>
        </section>

        <section class="modal-section">
            <h3>Pricing</h3>
            <div class="modal-pricing">
                ${pricingHtml}
            </div>
        </section>

        <section class="modal-cta">
            <h2>${data.ctaTitle}</h2>
            <p>${data.ctaDesc}</p>
            <a href="#" class="btn btn-primary btn-large">${data.ctaButton}</a>
        </section>
    `;
}

// Open modal with selected service data
function openModal(serviceKey) {
    const modal = document.getElementById("serviceModal");
    const content = document.getElementById("modalContent");

    content.innerHTML = buildModalContent(serviceKey);
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

// Close modal
function closeModal() {
    const modal = document.getElementById("serviceModal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(() => {
        if (!modal.classList.contains("open")) {
            document.getElementById("modalContent").innerHTML = "";
        }
    }, 300);
}

// Event listeners
document.querySelectorAll('.btn-readmore').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const serviceKey = this.getAttribute('data-service');
        openModal(serviceKey);
    });
});

document.getElementById('modalClose')?.addEventListener('click', closeModal);
document.getElementById('modalOverlay')?.addEventListener('click', closeModal);

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', function() {
        const serviceTitle = this.querySelector('.service-title').textContent;
        console.log('Service selected:', serviceTitle);
        // Add visual feedback
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

// Process step hover effects
document.querySelectorAll('.process-step').forEach(step => {
    step.addEventListener('mouseenter', function() {
        this.querySelector('.process-step-number').style.backgroundColor = '#157a6f';
    });
    
    step.addEventListener('mouseleave', function() {
        this.querySelector('.process-step-number').style.backgroundColor = '#1a9e8f';
    });
});