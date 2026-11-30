/* Edit this file to update everything except projects (see data/projects.js).
   Text in [square brackets] is a placeholder and is shown in italics until replaced. */
window.SITE = {
  name: "Gauri Revankar",
  headline: "Data Scientist • Data Analyst ",
  location: `Dubai, United Arab Emirates (UAE Golden Visa Holder)
   Open to opportunities in the UK (HPI Visa)`, // change if you prefer another location
  bio: `Master’s graduate in Data Science from the University of Texas at Austin with experience in **data science, machine learning, and analytics-driven product insights**. 
  Skilled in using Python and SQL to **analyse large-scale datasets, build predictive models**, and **develop dashboards** that support business decision-making and performance tracking. 
  Hands-on experience developing and evaluating **deep neural networks, NLP solutions, Agentic AI and AI-powered applications** using Python and open-source ML frameworks.`,
  photo: "assets/images/projects/Headshot_3.png", // replace with e.g. assets/images/profile.jpg
  photoAlt: "Portrait of Gauri Revankar",
  email: "revankarg06@gmail.com",
  linkedin: "https://www.linkedin.com/in/gauri-revankar",
  github: "https://github.com/GauriR011",
  resume: "assets/resume/Gauri_Resume.pdf", // add your PDF with this exact name
  lenses: [
    { title: "Data science & AI", text: "Statistics, machine learning and deep learning applied to predictive models, neural networks, NLP and AI-powered applications, using Python, PyTorch, TensorFlow and agentic AI frameworks.", tags: ["Python", "PyTorch", "TensorFlow", "NLP", "RAG", "Agentic AI"] },
    { title: "Analytics & insight", text: "Analysis of sales, product and customer-feedback data to find trends, define performance metrics and build dashboards that support business decisions.", tags: ["SQL", "Excel", "Power BI", "Tableau", "Streamlit", "A/B Testing"] }
  ],
  experience: [
    { company: "Apparel Group", title: "Data Analyst Intern", place: "Dubai, UAE", dates: "Jul 2024 – Sep 2024",
      bullets: [
        "Analysed two years of **product and sales data** with **SQL and Excel** to identify **seasonal trends** across colour, material and subcategory, and developed **performance metrics** to support commercial insight.",
        "Applied **NLP topic modelling** (*Top2Vec*, *BERTopic*) to customer feedback to surface recurring concerns, and presented the findings in an interactive **Streamlit dashboard**.",
        "Cleaned and processed **large datasets** using **SQL and Python**.",
        "Supported **functionality testing** for product listing page (PLP) boosting and new applications by writing test cases and giving feedback."],
      tags: ["SQL", "Excel", "Python", "BERTopic", "Top2Vec", "Streamlit"] },

      { company: "Heriot-Watt University", title: "Teacher's Assistant", place: "Dubai, UAE", dates: "Jan 2024 – Mar 2024",
      bullets: [
        "Worked as a **Lab Helper** for Year 1 and 2 students for the *Software Development* and *Data Structures and Algorithms* courses.", 
        "Role involved clearing concepts and assignment-related doubts of students during the lab session."],
      tags: ["Interpersonal Communication", "Problem Solving", "Evaluation and Feedback", "Communication"] },

       { company: "Heriot-Watt University", title: "Teacher's Assistant", place: "Dubai, UAE", dates: "Sept 2023 – Nov 2023",
      bullets: [
        "Worked as a **Lab Helper** for Year 2 students for the *Data Structures and Algorithms* course.", 
        "Role involved clearing concepts and assignment-related doubts of students during the lab sessions and providing assistance in code checking and marking during submissions."],
      tags: ["Interpersonal Communication", "Problem Solving", "Evaluation and Feedback", "Communication"] },
    
      { company: "Reckitt", title: "Mobile Application Development Intern", place: "Dubai, UAE", dates: "Jul 2023 – Sep 2023",
      bullets: [
        "Built a **Power Apps mobile application** that summarises product audit data, including *Share of Shelf* and *On-Shelf Availability*, for sales and marketing teams.",
        "Gathered requirements and iterated on the application through recurring meetings with **stakeholders and end users**.",
        "Automated data collection and reporting with **Power Automate**, **Azure Storage** and **SharePoint**.",
        "Cleaned and formatted raw audit data using **Python**."],
      tags: ["Power Apps", "Power Automate", "Azure Storage", "SharePoint", "Python"] },
      
    
      { company: "Al Yousuf L.L.C", title: "Data Analyst Intern", place: "Dubai, UAE", dates: "Jun 2023",
      bullets: [
        "Analysed **five years of sales and purchase history** to support **inventory management** and supply chain efficiency.",
        "Built **machine learning models** in Python for **demand forecasting** and **next-year sales prediction**.",
        "Developed a **Dash and Plotly dashboard** to present the findings."],
      tags: ["Python", "Machine Learning", "Dash", "Plotly"] }
  ],
  education: [
    { school: "The University of Texas at Austin", degree: "Master of Science in Data Science", dates: "Jan 2025 – May 2026", notes: ["GPA: 3.93 / 4"] },
    { school: "Heriot-Watt University, Dubai", degree: "BSc Computer Science (Data Science)", dates: "Sep 2021 – Jul 2024", notes: ["First Class Honors", "Deputy Principal's Award 2022, 2023, 2024"] }
  ],
  skills: [
    { group: "Programming languages", items: ["Python", "SQL", "Java", "R", "DAX", "Pandas", "NumPy"] },
    { group: "Machine learning & AI", items: ["TensorFlow", "PyTorch", "Keras", "Scikit-learn", "Predictive Modelling", "Deep Learning", "Computer Vision", "Time-Series Modelling"] },
    { group: "Statistics", items: ["Hypothesis Testing", "A/B Testing", "Confidence Intervals", "Statistical Analysis", "Model Evaluation"] },
    { group: "AI", items:["NLP", "Generative AI", "LLM APIs", "RAG", "Agentic AI", "LangChain", "Prompt Engineering", "CrewAI", "Multi-Agent systems"]},
    { group: "Visualisation and Tools", items: ["Power BI", "Tableau", "Excel", "Plotly", "Dash", "Streamlit", "Power Apps"] },
    { group: "Tools & Dev", items: ["FastAPI", "Flutter", "Docker", "Postman", "REST APIs", "Git"] },
    { group: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB", "Firebase", "Vector Databases", "Azure Storage", "SharePoint"] },
    { group: "Automation & cloud", items: ["ETL/ELT", "Workflow Automation", "Power Automate", "CI/CD"] }
  ],
  recognition: [
    { title: "American Sign Language Recognition using Deep Learning Models", kind: "Publication", venue: "18th International Conference on Information Technology and Applications (ICITA 2024)", date: "2 October 2024", link: "https://link.springer.com/chapter/10.1007/978-981-96-1758-6_31", linkLabel: "View publication",
      text: "Hybrid ResNet50, Xception and BiLSTM models for classifying American Sign Language from short videos, with MediaPipe Holistic tracking hand and pose movement." },
    { title: "Speaker at Women in Data Science (WiDS Worldwide) UAE 2026", kind: "Speaker", date: "18 May 2026", link: "https://lnkd.in/p/d88FwPSw", linkLabel: "View Post", text: "Invited as a speaker at Women in Data Science 2026, engaging with a diverse community of researchers, industry professionals, students, and women leaders driving innovation and advancing the fields of Data Science and AI." }
  ],
  contactTitle: "Get in touch",
  contactMessage: "Open to full-time **Data Scientist**, **Data Analytics**, **AI/ML** roles, and collaborations."
};
