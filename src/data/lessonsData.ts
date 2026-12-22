export interface LessonModule {
  id: number;
  title: string;
  subtitle: string;
  concept: string;
  realLifeExample: string;
  visualType: 'sharing' | 'multiplication' | 'tables' | 'tricks' | 'short' | 'long' | 'remainder' | 'decimal' | 'fraction' | 'mental';
  steps: string[];
  easyTrick: string;
  practiceQuestion: {
    prompt: string;
    options: string[];
    answer: string;
    explanation: string;
  };
}

export const lessonsData: LessonModule[] = [
  {
    id: 1,
    title: 'Module 1: What Is Division?',
    subtitle: 'Division means equal sharing',
    concept:
      'Division (÷) is splitting a total number into equal groups so everyone gets the exact same amount. Every division problem has 4 parts: Dividend (the total you start with), Divisor (how many groups you split into), Quotient (how many each group gets), and Remainder (any leftover).',
    realLifeExample:
      'You have 12 chocolates and 3 friends. If you share them equally, each friend gets 4 chocolates. Here: 12 is the Dividend, 3 is the Divisor, 4 is the Quotient, and 0 is the Remainder.',
    visualType: 'sharing',
    steps: [
      'Count the total items you want to share (Dividend = 12).',
      'Count how many equal groups or people you are sharing with (Divisor = 3).',
      'Give 1 item to each group, one round at a time, until you run out.',
      'Count how many items each group has at the end: 4 chocolates each! So 12 ÷ 3 = 4.',
    ],
    easyTrick:
      'Always picture real objects like chocolates, apples, or pencils being handed out one by one!',
    practiceQuestion: {
      prompt: 'If 20 apples are shared equally among 4 baskets, how many apples go in each basket?',
      options: ['4', '5', '6', '10'],
      answer: '5',
      explanation: '20 ÷ 4 = 5. Each of the 4 baskets gets 5 apples (5 + 5 + 5 + 5 = 20).',
    },
  },
  {
    id: 2,
    title: 'Module 2: Division Using Multiplication',
    subtitle: 'Multiplication and division are best friends',
    concept:
      'Division is simply the reverse of multiplication! If you know that 5 × 4 = 20, you automatically know two division facts: 20 ÷ 5 = 4 and 20 ÷ 4 = 5.',
    realLifeExample:
      'If 5 rows of chairs have 4 chairs each, there are 20 chairs in total. If you need to arrange 20 chairs into 5 equal rows, you already know each row has 4 chairs.',
    visualType: 'multiplication',
    steps: [
      'Look at the division problem: 20 ÷ 5 = ?',
      'Flip it into a multiplication question: 5 × ? = 20.',
      'Count by 5s: 5, 10, 15, 20. That took 4 steps!',
      'So 5 × 4 = 20, which means 20 ÷ 5 = 4.',
    ],
    easyTrick:
      'Whenever you see A ÷ B, just ask yourself: "B times what number equals A?"',
    practiceQuestion: {
      prompt: 'Since 6 × 7 = 42, what is 42 ÷ 6?',
      options: ['6', '7', '8', '12'],
      answer: '7',
      explanation: 'Because 6 × 7 = 42, dividing 42 by 6 gives the other factor: 7.',
    },
  },
  {
    id: 3,
    title: 'Module 3: Division Tables (1–20)',
    subtitle: 'Build speed with core division facts',
    concept:
      'Division tables show all the exact ways a number can be divided evenly. Learning tables from 1 to 20 helps you recognize answers instantly without counting.',
    realLifeExample:
      'A dozen eggs has 12 eggs. You can pack 12 eggs into 2 boxes of 6, 3 boxes of 4, 4 boxes of 3, or 6 boxes of 2!',
    visualType: 'tables',
    steps: [
      'Pick a number, like 12.',
      'Check which numbers divide 12 evenly: 1, 2, 3, 4, 6, and 12.',
      'Read them aloud: 12 ÷ 1 = 12, 12 ÷ 2 = 6, 12 ÷ 3 = 4, 12 ÷ 4 = 3, 12 ÷ 6 = 2, 12 ÷ 12 = 1.',
      'Practice with our Interactive Division Tables page to hear and quiz yourself!',
    ],
    easyTrick:
      'Any number divided by 1 is itself (12 ÷ 1 = 12), and any number divided by itself is 1 (12 ÷ 12 = 1).',
    practiceQuestion: {
      prompt: 'What is 18 ÷ 3?',
      options: ['4', '5', '6', '9'],
      answer: '6',
      explanation: '3 × 6 = 18, so 18 ÷ 3 = 6.',
    },
  },
  {
    id: 4,
    title: 'Module 4: Easy Division Tricks',
    subtitle: 'Mental shortcuts for 2, 4, 5, 8, 9, 10, 11, 25, 50, 100',
    concept:
      'You do not need a calculator to divide by common numbers! By doubling, halving, or shifting decimal points, you can solve big divisions in your head in seconds.',
    realLifeExample:
      'Want to split a \$35 bill among 5 friends? Instead of 35 ÷ 5, double 35 to 70 and drop the 0: \$7 each!',
    visualType: 'tricks',
    steps: [
      'To divide by 2: cut the number in half.',
      'To divide by 4: cut in half twice (÷ 2, then ÷ 2).',
      'To divide by 5: multiply by 2, then divide by 10.',
      'To divide by 10 or 100: shift the decimal point 1 or 2 places left.',
    ],
    easyTrick:
      'Dividing by 25? Multiply by 4 and divide by 100! Example: 200 ÷ 25 → 200 × 4 = 800 → 800 ÷ 100 = 8.',
    practiceQuestion: {
      prompt: 'Using the ÷ 5 trick (× 2, then ÷ 10), what is 45 ÷ 5?',
      options: ['7', '8', '9', '10'],
      answer: '9',
      explanation: '45 × 2 = 90. Then 90 ÷ 10 = 9!',
    },
  },
  {
    id: 5,
    title: 'Module 5: Short Division',
    subtitle: 'Divide digit by digit from left to right',
    concept:
      'Short division is a fast written method for dividing larger numbers by a 1-digit number. You work from left to right, one digit at a time.',
    realLifeExample:
      'Sharing 84 stickers equally among 4 students: first share the 8 tens (2 tens each), then share the 4 ones (1 one each) = 21 stickers each.',
    visualType: 'short',
    steps: [
      'Write 84 ÷ 4.',
      'Start with the left digit (8): 8 ÷ 4 = 2. Write 2.',
      'Move to the next digit (4): 4 ÷ 4 = 1. Write 1.',
      'Put the digits together: 21! So 84 ÷ 4 = 21.',
    ],
    easyTrick:
      'If a digit is smaller than the divisor, carry it over to join the next digit!',
    practiceQuestion: {
      prompt: 'Using short division, what is 96 ÷ 3?',
      options: ['22', '31', '32', '33'],
      answer: '32',
      explanation: '9 ÷ 3 = 3, and 6 ÷ 3 = 2. Together that makes 32!',
    },
  },
  {
    id: 6,
    title: 'Module 6: Long Division',
    subtitle: 'The 5-step method: Divide, Multiply, Subtract, Bring Down, Repeat',
    concept:
      'Long division helps you divide any big number step by step. Just remember the 5-step rhythm: 1. Divide, 2. Multiply, 3. Subtract, 4. Bring down, 5. Repeat.',
    realLifeExample:
      '144 books need to be packed into 12 boxes. Using long division: 14 ÷ 12 = 1 (remainder 2), bring down 4 to get 24, and 24 ÷ 12 = 2. Answer: 12 books per box.',
    visualType: 'long',
    steps: [
      'Divide: How many times does 12 fit into 14? 1 time.',
      'Multiply: 1 × 12 = 12.',
      'Subtract: 14 − 12 = 2.',
      'Bring Down: Bring down the 4 to make 24.',
      'Repeat: 24 ÷ 12 = 2, 2 × 12 = 24, 24 − 24 = 0. Final answer: 12.',
    ],
    easyTrick:
      'Remember "Does McDonald’s Sell Burgers Raw?" → Divide, Multiply, Subtract, Bring down, Repeat!',
    practiceQuestion: {
      prompt: 'In 144 ÷ 12, after 14 − 12 = 2 and bringing down 4, what number do you divide by 12?',
      options: ['14', '20', '24', '42'],
      answer: '24',
      explanation: 'Bringing down the 4 next to the remainder 2 forms 24. Then 24 ÷ 12 = 2.',
    },
  },
  {
    id: 7,
    title: 'Module 7: Division with Remainders',
    subtitle: 'What happens when items do not share evenly',
    concept:
      'Sometimes a number cannot be divided into equal groups without something left over. That leftover amount is called the Remainder (R).',
    realLifeExample:
      'You have 17 candies and 5 friends. Each friend gets 3 candies (5 × 3 = 15), and there are 2 candies left over: 17 ÷ 5 = 3 remainder 2.',
    visualType: 'remainder',
    steps: [
      'Find the largest multiple of 5 that is ≤ 17: 5 × 3 = 15.',
      'Each of the 5 friends gets 3 candies.',
      'Subtract to find the leftover: 17 − 15 = 2.',
      'Write the answer as 3 R 2 (3 remainder 2).',
    ],
    easyTrick:
      'The remainder must ALWAYS be smaller than the divisor. If it is bigger, you can share at least one more round!',
    practiceQuestion: {
      prompt: 'What is 19 ÷ 4?',
      options: ['4 R 2', '4 R 3', '5 R 1', '3 R 7'],
      answer: '4 R 3',
      explanation: '4 × 4 = 16, and 19 − 16 = 3. So 19 ÷ 4 = 4 remainder 3.',
    },
  },
  {
    id: 8,
    title: 'Module 8: Decimal Division',
    subtitle: 'Dividing decimals and powers of 10',
    concept:
      'Decimals let us share remainders even further! Dividing by 10, 100, or 1000 simply shifts the decimal point to the left.',
    realLifeExample:
      'A 4.5-meter ribbon cut into 3 equal pieces gives 1.5 meters per piece (4.5 ÷ 3 = 1.5).',
    visualType: 'decimal',
    steps: [
      'To divide 4.5 by 3, ignore the decimal point first: 45 ÷ 3 = 15.',
      'Place the decimal point directly above where it was in 4.5 → 1.5.',
      'To divide by 10: move the decimal 1 place left (45 ÷ 10 = 4.5).',
      'To divide by 100: move the decimal 2 places left (45 ÷ 100 = 0.45).',
    ],
    easyTrick:
      'Count the zeros in 10, 100, or 1000—that tells you how many places to jump the decimal point left!',
    practiceQuestion: {
      prompt: 'What is 36.5 ÷ 10?',
      options: ['365', '3.65', '0.365', '3.065'],
      answer: '3.65',
      explanation: 'Dividing by 10 moves the decimal point 1 place to the left: 36.5 → 3.65.',
    },
  },
  {
    id: 9,
    title: 'Module 9: Fraction Division',
    subtitle: 'Keep, Change, Flip made crystal clear',
    concept:
      'Dividing by a fraction asks: "How many of this fraction fit inside the first number?" For example, 1/2 ÷ 1/4 asks how many quarters fit inside a half. Two quarters make a half, so 1/2 ÷ 1/4 = 2!',
    realLifeExample:
      'You have half a pizza (1/2) and want to cut it into quarter-sized slices (1/4). You get 2 slices!',
    visualType: 'fraction',
    steps: [
      'KEEP the first fraction as it is: 1/2.',
      'CHANGE the division sign (÷) to multiplication (×).',
      'FLIP the second fraction upside down: 1/4 becomes 4/1.',
      'Multiply across: (1 × 4) / (2 × 1) = 4/2 = 2.',
    ],
    easyTrick:
      'Just remember KCF: Keep, Change, Flip!',
    practiceQuestion: {
      prompt: 'Using Keep, Change, Flip, what is 1/2 ÷ 1/6?',
      options: ['1/3', '2', '3', '6'],
      answer: '3',
      explanation: 'Keep 1/2, Change ÷ to ×, Flip 1/6 to 6/1. Then 1/2 × 6/1 = 6/2 = 3.',
    },
  },
  {
    id: 10,
    title: 'Module 10: Advanced Mental Division',
    subtitle: 'Break big numbers apart and estimate fast',
    concept:
      'You can divide large numbers mentally by breaking them into friendly chunks (number decomposition) or using divisibility rules.',
    realLifeExample:
      'To calculate 135 ÷ 5 in your head, break 135 into 100 + 35. Then 100 ÷ 5 = 20 and 35 ÷ 5 = 7. Add them: 20 + 7 = 27!',
    visualType: 'mental',
    steps: [
      'Break the dividend into easy multiples of the divisor (e.g., 135 = 100 + 35).',
      'Divide each chunk separately (100 ÷ 5 = 20, 35 ÷ 5 = 7).',
      'Add the results together (20 + 7 = 27).',
      'Use divisibility rules: even numbers divide by 2; numbers ending in 0 or 5 divide by 5.',
    ],
    easyTrick:
      'A number is divisible by 3 if the sum of its digits is divisible by 3 (e.g., 123 → 1+2+3 = 6, which divides by 3!).',
    practiceQuestion: {
      prompt: 'Break 168 into 160 + 8 to solve 168 ÷ 8 mentally:',
      options: ['18', '20', '21', '22'],
      answer: '21',
      explanation: '160 ÷ 8 = 20, and 8 ÷ 8 = 1. Adding them gives 20 + 1 = 21!',
    },
  },
];
