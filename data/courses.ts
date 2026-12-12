
export interface Course {
    slug: string;
    title: string;
    shortTitle: string;
    subtitle: string;
    description: string;
    price: number;
    level: string;
    category: string;
    duration: string;
    tools: string[];
    modules: {
      title: string;
      topics: string[];
    }[];
    projects: string[];
    outcomes: string[];
    faqs: {
      question: string;
      answer: string;
    }[];
  }
  
  export const courses: Course[] = [
    {
      slug: "excel-bi-foundations",
      title: "Excel & BI Foundations",
      shortTitle: "Excel & BI",
      subtitle: "Master spreadsheets and business intelligence.",
      description:
        "Build strong analytical skills with Excel, Power BI and Tableau through practical business case studies and hands-on projects.",
      price: 4999,
      level: "Beginner",
      category: "Business Intelligence",
      duration: "To be announced",
      tools: ["MS Excel", "Advanced Excel", "Power BI", "Tableau"],
      modules: [
        {
          title: "Module 1: Excel Fundamentals",
          topics: [
            "Introduction to MS Excel",
            "Workbook and Worksheet Management",
            "Data Entry and Formatting",
            "Basic Excel Functions",
            "Sorting and Filtering"
          ]
        },
        {
          title: "Module 2: Advanced Excel",
          topics: [
            "Logical Functions",
            "Lookup Functions",
            "Text and Date Functions",
            "Conditional Formatting",
            "Pivot Tables and Pivot Charts",
            "Data Validation"
          ]
        },
        {
          title: "Module 3: Power BI",
          topics: [
            "Introduction to Power BI",
            "Data Import and Transformation",
            "Power Query",
            "Data Modelling",
            "DAX Fundamentals",
            "Interactive Dashboards"
          ]
        },
        {
          title: "Module 4: Tableau",
          topics: [
            "Tableau Fundamentals",
            "Data Connections",
            "Calculated Fields",
            "Charts and Visualizations",
            "Interactive Dashboards"
          ]
        },
        {
          title: "Module 5: Business Case Studies",
          topics: [
            "Business Data Analysis",
            "Sales Performance Analysis",
            "KPI Development",
            "Dashboard Presentation"
          ]
        }
      ],
      projects: [
        "Retail Sales Performance Dashboard",
        "Employee Performance Analysis",
        "Business KPI Dashboard"
      ],
      outcomes: [
        "Analyze and organize business datasets.",
        "Build advanced Excel reports.",
        "Create interactive Power BI dashboards.",
        "Develop professional Tableau visualizations.",
        "Present data-driven business insights."
      ],
      faqs: [
        {
          question: "Is this course suitable for beginners?",
          answer: "Yes. The program starts with basic Excel and gradually progresses to business intelligence tools."
        },
        {
          question: "Are practical projects included?",
          answer: "Yes. Practical projects and business case studies are included."
        },
        {
          question: "What is the course fee?",
          answer: "The illustrative published program fee is ₹4,999 inclusive of applicable GST."
        }
      ]
    },
    {
      slug: "python-bi",
      title: "Python & BI",
      shortTitle: "Python & BI",
      subtitle: "Combine Python programming with business intelligence.",
      description:
        "Learn Python, Advanced Excel, Power BI and Tableau to analyze data, automate workflows and develop business dashboards.",
      price: 9999,
      level: "Beginner to Intermediate",
      category: "Python & Business Intelligence",
      duration: "To be announced",
      tools: ["Python", "Advanced Excel", "Power BI", "Tableau"],
      modules: [
        {
          title: "Module 1: Python Programming",
          topics: [
            "Python Fundamentals",
            "Variables and Data Types",
            "Operators and Control Flow",
            "Functions",
            "Lists, Tuples, Sets and Dictionaries",
            "File Handling"
          ]
        },
        {
          title: "Module 2: Advanced Excel",
          topics: [
            "Advanced Formulas",
            "Lookup Functions",
            "Pivot Tables",
            "Data Cleaning",
            "Excel Reporting"
          ]
        },
        {
          title: "Module 3: Power BI",
          topics: [
            "Power BI Desktop",
            "Power Query",
            "Data Modelling",
            "DAX",
            "Dashboard Development"
          ]
        },
        {
          title: "Module 4: Tableau",
          topics: [
            "Data Connections",
            "Calculated Fields",
            "Advanced Visualizations",
            "Dashboard Development"
          ]
        },
        {
          title: "Module 5: Business Case Studies",
          topics: [
            "Business Data Analysis",
            "Reporting Automation",
            "Business Intelligence",
            "Practical Case Studies"
          ]
        }
      ],
      projects: [
        "Python-Based Sales Data Analysis",
        "Customer Segmentation Analysis",
        "Power BI Business Dashboard"
      ],
      outcomes: [
        "Write Python programs for data processing.",
        "Clean and manipulate datasets.",
        "Automate basic analytical workflows.",
        "Build Power BI and Tableau dashboards.",
        "Solve practical business problems."
      ],
      faqs: [
        {
          question: "Do I need prior Python knowledge?",
          answer: "No. Python fundamentals are included in the program."
        },
        {
          question: "Are Excel and BI tools covered?",
          answer: "Yes. Advanced Excel, Power BI and Tableau are included."
        },
        {
          question: "What is the course fee?",
          answer: "The illustrative published program fee is ₹9,999 inclusive of applicable GST."
        }
      ]
    },
    {
      slug: "data-analytics-professional",
      title: "Data Analytics Professional",
      shortTitle: "Data Analytics",
      subtitle: "Become industry-ready with an end-to-end analytics skill set.",
      description:
        "Develop professional data analytics capabilities using Python, SQL, Power BI, Tableau and Google Looker Studio.",
      price: 14999,
      level: "Beginner to Advanced",
      category: "Professional Analytics",
      duration: "To be announced",
      tools: [
        "Python",
        "SQL",
        "Power BI",
        "Tableau",
        "Google Looker Studio"
      ],
      modules: [
        {
          title: "Module 1: Python for Data Analytics",
          topics: [
            "Python Programming",
            "NumPy",
            "Pandas",
            "Data Cleaning",
            "Exploratory Data Analysis",
            "Data Visualization"
          ]
        },
        {
          title: "Module 2: SQL for Data Analytics",
          topics: [
            "Database Fundamentals",
            "SQL Queries",
            "Joins and Subqueries",
            "Aggregate Functions",
            "Window Functions",
            "Business SQL Problems"
          ]
        },
        {
          title: "Module 3: Power BI",
          topics: [
            "Power Query",
            "Data Modelling",
            "DAX Functions",
            "Advanced Visualizations",
            "Dashboard Publishing"
          ]
        },
        {
          title: "Module 4: Tableau",
          topics: [
            "Data Connections",
            "Calculated Fields",
            "Advanced Charts",
            "Interactive Dashboards"
          ]
        },
        {
          title: "Module 5: Google Looker Studio",
          topics: [
            "Data Source Integration",
            "Calculated Fields",
            "Interactive Reports",
            "Dashboard Sharing"
          ]
        },
        {
          title: "Module 6: Business Projects",
          topics: [
            "End-to-End Data Analytics Workflow",
            "Business Case Studies",
            "Guided Project Work",
            "Project Presentation"
          ]
        }
      ],
      projects: [
        "E-Commerce Sales Analytics",
        "Customer Behaviour Analytics",
        "HR Analytics Dashboard",
        "Business Performance Dashboard"
      ],
      outcomes: [
        "Perform end-to-end data analysis.",
        "Write SQL queries for business datasets.",
        "Analyze data using Python and Pandas.",
        "Create professional BI dashboards.",
        "Communicate business insights through data.",
        "Complete guided portfolio projects."
      ],
      faqs: [
        {
          question: "Is this a complete Data Analytics program?",
          answer: "It covers Python, SQL, Power BI, Tableau and Google Looker Studio, along with guided projects."
        },
        {
          question: "Does it include practical projects?",
          answer: "Yes. Guided project work and business case studies are included."
        },
        {
          question: "What is the course fee?",
          answer: "The illustrative published program fee is ₹14,999 inclusive of applicable GST."
        }
      ]
    }
  ];
  