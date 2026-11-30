
import { Project, Skill, Experience } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'crop-yield',
    title: 'Crop Yield Prediction',
    description: 'Machine learning model to identify key drivers of global crop yield and to forecast yields across different locations and crop types.',
    tags: ['Python', 'Linear Regression', 'Random Forest', 'Crop Yield', 'Scikit-Learn'],
    category: 'MACHINE LEARNING',
    image: 'https://plus.unsplash.com/premium_photo-1722899516572-409bf979e5d6?q=80&w=1058&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stars: 124,
    forks: 32,
    language: 'Python',
    color: '#3572A5',
    detailedInsights: 'Built a predictive model using environmental factors such as rainfall, and temperature indicators to estimate crop yield, enabling early assessment of climate impact and supporting proactive decision-making for food security.',
    repoUrl: 'https://github.com/SpencerLimSzeSing/crop-yield-prediction'
  },
  {
    id: 'fraud-job',
    title: 'Fraudulent Job Prediction',
    description: 'Machine learning and NLP-based system to detect fraudulent online job postings using structured metadata and text analysis.',
    tags: [
      'Python',
      'Scikit-learn',
      'NLP',
      'TF-IDF',
      'Random Forest',
      'Streamlit'
    ],
    category: 'MACHINE LEARNING',
    image: 'https://images.unsplash.com/photo-1702918883534-9b26c19904ae?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stars: 89,
    forks: 15,
    language: 'Python',
    color: '#3572A5',
    detailedInsights: 'The final Random Forest model delivered strong and well-balanced performance, with enhanced fraud recall achieved through class weighting and probability threshold tuning. The results indicate that recruitment fraud patterns exhibit non-linear relationships, as tree-based models consistently outperformed the linear SGD classifier. The model was deployed using Streamlit, allowing users to input job posting details and receive an interactive, instant fraud risk evaluation.',
    repoUrl: 'https://github.com/SpencerLimSzeSing/fraudulent-job-prediction'
  },
  {
    id: 'rainfall-prediction',
    title: 'Daily Rainfall Prediction Using Deep Learning',
    description: 'ANN and ensemble learning–based model for predicting daily rainfall categories using meteorological data in arid regions.',
    tags: [
      'Python',
      'Keras',
      'TensorFlow',
      'ANN',
      'Ensemble Learning',
      'Stacking',
      'Scikit-learn'
    ],
    category: 'DEEP LEARNING',
    image: 'https://images.unsplash.com/photo-1622987857832-a31ceda6ad0d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stars: 210,
    forks: 45,
    language: 'Python',
    color: '#3572A5',
    detailedInsights:
      'Developed an ANN-based stacking ensemble to classify daily rainfall intensity in arid regions. Addressed severe class imbalance in the dataset and improved predictive robustness by combining Base Learners (KNN, RF, and XGB models) and meta-learner (ANN), achieving strong performance across minority rainfall classes.',
    repoUrl: 'https://github.com/SpencerLimSzeSing/mds-fyp',
    streamlitUrl: 'https://mds2024.streamlit.app/'
  },
  {
    id: 'montage-image',
    title: 'Distributed Astronomical Image Processing Pipeline',
    description: 'Automated image mosaicking pipeline for generating high-quality astronomical montages using workflow scripting.',
    tags: [
      'Python',
      'Bash',
      'Image Processing',
      'Workflow Automation',
      'Montage',
      'Scientific Computing'
    ],
    category: 'DATA ENGINEERING',
    image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=800&auto=format&fit=crop',
    stars: 120,
    forks: 28,
    language: 'Python',
    color: '#3572A5',
    detailedInsights:
      'Built a cloud-based distributed image processing pipeline on AWS using HTCondor, DAGMan, and NFS to execute astronomical image mosaicking tasks in parallel. Improved resource utilization, reduced execution time compared to single-node processing.',
    repoUrl: 'https://github.com/SpencerLimSzeSing/ImageProcessing-HTCondor'
  },
  {
    id: 'revenue-prediction',
    title: 'Company Revenue Growth Analysis & Prediction',
    description: 'Statistical analysis and classification models to explore the relationship between employee count and revenue, and predict the likelihood of positive revenue growth in 2023.',
    tags: [
      'R',
      'Linear Regression',
      'Logistic Regression',
      'Random Forest',
      'Naive Bayes',
      'EDA'
    ],
    category: 'MACHINE LEARNING',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    stars: 0,
    forks: 0,
    language: 'R',
    color: '#276DC3',
    detailedInsights: 'Analyzed 600 global e-commerce companies to uncover drivers of revenue performance. Applied log transformation to address skewness and built a linear regression model confirming a statistically significant but modest relationship between employee count and revenue (R² = 0.28). Three classification models — Logistic Regression, Random Forest, and Naive Bayes — were trained to predict positive revenue growth, with findings highlighting the impact of class imbalance on model performance.',
    repoUrl: 'https://github.com/SpencerLimSzeSing/WQD7004-Revenue-Prediction'
  },
  {   
    id: 'climate-agriculture-analysis',
    title: 'Comprehensive Agricultural & Climate Trend Analysis',
    description: 'An end-to-end GCP pipeline analyzing the impact of climate change on crop yields using BigQuery and Looker Studio.',
    tags: [
      'SQL',
      'Google BigQuery',
      'GCP',
      'Looker Studio',
      'Climate Analytics'
    ],
    category: 'DATA VISUALIZATION',
    image: 'https://images.unsplash.com/photo-1659730513420-02ec65b5f0f0?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 
    stars: 0,        
    forks: 0,        
    language: 'SQL',
    color: '#4285F4',
    detailedInsights: 'Uncovered climate-driven agricultural risks by analyzing global temperature trends, extreme weather patterns, and crop productivity using cloud analytics.',
    repoUrl: 'https://github.com/SpencerLimSzeSing/SQL-GoogleBigQuery-Projects'
  },
  {   
    id: 'olist-ecommerce-analytics',
    title: 'E-Commerce Marketplace Performance & Operations Analytics',
    description: 'An end-to-end Power BI analytics project analyzing Brazilian e-commerce marketplace performance, customer purchasing behaviour, product sales, delivery efficiency, and customer satisfaction.',
    tags: [
      'SQL',
      'Power BI',
      'DAX',
      'Power Query',
      'Data Modeling',
      'Business Intelligence',
      'E-commerce Analytics'
    ],
    category: 'DATA VISUALIZATION',
    image: 'https://images.unsplash.com/photo-1713646778050-2213b4140e6b?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 
    stars: 0,        
    forks: 0,        
    language: 'DAX',
    color: '#4285F4',
    detailedInsights: 'Developed interactive dashboards to evaluate marketplace performance through key business KPIs, including GMV, Average Order Value, repeat purchase rate, delivery performance, and customer review scores. Transformed raw transactional data using Power Query, established data model relationships, and implemented DAX measures to support commercial and operational analysis.',
    repoUrl: 'https://github.com/SpencerLimSzeSing/Ecommerce_Analytics',
    powerBiUrl: 'https://app.powerbi.com/reportEmbed?reportId=e2ac5f6d-176c-4a54-b36a-3d3841f328a3&autoAuth=true&ctid=e0793d39-0939-496d-b129-198edd916feb'
  }, 
];

export const SKILL_GROUPS = [
  {
    title: 'Data Analytics',
    icon: 'fas fa-chart-line',
    skills: [
      'Statistical Analysis',
      'Root Cause Analysis',
      'Hypothesis Testing',
      'Data Modeling',
      'KPI Development & Reporting',
      'Data Storytelling & Dashboarding',
      'ETL / ELT',
    ]
  },
  {
    title: 'Programming & Data',
    icon: 'fas fa-code',
    skills: [
      'Python',
      'SQL',
      'R',
      'Git',
      'DAX',
      'Power Query',
    ],
    subGroup: {
      title: 'Tool',
      icon: 'fas fa-wrench',
      skills: [
        'Power BI',
        'Tableau',
        'Excel',
        'Data Studio',
        'Streamlit',
        'Google Cloud Platform (GCP)',
        'Google BigQuery',
        'AWS',
      ]
    }
  },
  {
    title: 'Machine Learning & Predictive Analytics',
    icon: 'fas fa-brain',
    skills: [
      'Predictive Modeling',
      'Feature Engineering',
      'Regression Analysis',
      'Ensemble Learning',
      'ANN',
      'Scikit-learn',
      'TensorFlow',
      'Keras',
    ]
  },
  {
    title: 'Business Skills',
    icon: 'fas fa-layer-group',
    skills: [
      'Stakeholder Management',
      'Process Improvement',
      'Project Planning & Execution',
      'Business Requirement Gathering',
      'Data Storytelling & Reporting',
      'Cross-functional Collaboration',
    ]
  }
];


export const EXPERIENCES: Experience[] = [
  {
    company: 'Accenture PLC',
    role: 'Business Advisory Associate',
    period: 'July 2024 – Present',
    description: [
      'Review and analyse game promotional content for a global digital platform, applying Trust & Safety policies and content guidelines across English and Mandarin.',
      'Maintain a 98%+ accuracy rating while processing 40+ operational cases daily, demonstrating strong data quality and validation discipline.',
      'Assess content against established policies, identify potential violations and apply appropriate review decisions to support platform integrity and policy compliance.',
      'Follow standardised quality assurance procedures and operational workflows, maintaining consistency in case handling while meeting daily productivity and quality expectations.',
      'Provide analytical observations and improvement recommendations based on operational trends and case findings to support workflow effectiveness.',
      'Led team bonding and wellness activities to strengthen collaboration and team culture.'
    ]
  },
  {
    company: 'Freelance',
    role: 'Swimming Instructor',
    period: 'Jan 2025 – Present',
    description: [
      'Designed and delivered customized 1-on-1 and group swimming lessons for children and adults.',
      'Developed lesson plans to improve client skill proficiency and water safety awareness.',
      'Monitored student progress and provided actionable feedback to ensure consistent improvement.',
      'Managed client acquisition and scheduling independently while maintaining safety protocols.'
    ]
  },
  {
    company: 'Hartalega Sdn Bhd',
    role: 'R&D Microbiologist',
    period: 'Jan 2021 – Dec 2023',
    description: [
      'Analysed historical operational datasets to identify trends, diagnose inconsistencies, and support data-driven operational decisions.',
      'Built Tableau dashboards and automated reporting workflows, reducing reporting turnaround time by 50% and improving visibility into key operational metrics.',
      'Performed root cause analysis and workflow gap analysis to streamline data readiness processes, reducing preparation cycle time from 6 weeks to 4 weeks.',
      'Supported validation of new testing methods through standardized analytical workflows, ensuring data integrity and regulatory compliance.',
      'Prepared ad-hoc analytical reports and insights to support operational and regulatory decision-making.'
    ]
  },
  {
    company: 'FC-BIOS Sdn Bhd',
    role: 'Technical Sales Specialist',
    period: 'Jan 2020 – Dec 2020',
    description: [
      'Generated RM900k in annual revenue by applying data-backed sales strategies and market trend analysis across a portfolio of 20+ Life Science products and services.',
      'Gathered business requirements from clients and translated them into solution proposals and technical documentation.',
      'Exceeded territory sales targets by 20% by identifying new business opportunities through cold-chain and glove industry data analysis.',
      'Provided on-site technical advice, training and after sales support to clients.',
      'Delivered technical consultations, product training and after-sales support, translating technical information into practical solutions for clients.'
    ]
  },
  {
    company: 'Chemsil (Air & Water) Sdn Bhd',
    role: 'Microbiologist',
    period: 'Jan 2019 – Dec 2019',
    description: [
      'Managed daily laboratory operations, equipment maintenance and Certificate of Analysis (COA) documentation in accordance with GMP/GLP standards.',
      'Conducted microbiological testing on food, water and pharmaceutical samples following applicable international testing standards.',
      'Processed 30+ samples daily while maintaining testing accuracy, data integrity and compliance with laboratory quality requirements.'
    ]
  }
];

export const EDUCATION = [
  {
    degree: 'Master of Data Science (With Distinction)',
    school: 'University of Malaya',
    year: '2023 – 2025',
    details: 'CGPA: 3.86/4.00. Research: Meteorological Variable-Based Daily Rainfall Prediction using Ensemble Learning & ANN.'
  },
  {
    degree: 'Bachelor of Biotechnology (First Class Honours)',
    school: 'INTI International University',
    year: '2017 – 2020',
    details: 'CGPA: 3.59/4.00. Research: Bioremediation Potential of Indigenous Soil Fungi for Detoxification of Hexavalent Chromium [Cr(VI)].'
  }
];

export const CERTIFICATIONS = [
  'Google Cloud Data Analytics Certificate | Google | 2025',
  'Intermediate SQL | DataCamp | 2025',
  'Data Visualization and Dashboards with Excel and Cognos | Coursera | 2023'
];

export const LANGUAGES = [
  'English (Fluent)',
  'Malay (Fluent)',
  'Chinese (Fluent)',
  'Cantonese (Fluent)'
];