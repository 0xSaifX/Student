// Northwest University Kano Faculties, Departments & Programmes
// You can use this to populate dropdowns (faculty, department, programme) in the UI.

export const faculties = [
    // ===== MAIN FACULTIES YOU LISTED AT TOP (STRUCTURED) =====
    {
      id: "FAC001",
      facultyCode: "SCI",
      name: "Faculty of Science",
      departments: [
        "Biology",
        "Chemistry",
        "Physics",
        "Mathematics",
        "Biochemistry",
        "Anatomy"
      ],
      programmes: [
        {
          id: "PRG001",
          facultyId: "FAC001",
          department: "Biology",
          name: "B.Sc. Biology",
          level: "Undergraduate",
          programmeCode: "BSC-BIO",
          durationYears: 4
        },
        {
          id: "PRG002",
          facultyId: "FAC001",
          department: "Chemistry",
          name: "B.Sc. Chemistry",
          level: "Undergraduate",
          programmeCode: "BSC-CHE",
          durationYears: 4
        },
        {
          id: "PRG003",
          facultyId: "FAC001",
          department: "Physics",
          name: "B.Sc. Physics",
          level: "Undergraduate",
          programmeCode: "BSC-PHY",
          durationYears: 4
        },
        {
          id: "PRG004",
          facultyId: "FAC001",
          department: "Mathematics",
          name: "B.Sc. Mathematics",
          level: "Undergraduate",
          programmeCode: "BSC-MAT",
          durationYears: 4
        },
        {
          id: "PRG005",
          facultyId: "FAC001",
          department: "Biochemistry",
          name: "B.Sc. Biochemistry",
          level: "Undergraduate",
          programmeCode: "BSC-BCH",
          durationYears: 4
        },
        {
          id: "PRG006",
          facultyId: "FAC001",
          department: "Anatomy",
          name: "B.Sc. Anatomy",
          level: "Undergraduate",
          programmeCode: "BSC-ANA",
          durationYears: 4
        }
      ]
    },
  
    {
      id: "FAC002",
      facultyCode: "CIT",
      name: "Faculty of Computing & ICT",
      departments: [
        "Computer Science",
        "Information & Communication Technology"
      ],
      programmes: [
        {
          id: "PRG007",
          facultyId: "FAC002",
          department: "Computer Science",
          name: "B.Sc. Computer Science",
          level: "Undergraduate",
          programmeCode: "BSC-CSC",
          durationYears: 4
        },
        {
          id: "PRG008",
          facultyId: "FAC002",
          department: "Information & Communication Technology",
          name: "B.Sc. Information & Communication Technology",
          level: "Undergraduate",
          programmeCode: "BSC-ICT",
          durationYears: 4
        }
      ]
    },
  
    {
      id: "FAC003",
      facultyCode: "ART",
      name: "Faculty of Arts & Humanities",
      departments: [
        "English Language",
        "Arabic Studies",
        "Islamic Studies",
        "History & International Studies",
        "Hausa Language",
        "Library & Information Science"
      ],
      programmes: [
        {
          id: "PRG009",
          facultyId: "FAC003",
          department: "English Language",
          name: "BA English Language",
          level: "Undergraduate",
          programmeCode: "BA-ENG",
          durationYears: 4
        },
        {
          id: "PRG010",
          facultyId: "FAC003",
          department: "Arabic Studies",
          name: "BA Arabic Studies",
          level: "Undergraduate",
          programmeCode: "BA-ARB",
          durationYears: 4
        },
        {
          id: "PRG011",
          facultyId: "FAC003",
          department: "Islamic Studies",
          name: "BA Islamic Studies",
          level: "Undergraduate",
          programmeCode: "BA-ISL",
          durationYears: 4
        },
        {
          id: "PRG012",
          facultyId: "FAC003",
          department: "History & International Studies",
          name: "BA History & International Studies",
          level: "Undergraduate",
          programmeCode: "BA-HIS",
          durationYears: 4
        },
        {
          id: "PRG013",
          facultyId: "FAC003",
          department: "Hausa Language",
          name: "BA Hausa Language",
          level: "Undergraduate",
          programmeCode: "BA-HAU",
          durationYears: 4
        },
        {
          id: "PRG014",
          facultyId: "FAC003",
          department: "Library & Information Science",
          name: "B.L.S. Library & Information Science",
          level: "Undergraduate",
          programmeCode: "BLS-LIS",
          durationYears: 4
        }
      ]
    },
  
    {
      id: "FAC004",
      facultyCode: "SSB",
      name: "Faculty of Social Sciences & Business",
      departments: [
        "Economics",
        "Accounting",
        "Business Administration",
        "Entrepreneurship"
      ],
      programmes: [
        {
          id: "PRG015",
          facultyId: "FAC004",
          department: "Economics",
          name: "B.Sc. Economics",
          level: "Undergraduate",
          programmeCode: "BSC-ECO",
          durationYears: 4
        },
        {
          id: "PRG016",
          facultyId: "FAC004",
          department: "Accounting",
          name: "B.Sc. Accounting",
          level: "Undergraduate",
          programmeCode: "BSC-ACC",
          durationYears: 4
        },
        {
          id: "PRG017",
          facultyId: "FAC004",
          department: "Business Administration",
          name: "B.Sc. Business Administration",
          level: "Undergraduate",
          programmeCode: "BSC-BUS",
          durationYears: 4
        },
        {
          id: "PRG018",
          facultyId: "FAC004",
          department: "Entrepreneurship",
          name: "B.Sc. Entrepreneurship Studies",
          level: "Undergraduate",
          programmeCode: "BSC-ENT",
          durationYears: 4
        }
      ]
    },
  
    {
      id: "FAC005",
      facultyCode: "EDU",
      name: "Faculty of Education",
      departments: [
        "Education (Science Subjects)",
        "Education (Arts & Social Sciences)"
      ],
      programmes: [
        {
          id: "PRG019",
          facultyId: "FAC005",
          department: "Education (Science Subjects)",
          name: "B.Sc. Education (Science)",
          level: "Undergraduate",
          programmeCode: "BSC-EDU-SCI",
          durationYears: 4
        },
        {
          id: "PRG020",
          facultyId: "FAC005",
          department: "Education (Arts & Social Sciences)",
          name: "B.A. Education (Arts)",
          level: "Undergraduate",
          programmeCode: "BA-EDU-ART",
          durationYears: 4
        }
      ]
    },
  
    {
      id: "FAC006",
      facultyCode: "HSC",
      name: "Faculty of Health Sciences",
      departments: [
        "Nursing Science",
        "Medical Laboratory Science",
        "Radiography",
        "Physiotherapy",
        "Nutrition and Dietetics"
      ],
      programmes: [
        {
          id: "PRG021",
          facultyId: "FAC006",
          department: "Nursing Science",
          name: "B.Sc. Nursing Science",
          level: "Undergraduate",
          programmeCode: "BSC-NUR",
          durationYears: 5
        },
        {
          id: "PRG022",
          facultyId: "FAC006",
          department: "Medical Laboratory Science",
          name: "B.Sc. Medical Laboratory Science",
          level: "Undergraduate",
          programmeCode: "BSC-MLS",
          durationYears: 5
        },
        {
          id: "PRG023",
          facultyId: "FAC006",
          department: "Radiography",
          name: "B.Sc. Radiography",
          level: "Undergraduate",
          programmeCode: "BSC-RAD",
          durationYears: 5
        },
        {
          id: "PRG024",
          facultyId: "FAC006",
          department: "Physiotherapy",
          name: "Doctor of Physiotherapy (D.P.T.)",
          level: "Undergraduate",
          programmeCode: "DPT-PHY",
          durationYears: 6
        },
        {
          id: "PRG025",
          facultyId: "FAC006",
          department: "Nutrition and Dietetics",
          name: "B.Sc. Human Nutrition and Dietetics",
          level: "Undergraduate",
          programmeCode: "BSC-NUT",
          durationYears: 4
        }
      ]
    },
  
    // ===== OTHER FACULTIES YOU LISTED (PLACEHOLDERS – YOU CAN FILL LATER) =====
    {
      id: "FAC007",
      facultyCode: "LAW",
      name: "Faculty of Law",
      departments: [],
      programmes: []
    },
    {
      id: "FAC008",
      facultyCode: "BMS",
      name: "Faculty of Basic Medical Science",
      departments: [],
      programmes: []
    },
    {
      id: "FAC009",
      facultyCode: "BUS",
      name: "Faculty of Business Administration",
      departments: [],
      programmes: []
    },
    {
      id: "FAC010",
      facultyCode: "ENV",
      name: "Faculty of Environmental Studies",
      departments: [],
      programmes: []
    },
    {
      id: "FAC011",
      facultyCode: "AGR",
      name: "Faculty of Agriculture",
      departments: [],
      programmes: []
    },
    {
      id: "FAC012",
      facultyCode: "ENG",
      name: "Faculty of Engineering", 
      departments: [],
      programmes: []
    }
  ]