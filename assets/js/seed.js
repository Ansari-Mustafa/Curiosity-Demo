// Seed data for the Adaptive Learning mockup.
// Loaded once into localStorage on first visit, then user actions persist on top.
// All data is intentionally realistic for IGCSE/Cambridge context.

(function () {
  const SCHOOL = {
    id: 'sch_1',
    name: 'Cambridge International Academy',
    motto: 'Curiosity, mastery, growth.',
    foundedYear: 2008,
  };

  const SUBJECTS = [
    {
      id: 'sub_phy',
      name: 'IGCSE Physics',
      code: '0625',
      color: 'indigo',
      icon: 'atom',
      topics: [
        { id: 't_phy_1', name: 'Forces & Motion', weight: 18 },
        { id: 't_phy_2', name: 'Energy, Work & Power', weight: 14 },
        { id: 't_phy_3', name: 'Waves & Sound', weight: 12 },
        { id: 't_phy_4', name: 'Electricity & Circuits', weight: 20 },
        { id: 't_phy_5', name: 'Magnetism & EM Induction', weight: 10 },
        { id: 't_phy_6', name: 'Thermal Physics', weight: 14 },
        { id: 't_phy_7', name: 'Atomic & Nuclear Physics', weight: 12 },
      ],
    },
    {
      id: 'sub_math',
      name: 'IGCSE Mathematics',
      code: '0580',
      color: 'emerald',
      icon: 'sigma',
      topics: [
        { id: 't_math_1', name: 'Number & Algebra', weight: 22 },
        { id: 't_math_2', name: 'Geometry & Trigonometry', weight: 18 },
        { id: 't_math_3', name: 'Mensuration', weight: 12 },
        { id: 't_math_4', name: 'Coordinate Geometry', weight: 14 },
        { id: 't_math_5', name: 'Statistics & Probability', weight: 18 },
        { id: 't_math_6', name: 'Functions & Graphs', weight: 16 },
      ],
    },
    {
      id: 'sub_chem',
      name: 'IGCSE Chemistry',
      code: '0620',
      color: 'amber',
      icon: 'flask',
      topics: [
        { id: 't_chem_1', name: 'Atomic Structure', weight: 14 },
        { id: 't_chem_2', name: 'Bonding & Structure', weight: 16 },
        { id: 't_chem_3', name: 'Stoichiometry', weight: 18 },
        { id: 't_chem_4', name: 'Acids, Bases & Salts', weight: 14 },
        { id: 't_chem_5', name: 'Organic Chemistry', weight: 20 },
        { id: 't_chem_6', name: 'Electrochemistry', weight: 10 },
        { id: 't_chem_7', name: 'Rates of Reaction', weight: 8 },
      ],
    },
    {
      id: 'sub_bio',
      name: 'IGCSE Biology',
      code: '0610',
      color: 'rose',
      icon: 'leaf',
      topics: [
        { id: 't_bio_1', name: 'Cells & Transport', weight: 16 },
        { id: 't_bio_2', name: 'Nutrition & Digestion', weight: 14 },
        { id: 't_bio_3', name: 'Respiration & Circulation', weight: 16 },
        { id: 't_bio_4', name: 'Reproduction & Inheritance', weight: 18 },
        { id: 't_bio_5', name: 'Ecology & Ecosystems', weight: 14 },
        { id: 't_bio_6', name: 'Coordination & Response', weight: 12 },
        { id: 't_bio_7', name: 'Biotechnology', weight: 10 },
      ],
    },
  ];

  const CLASSES = [
    { id: 'cls_9a', name: 'Grade 9A', grade: 9 },
    { id: 'cls_10a', name: 'Grade 10A', grade: 10 },
    { id: 'cls_10b', name: 'Grade 10B', grade: 10 },
    { id: 'cls_11a', name: 'Grade 11A', grade: 11 },
    { id: 'cls_11b', name: 'Grade 11B', grade: 11 },
  ];

  const ADMINS = [
    { id: 'adm_1', name: 'Dr. Sana Tariq', email: 'sana.tariq@cia.edu', role: 'Principal', avatarColor: 'indigo' },
  ];

  const TEACHERS = [
    { id: 'tch_1', name: 'Mr. Imran Hussain', email: 'imran.hussain@cia.edu', subjectIds: ['sub_phy'], classIds: ['cls_10a', 'cls_10b', 'cls_11a'], yearsExperience: 12, avatarColor: 'indigo', joinedAt: '2018-08-15' },
    { id: 'tch_2', name: 'Ms. Fatima Sheikh', email: 'fatima.sheikh@cia.edu', subjectIds: ['sub_phy'], classIds: ['cls_9a', 'cls_11b'], yearsExperience: 6, avatarColor: 'rose', joinedAt: '2021-09-01' },
    { id: 'tch_3', name: 'Mr. Adeel Rashid', email: 'adeel.rashid@cia.edu', subjectIds: ['sub_math'], classIds: ['cls_10a', 'cls_11a', 'cls_11b'], yearsExperience: 15, avatarColor: 'emerald', joinedAt: '2015-08-20' },
    { id: 'tch_4', name: 'Ms. Hina Qureshi', email: 'hina.qureshi@cia.edu', subjectIds: ['sub_math'], classIds: ['cls_9a', 'cls_10b'], yearsExperience: 4, avatarColor: 'amber', joinedAt: '2023-08-10' },
    { id: 'tch_5', name: 'Dr. Nadia Ahmed', email: 'nadia.ahmed@cia.edu', subjectIds: ['sub_chem'], classIds: ['cls_10a', 'cls_10b', 'cls_11a', 'cls_11b'], yearsExperience: 9, avatarColor: 'amber', joinedAt: '2019-01-15' },
    { id: 'tch_6', name: 'Mr. Bilal Khan', email: 'bilal.khan@cia.edu', subjectIds: ['sub_bio'], classIds: ['cls_9a', 'cls_10a', 'cls_10b', 'cls_11a'], yearsExperience: 7, avatarColor: 'rose', joinedAt: '2020-08-25' },
  ];

  // Realistic student names spread across classes
  const STUDENT_NAMES = [
    'Ahmed Khan', 'Ayesha Malik', 'Hassan Ali', 'Zara Sheikh', 'Bilal Ahmed', 'Sara Hussain', 'Omar Tariq', 'Fatima Iqbal',
    'Hamza Raza', 'Mariam Siddiqui', 'Yusuf Asif', 'Hira Javed', 'Daniyal Mahmood', 'Anaya Rehman', 'Rayan Akhtar', 'Aleeza Farooq',
    'Saad Mehmood', 'Maha Khalid', 'Ibrahim Aziz', 'Noor Fatima', 'Talha Mirza', 'Eman Shah', 'Zayn Hashmi', 'Laiba Anwar',
    'Faraz Bukhari', 'Hadia Naveed', 'Arham Sultan', 'Iqra Yousaf', 'Musa Chaudhry', 'Rida Sajid', 'Hashim Riaz', 'Aisha Bashir',
    'Junaid Pervaiz', 'Manahil Saeed', 'Wasif Ashraf', 'Komal Pasha', 'Salman Latif', 'Areeba Nasir', 'Mustafa Iqbal', 'Sumaiya Hameed',
    'Owais Habib', 'Mahnoor Aftab', 'Rohan Cheema', 'Zoya Saleem', 'Kabir Ehsan', 'Alishba Munir', 'Asad Waheed', 'Rabia Mughal',
    'Hadi Farhan', 'Insha Niazi', 'Taha Sajjad', 'Mehak Akram', 'Zain Imtiaz', 'Bisma Nawaz', 'Burhan Tahir', 'Saba Khalil',
    'Jibran Yasin', 'Wajiha Zafar', 'Affan Iqbal', 'Mishaal Suhail', 'Hashir Murtaza', 'Rameen Tariq', 'Shaheer Jameel', 'Sehrish Adnan',
    'Faizan Khalil', 'Anushay Babar', 'Mohid Bashir', 'Areej Malik', 'Tameem Asad', 'Khadija Akmal', 'Rehan Mukhtar', 'Maira Naseer',
    'Suleman Wahid', 'Esha Junaid', 'Faaz Anjum', 'Tehreem Hidayat', 'Adnan Bilal', 'Rumaisa Owais', 'Shahmeer Alam', 'Sana Pirzada',
  ];

  const colorWheel = ['indigo', 'emerald', 'rose', 'amber', 'sky', 'violet'];
  const STUDENTS = STUDENT_NAMES.map((name, i) => ({
    id: `stu_${i + 1}`,
    name,
    email: name.toLowerCase().replace(' ', '.') + '@cia.edu',
    classId: CLASSES[i % CLASSES.length].id,
    avatarColor: colorWheel[i % colorWheel.length],
    joinedAt: '2024-09-01',
  }));

  // Past papers — mix of statuses
  const PAPERS = [
    { id: 'pap_1', subjectId: 'sub_phy', title: 'Physics 0625/22 Paper 2', year: 2024, session: 'May/June', status: 'extracted', uploadedBy: 'tch_1', uploadedAt: '2025-09-12T09:14:00Z', questionCount: 12 },
    { id: 'pap_2', subjectId: 'sub_phy', title: 'Physics 0625/42 Paper 4', year: 2024, session: 'Oct/Nov', status: 'extracted', uploadedBy: 'tch_1', uploadedAt: '2025-09-12T10:02:00Z', questionCount: 11 },
    { id: 'pap_3', subjectId: 'sub_phy', title: 'Physics 0625/22 Paper 2', year: 2023, session: 'May/June', status: 'extracted', uploadedBy: 'tch_2', uploadedAt: '2025-09-15T13:33:00Z', questionCount: 10 },
    { id: 'pap_4', subjectId: 'sub_phy', title: 'Physics 0625/22 Paper 2', year: 2023, session: 'Oct/Nov', status: 'extracted', uploadedBy: 'tch_1', uploadedAt: '2025-09-15T14:18:00Z', questionCount: 12 },
    { id: 'pap_5', subjectId: 'sub_phy', title: 'Physics 0625/42 Paper 4', year: 2022, session: 'May/June', status: 'extracted', uploadedBy: 'tch_2', uploadedAt: '2025-09-20T08:45:00Z', questionCount: 9 },
    { id: 'pap_6', subjectId: 'sub_phy', title: 'Physics 0625/22 Paper 2', year: 2022, session: 'Oct/Nov', status: 'extracting', uploadedBy: 'tch_1', uploadedAt: '2026-04-30T22:14:00Z', questionCount: 0 },
    { id: 'pap_7', subjectId: 'sub_math', title: 'Math 0580/22 Paper 2', year: 2024, session: 'May/June', status: 'extracted', uploadedBy: 'tch_3', uploadedAt: '2025-09-10T11:20:00Z', questionCount: 14 },
    { id: 'pap_8', subjectId: 'sub_math', title: 'Math 0580/42 Paper 4', year: 2024, session: 'Oct/Nov', status: 'extracted', uploadedBy: 'tch_3', uploadedAt: '2025-09-10T12:05:00Z', questionCount: 13 },
    { id: 'pap_9', subjectId: 'sub_math', title: 'Math 0580/22 Paper 2', year: 2023, session: 'May/June', status: 'extracted', uploadedBy: 'tch_4', uploadedAt: '2025-09-18T16:44:00Z', questionCount: 12 },
    { id: 'pap_10', subjectId: 'sub_math', title: 'Math 0580/42 Paper 4', year: 2023, session: 'Oct/Nov', status: 'extracted', uploadedBy: 'tch_3', uploadedAt: '2025-09-18T17:10:00Z', questionCount: 14 },
    { id: 'pap_11', subjectId: 'sub_math', title: 'Math 0580/22 Paper 2', year: 2022, session: 'May/June', status: 'extracted', uploadedBy: 'tch_4', uploadedAt: '2025-10-02T10:00:00Z', questionCount: 13 },
    { id: 'pap_12', subjectId: 'sub_chem', title: 'Chemistry 0620/22 Paper 2', year: 2024, session: 'May/June', status: 'extracted', uploadedBy: 'tch_5', uploadedAt: '2025-09-14T09:30:00Z', questionCount: 11 },
    { id: 'pap_13', subjectId: 'sub_chem', title: 'Chemistry 0620/42 Paper 4', year: 2024, session: 'Oct/Nov', status: 'extracted', uploadedBy: 'tch_5', uploadedAt: '2025-09-14T10:14:00Z', questionCount: 10 },
    { id: 'pap_14', subjectId: 'sub_chem', title: 'Chemistry 0620/22 Paper 2', year: 2023, session: 'May/June', status: 'extracted', uploadedBy: 'tch_5', uploadedAt: '2025-09-22T15:30:00Z', questionCount: 12 },
    { id: 'pap_15', subjectId: 'sub_chem', title: 'Chemistry 0620/42 Paper 4', year: 2023, session: 'Oct/Nov', status: 'extracted', uploadedBy: 'tch_5', uploadedAt: '2025-09-22T16:00:00Z', questionCount: 11 },
    { id: 'pap_16', subjectId: 'sub_chem', title: 'Chemistry 0620/22 Paper 2', year: 2022, session: 'Oct/Nov', status: 'queued', uploadedBy: 'tch_5', uploadedAt: '2026-04-30T20:50:00Z', questionCount: 0 },
    { id: 'pap_17', subjectId: 'sub_bio', title: 'Biology 0610/22 Paper 2', year: 2024, session: 'May/June', status: 'extracted', uploadedBy: 'tch_6', uploadedAt: '2025-09-11T08:00:00Z', questionCount: 13 },
    { id: 'pap_18', subjectId: 'sub_bio', title: 'Biology 0610/42 Paper 4', year: 2024, session: 'Oct/Nov', status: 'extracted', uploadedBy: 'tch_6', uploadedAt: '2025-09-11T08:50:00Z', questionCount: 12 },
    { id: 'pap_19', subjectId: 'sub_bio', title: 'Biology 0610/22 Paper 2', year: 2023, session: 'May/June', status: 'extracted', uploadedBy: 'tch_6', uploadedAt: '2025-09-25T11:00:00Z', questionCount: 14 },
    { id: 'pap_20', subjectId: 'sub_bio', title: 'Biology 0610/42 Paper 4', year: 2023, session: 'Oct/Nov', status: 'extracted', uploadedBy: 'tch_6', uploadedAt: '2025-09-25T11:40:00Z', questionCount: 12 },
  ];

  // Hand-written, realistic questions (sample, not exhaustive)
  const QUESTIONS = [
    // Physics - Forces & Motion
    { id: 'q_1', paperId: 'pap_1', subjectId: 'sub_phy', topicId: 't_phy_1', text: 'A car of mass 1200 kg accelerates from rest to 20 m/s in 8 seconds. Calculate the average resultant force acting on the car.', type: 'numeric', answer: '3000', unit: 'N', explanation: 'Using F = ma. First find acceleration: a = (v - u) / t = (20 - 0) / 8 = 2.5 m/s². Then F = 1200 × 2.5 = 3000 N.', difficulty: 2 },
    { id: 'q_2', paperId: 'pap_3', subjectId: 'sub_phy', topicId: 't_phy_1', text: 'Which of the following is a vector quantity?', type: 'mcq', choices: ['Mass', 'Speed', 'Velocity', 'Time'], answer: 'Velocity', explanation: 'A vector quantity has both magnitude and direction. Velocity specifies both, while speed only has magnitude.', difficulty: 1 },
    { id: 'q_3', paperId: 'pap_1', subjectId: 'sub_phy', topicId: 't_phy_1', text: 'A skydiver reaches terminal velocity. State the relationship between weight and air resistance at this point.', type: 'short', answer: 'Weight equals air resistance (the resultant force is zero).', explanation: 'At terminal velocity, the upward air resistance has grown to equal the downward weight. The net force is zero, so acceleration is zero and the skydiver falls at constant speed.', difficulty: 2 },

    // Physics - Energy
    { id: 'q_4', paperId: 'pap_2', subjectId: 'sub_phy', topicId: 't_phy_2', text: 'A 60 kg student climbs a flight of stairs 4 m tall in 5 seconds. Calculate her power output. (g = 10 N/kg)', type: 'numeric', answer: '480', unit: 'W', explanation: 'Work done against gravity: W = mgh = 60 × 10 × 4 = 2400 J. Power = W / t = 2400 / 5 = 480 W.', difficulty: 2 },

    // Physics - Waves
    { id: 'q_5', paperId: 'pap_2', subjectId: 'sub_phy', topicId: 't_phy_3', text: 'A wave has a frequency of 50 Hz and a wavelength of 6 m. Calculate its speed.', type: 'numeric', answer: '300', unit: 'm/s', explanation: 'v = f × λ = 50 × 6 = 300 m/s.', difficulty: 1 },
    { id: 'q_6', paperId: 'pap_4', subjectId: 'sub_phy', topicId: 't_phy_3', text: 'Which of the following is a transverse wave?', type: 'mcq', choices: ['Sound wave in air', 'Compression wave in spring', 'Light wave', 'Wave on a slinky pushed in/out'], answer: 'Light wave', explanation: 'Light waves are electromagnetic and transverse — oscillations are perpendicular to direction of travel.', difficulty: 1 },

    // Physics - Electricity
    { id: 'q_7', paperId: 'pap_1', subjectId: 'sub_phy', topicId: 't_phy_4', text: 'In an electric circuit, three resistors of 4 Ω, 6 Ω and 12 Ω are connected in parallel. Calculate the total resistance.', type: 'numeric', answer: '2', unit: 'Ω', explanation: 'For parallel resistors: 1/R = 1/4 + 1/6 + 1/12 = 3/12 + 2/12 + 1/12 = 6/12. Therefore R = 12/6 = 2 Ω.', difficulty: 3 },
    { id: 'q_8', paperId: 'pap_3', subjectId: 'sub_phy', topicId: 't_phy_4', text: 'A 12 V battery drives a current of 0.5 A through a resistor. Calculate the energy dissipated in 2 minutes.', type: 'numeric', answer: '720', unit: 'J', explanation: 'P = VI = 12 × 0.5 = 6 W. Energy = P × t = 6 × 120 = 720 J.', difficulty: 2 },
    { id: 'q_9', paperId: 'pap_4', subjectId: 'sub_phy', topicId: 't_phy_4', text: 'Why is the live wire fused rather than the neutral wire in a household plug?', type: 'short', answer: 'So that if a fault occurs, the fuse breaks the live wire and the appliance is isolated from the high voltage supply, making it safe to touch.', explanation: 'If the neutral were fused, the appliance would still be connected to the live wire even after the fuse blew, posing a shock risk.', difficulty: 3 },
    { id: 'q_10', paperId: 'pap_1', subjectId: 'sub_phy', topicId: 't_phy_4', text: 'Two charged objects experience a force between them. State two factors that affect the size of this force.', type: 'short', answer: 'The size of the charges, and the distance between them.', explanation: 'Coulomb\'s law: F is proportional to (q1·q2)/r². So increasing charge increases force; increasing distance reduces force.', difficulty: 2 },

    // Physics - Magnetism
    { id: 'q_11', paperId: 'pap_2', subjectId: 'sub_phy', topicId: 't_phy_5', text: 'State the rule used to find the direction of force on a current-carrying conductor in a magnetic field.', type: 'short', answer: 'Fleming\'s left-hand rule.', explanation: 'Thumb = force/motion, first finger = magnetic field, second finger = current. The three are mutually perpendicular.', difficulty: 1 },

    // Physics - Thermal
    { id: 'q_12', paperId: 'pap_4', subjectId: 'sub_phy', topicId: 't_phy_6', text: 'Calculate the energy required to raise 0.5 kg of water from 20 °C to 80 °C. (Specific heat capacity of water = 4200 J/kg·°C)', type: 'numeric', answer: '126000', unit: 'J', explanation: 'Q = mcΔT = 0.5 × 4200 × 60 = 126,000 J or 126 kJ.', difficulty: 2 },

    // Physics - Atomic
    { id: 'q_13', paperId: 'pap_2', subjectId: 'sub_phy', topicId: 't_phy_7', text: 'What does the mass number of an atom represent?', type: 'mcq', choices: ['Number of protons', 'Number of neutrons', 'Number of protons + neutrons', 'Number of electrons'], answer: 'Number of protons + neutrons', explanation: 'Mass number (A) = protons + neutrons (collectively called nucleons).', difficulty: 1 },

    // Math - Number & Algebra
    { id: 'q_14', paperId: 'pap_7', subjectId: 'sub_math', topicId: 't_math_1', text: 'Solve for x: 3(x - 4) = 2x + 5', type: 'numeric', answer: '17', explanation: '3x - 12 = 2x + 5 → x = 17.', difficulty: 1 },
    { id: 'q_15', paperId: 'pap_7', subjectId: 'sub_math', topicId: 't_math_1', text: 'Factorise completely: x² - 9x + 18', type: 'short', answer: '(x - 3)(x - 6)', explanation: 'Find two numbers that multiply to +18 and add to -9: -3 and -6.', difficulty: 2 },
    { id: 'q_16', paperId: 'pap_8', subjectId: 'sub_math', topicId: 't_math_1', text: 'Express 0.000345 in standard form.', type: 'short', answer: '3.45 × 10⁻⁴', explanation: 'Move the decimal 4 places right; exponent is -4.', difficulty: 1 },

    // Math - Geometry
    { id: 'q_17', paperId: 'pap_7', subjectId: 'sub_math', topicId: 't_math_2', text: 'In a right-angled triangle, the two shorter sides are 5 cm and 12 cm. Calculate the length of the hypotenuse.', type: 'numeric', answer: '13', unit: 'cm', explanation: 'Pythagoras: c² = 5² + 12² = 25 + 144 = 169. c = √169 = 13 cm.', difficulty: 1 },
    { id: 'q_18', paperId: 'pap_9', subjectId: 'sub_math', topicId: 't_math_2', text: 'Find the size of each interior angle of a regular hexagon.', type: 'numeric', answer: '120', unit: '°', explanation: 'Interior angle = (n - 2) × 180 / n = 4 × 180 / 6 = 120°.', difficulty: 2 },

    // Math - Statistics
    { id: 'q_19', paperId: 'pap_8', subjectId: 'sub_math', topicId: 't_math_5', text: 'A bag contains 4 red balls and 6 blue balls. One ball is drawn at random. What is the probability it is red?', type: 'short', answer: '2/5 (or 0.4)', explanation: 'Total = 10 balls. P(red) = 4/10 = 2/5.', difficulty: 1 },

    // Math - Functions
    { id: 'q_20', paperId: 'pap_10', subjectId: 'sub_math', topicId: 't_math_6', text: 'If f(x) = 2x + 3 and g(x) = x², find f(g(2)).', type: 'numeric', answer: '11', explanation: 'g(2) = 4. f(4) = 2(4) + 3 = 11.', difficulty: 2 },

    // Chemistry - Atomic Structure
    { id: 'q_21', paperId: 'pap_12', subjectId: 'sub_chem', topicId: 't_chem_1', text: 'How many electrons does a neutral atom of magnesium (Mg, atomic number 12) have?', type: 'numeric', answer: '12', explanation: 'In a neutral atom, electrons = protons = atomic number = 12.', difficulty: 1 },

    // Chemistry - Bonding
    { id: 'q_22', paperId: 'pap_13', subjectId: 'sub_chem', topicId: 't_chem_2', text: 'Why does sodium chloride have a high melting point?', type: 'short', answer: 'It has a giant ionic lattice with strong electrostatic forces between oppositely charged ions, requiring large amounts of energy to overcome.', explanation: 'Ionic bonds form a 3-D lattice. Breaking the structure means breaking many strong electrostatic attractions, hence high melting point.', difficulty: 2 },

    // Chemistry - Stoichiometry
    { id: 'q_23', paperId: 'pap_12', subjectId: 'sub_chem', topicId: 't_chem_3', text: 'Calculate the relative formula mass of calcium carbonate (CaCO₃). (Ca=40, C=12, O=16)', type: 'numeric', answer: '100', explanation: 'Ca + C + 3O = 40 + 12 + 48 = 100.', difficulty: 1 },
    { id: 'q_24', paperId: 'pap_14', subjectId: 'sub_chem', topicId: 't_chem_3', text: 'How many moles are present in 22 g of carbon dioxide (CO₂)? (C=12, O=16)', type: 'numeric', answer: '0.5', unit: 'mol', explanation: 'Mr(CO₂) = 12 + 32 = 44. Moles = mass / Mr = 22 / 44 = 0.5 mol.', difficulty: 2 },

    // Chemistry - Acids
    { id: 'q_25', paperId: 'pap_15', subjectId: 'sub_chem', topicId: 't_chem_4', text: 'Which gas is produced when a metal reacts with a dilute acid?', type: 'mcq', choices: ['Oxygen', 'Carbon dioxide', 'Hydrogen', 'Chlorine'], answer: 'Hydrogen', explanation: 'Metal + acid → salt + hydrogen. Test with a lit splint — pop sound confirms hydrogen.', difficulty: 1 },

    // Chemistry - Organic
    { id: 'q_26', paperId: 'pap_13', subjectId: 'sub_chem', topicId: 't_chem_5', text: 'Name the homologous series to which ethene (C₂H₄) belongs.', type: 'short', answer: 'Alkenes', explanation: 'Alkenes have the general formula CₙH₂ₙ and contain a C=C double bond.', difficulty: 1 },
    { id: 'q_27', paperId: 'pap_15', subjectId: 'sub_chem', topicId: 't_chem_5', text: 'State two conditions required for the catalytic cracking of long-chain hydrocarbons.', type: 'short', answer: 'High temperature (around 600–700°C) and a catalyst such as silica or alumina.', explanation: 'Cracking breaks long alkanes into shorter, more useful alkanes and alkenes. High temperature provides energy; catalyst lowers activation energy.', difficulty: 2 },

    // Biology - Cells
    { id: 'q_28', paperId: 'pap_17', subjectId: 'sub_bio', topicId: 't_bio_1', text: 'Which structure is found in plant cells but NOT in animal cells?', type: 'mcq', choices: ['Mitochondria', 'Cell membrane', 'Cell wall', 'Nucleus'], answer: 'Cell wall', explanation: 'Plant cells have a cellulose cell wall providing rigidity. Animal cells have only a flexible cell membrane.', difficulty: 1 },
    { id: 'q_29', paperId: 'pap_18', subjectId: 'sub_bio', topicId: 't_bio_1', text: 'Define osmosis.', type: 'short', answer: 'The net movement of water molecules from a region of higher water potential to a region of lower water potential through a partially permeable membrane.', explanation: 'Osmosis is a special case of diffusion specifically for water across a selectively permeable membrane.', difficulty: 2 },

    // Biology - Nutrition
    { id: 'q_30', paperId: 'pap_17', subjectId: 'sub_bio', topicId: 't_bio_2', text: 'Which enzyme breaks down starch into maltose?', type: 'mcq', choices: ['Lipase', 'Pepsin', 'Amylase', 'Trypsin'], answer: 'Amylase', explanation: 'Amylase is found in saliva and pancreatic juice. It hydrolyses starch into the disaccharide maltose.', difficulty: 1 },

    // Biology - Respiration
    { id: 'q_31', paperId: 'pap_18', subjectId: 'sub_bio', topicId: 't_bio_3', text: 'Write the word equation for aerobic respiration.', type: 'short', answer: 'glucose + oxygen → carbon dioxide + water (+ energy)', explanation: 'Aerobic respiration in mitochondria releases energy stored in glucose using oxygen.', difficulty: 1 },
    { id: 'q_32', paperId: 'pap_19', subjectId: 'sub_bio', topicId: 't_bio_3', text: 'Explain why the walls of arteries are thicker than those of veins.', type: 'short', answer: 'Arteries carry blood at high pressure from the heart, so thick muscular and elastic walls are needed to withstand and recoil with the pressure surges.', explanation: 'Veins carry low-pressure blood back to the heart and rely on valves and skeletal muscle pumping rather than thick walls.', difficulty: 2 },

    // Biology - Inheritance
    { id: 'q_33', paperId: 'pap_19', subjectId: 'sub_bio', topicId: 't_bio_4', text: 'In a monohybrid cross between two heterozygous parents (Bb × Bb), what is the expected phenotypic ratio?', type: 'short', answer: '3 dominant : 1 recessive', explanation: 'Punnett: BB, Bb, Bb, bb → 3 with dominant phenotype, 1 with recessive.', difficulty: 2 },

    // Biology - Ecology
    { id: 'q_34', paperId: 'pap_20', subjectId: 'sub_bio', topicId: 't_bio_5', text: 'Describe one way humans contribute to global warming.', type: 'short', answer: 'Burning fossil fuels (coal, oil, gas) for energy releases carbon dioxide, an enhanced greenhouse gas, into the atmosphere.', explanation: 'Other examples: deforestation reduces CO₂ uptake; livestock farming releases methane.', difficulty: 1 },
  ];

  // Quizzes (assigned to classes)
  const QUIZZES = [
    { id: 'qz_1', title: 'Electricity Diagnostic', subjectId: 'sub_phy', topicIds: ['t_phy_4'], questionIds: ['q_7', 'q_8', 'q_9', 'q_10'], createdBy: 'tch_1', classId: 'cls_10a', dueDate: '2026-05-08', createdAt: '2026-04-25T10:00:00Z' },
    { id: 'qz_2', title: 'Forces & Motion Practice', subjectId: 'sub_phy', topicIds: ['t_phy_1'], questionIds: ['q_1', 'q_2', 'q_3'], createdBy: 'tch_1', classId: 'cls_10a', dueDate: '2026-05-05', createdAt: '2026-04-22T08:30:00Z' },
    { id: 'qz_3', title: 'Algebra Refresher', subjectId: 'sub_math', topicIds: ['t_math_1'], questionIds: ['q_14', 'q_15', 'q_16'], createdBy: 'tch_3', classId: 'cls_10a', dueDate: '2026-05-06', createdAt: '2026-04-23T09:10:00Z' },
    { id: 'qz_4', title: 'Stoichiometry Mock', subjectId: 'sub_chem', topicIds: ['t_chem_3'], questionIds: ['q_23', 'q_24'], createdBy: 'tch_5', classId: 'cls_10a', dueDate: '2026-05-10', createdAt: '2026-04-28T11:00:00Z' },
    { id: 'qz_5', title: 'Cells & Transport Quiz', subjectId: 'sub_bio', topicIds: ['t_bio_1'], questionIds: ['q_28', 'q_29'], createdBy: 'tch_6', classId: 'cls_10a', dueDate: '2026-05-04', createdAt: '2026-04-20T14:00:00Z' },
    { id: 'qz_6', title: 'Waves Topic Test', subjectId: 'sub_phy', topicIds: ['t_phy_3'], questionIds: ['q_5', 'q_6'], createdBy: 'tch_2', classId: 'cls_11a', dueDate: '2026-05-12', createdAt: '2026-04-26T10:30:00Z' },
  ];

  // Generate realistic attempts: most students attempt 2-4 quizzes with a normal-ish score distribution
  const ATTEMPTS = [];
  let attemptIdCounter = 1;
  STUDENTS.forEach((student) => {
    const studentClassQuizzes = QUIZZES.filter((q) => q.classId === student.classId);
    studentClassQuizzes.forEach((quiz) => {
      // ~75% chance of having attempted
      if (Math.random() > 0.25) {
        const baseSkill = 0.55 + (((student.id.charCodeAt(student.id.length - 1) % 7) / 10) - 0.2);
        const answers = quiz.questionIds.map((qid) => {
          const noise = (Math.random() - 0.5) * 0.4;
          const correct = Math.random() < (baseSkill + noise);
          const q = QUESTIONS.find((qq) => qq.id === qid);
          return {
            questionId: qid,
            given: correct ? (q ? q.answer : '') : 'wrong-answer',
            correct,
          };
        });
        const score = answers.filter((a) => a.correct).length;
        const total = answers.length;
        const completedDays = Math.floor(Math.random() * 14) + 1;
        ATTEMPTS.push({
          id: `att_${attemptIdCounter++}`,
          quizId: quiz.id,
          studentId: student.id,
          answers,
          score,
          total,
          percent: Math.round((score / total) * 100),
          completedAt: new Date(Date.now() - completedDays * 86400000).toISOString(),
          durationSec: 300 + Math.floor(Math.random() * 600),
        });
      }
    });
  });

  // Homeworks
  const HOMEWORKS = [
    { id: 'hw_1', title: 'Electricity Worksheet 4', subjectId: 'sub_phy', topicIds: ['t_phy_4'], questionIds: ['q_7', 'q_8'], assignedBy: 'tch_1', classId: 'cls_10a', dueDate: '2026-05-07', assignedAt: '2026-04-29T09:00:00Z', submissionType: 'online' },
    { id: 'hw_2', title: 'Algebra Practice Set', subjectId: 'sub_math', topicIds: ['t_math_1'], questionIds: ['q_14', 'q_15', 'q_16'], assignedBy: 'tch_3', classId: 'cls_10a', dueDate: '2026-05-06', assignedAt: '2026-04-28T15:00:00Z', submissionType: 'online' },
    { id: 'hw_3', title: 'Acids & Bases Reading', subjectId: 'sub_chem', topicIds: ['t_chem_4'], questionIds: ['q_25'], assignedBy: 'tch_5', classId: 'cls_10a', dueDate: '2026-05-09', assignedAt: '2026-04-30T10:00:00Z', submissionType: 'written' },
    { id: 'hw_4', title: 'Cell Diagram Labeling', subjectId: 'sub_bio', topicIds: ['t_bio_1'], questionIds: ['q_28'], assignedBy: 'tch_6', classId: 'cls_10b', dueDate: '2026-05-04', assignedAt: '2026-04-27T13:00:00Z', submissionType: 'written' },
  ];

  // Alerts (system-generated)
  const ALERTS = [
    { id: 'al_2', severity: 'medium', message: 'Class 10B average dropped 8% in Mathematics this week.', target: { classId: 'cls_10b', subjectId: 'sub_math', teacherId: 'tch_4' }, createdAt: '2026-04-29T16:00:00Z', forRole: 'teacher' },
    { id: 'al_3', severity: 'low', message: 'Possible focus pattern detected: Rida Sajid showed inconsistent answer timing across 3 quizzes.', target: { studentId: 'stu_30' }, createdAt: '2026-04-28T11:30:00Z', forRole: 'teacher' },
    { id: 'al_4', severity: 'medium', message: 'Syllabus coverage for Chemistry is 12% behind schedule for term-end exam.', target: { subjectId: 'sub_chem' }, createdAt: '2026-04-27T09:00:00Z', forRole: 'admin' },
    { id: 'al_5', severity: 'high', message: 'Ms. Hina Qureshi\'s class average is 14% below cohort average — consider mentoring or workload review.', target: { teacherId: 'tch_4' }, createdAt: '2026-04-26T10:00:00Z', forRole: 'admin' },
  ];

  // Re-teach triggers — fired when >60% of a cohort fails a micro-quiz on a topic
  const RETEACH_TRIGGERS = [
    {
      id: 'rt_1',
      teacherId: 'tch_1',
      subjectId: 'sub_phy',
      topicId: 't_phy_4',
      classId: 'cls_10a',
      microConcepts: ['Static charge build-up', 'Charging by induction', 'Earthing'],
      cohortSize: 28,
      failedCount: 18,
      threshold: 60,
      triggeredAt: '2026-05-01T07:30:00Z',
      status: 'pending',
      suggestedAgenda: [
        { type: 'mini-lesson', title: '15-min recap on charge transfer & induction', durationMin: 15 },
        { type: 'slides', title: 'Auto-generated slide deck (8 slides)', durationMin: 5 },
        { type: 'practice', title: '6 targeted practice items at Difficulty 2-3', durationMin: 12 },
        { type: 'check', title: 'Exit ticket: 3 questions to confirm mastery', durationMin: 5 },
      ],
    },
    {
      id: 'rt_2',
      teacherId: 'tch_3',
      subjectId: 'sub_math',
      topicId: 't_math_2',
      classId: 'cls_10b',
      microConcepts: ['Sine rule application', 'Identifying obtuse angles in triangles'],
      cohortSize: 26,
      failedCount: 17,
      threshold: 60,
      triggeredAt: '2026-04-30T15:10:00Z',
      status: 'pending',
      suggestedAgenda: [
        { type: 'mini-lesson', title: '10-min refresh on sine rule with worked examples', durationMin: 10 },
        { type: 'slides', title: 'Auto-generated slide deck (6 slides)', durationMin: 5 },
        { type: 'practice', title: '5 progressive practice items', durationMin: 12 },
      ],
    },
  ];

  window.SEED_DATA = {
    school: SCHOOL,
    subjects: SUBJECTS,
    classes: CLASSES,
    admins: ADMINS,
    teachers: TEACHERS,
    students: STUDENTS,
    papers: PAPERS,
    questions: QUESTIONS,
    quizzes: QUIZZES,
    attempts: ATTEMPTS,
    homeworks: HOMEWORKS,
    homeworkSubmissions: [],
    alerts: ALERTS,
    reteachTriggers: RETEACH_TRIGGERS,
    // Convenience: identify "current logged-in" mock user per role
    currentUser: {
      student: 'stu_1',     // Ahmed Khan, Grade 10A
      teacher: 'tch_1',     // Mr. Imran Hussain, Physics
      admin: 'adm_1',       // Dr. Sana Tariq, Principal
    },
  };
})();
