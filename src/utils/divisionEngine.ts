export interface LongDivisionStep {
  stepNumber: number;
  action: 'Divide' | 'Multiply' | 'Subtract' | 'Bring Down';
  description: string;
  currentValue: string;
  quotientDigit?: string;
  product?: string;
  remainder?: string;
}

export interface SmartTrick {
  name: string;
  description: string;
  steps: string[];
  isShortcut: boolean;
}

export interface DivisionSolution {
  valid: boolean;
  error?: string;
  isIntegerDivision: boolean;
  dividendStr: string;
  divisorStr: string;
  quotientStr: string;
  remainderStr: string;
  decimalResult: string;
  verification: string;
  teacherExplanation: string[];
  smartTrick: SmartTrick;
  easiestMethodReason: string;
  multiplicationMethod: string;
  mentalMethod: string;
  steps: LongDivisionStep[];
}

function isPureIntegerString(val: string): boolean {
  return /^-?\d+$/.test(val.trim());
}

function findSmartTrick(dividendStr: string, divisorStr: string, quotientStr: string, remainderStr: string, decimalResult: string): SmartTrick {
  const absDivisor = divisorStr.replace('-', '');
  const absDividend = dividendStr.replace('-', '');

  if (absDividend === '0') {
    return {
      name: 'Zero Divided by Any Number',
      description: 'Sharing 0 items among any number of groups always gives 0.',
      steps: [`0 ÷ ${divisorStr} = 0`],
      isShortcut: true,
    };
  }

  if (absDivisor === '1') {
    return {
      name: 'Divide by 1',
      description: 'Any number divided by 1 stays exactly the same.',
      steps: [`${dividendStr} ÷ 1 = ${dividendStr}`],
      isShortcut: true,
    };
  }

  if (absDividend === absDivisor) {
    return {
      name: 'Number Divided by Itself',
      description: 'Any non-zero number divided by itself equals 1 (or -1 if signs differ).',
      steps: [`${dividendStr} ÷ ${divisorStr} = ${decimalResult}`],
      isShortcut: true,
    };
  }

  if (absDivisor === '2') {
    return {
      name: 'Halving Method (÷ 2)',
      description: 'Dividing by 2 simply means cutting the number in half.',
      steps: [
        `Take ${dividendStr} and split it into 2 equal halves.`,
        `Half of ${dividendStr} is ${decimalResult}.`,
      ],
      isShortcut: true,
    };
  }

  if (absDivisor === '4') {
    const half = Number(dividendStr) / 2;
    return {
      name: 'Halve Twice Method (÷ 4)',
      description: 'To divide by 4, divide by 2 twice in a row.',
      steps: [
        `First half: ${dividendStr} ÷ 2 = ${Number.isFinite(half) ? half : '...'}`,
        `Second half: ${Number.isFinite(half) ? half : '...'} ÷ 2 = ${decimalResult}`,
      ],
      isShortcut: true,
    };
  }

  if (absDivisor === '8') {
    const h1 = Number(dividendStr) / 2;
    const h2 = h1 / 2;
    return {
      name: 'Halve Three Times (÷ 8)',
      description: 'Since 2 × 2 × 2 = 8, divide by 2 three times.',
      steps: [
        `1st half: ${dividendStr} ÷ 2 = ${Number.isFinite(h1) ? h1 : '...'}`,
        `2nd half: ÷ 2 = ${Number.isFinite(h2) ? h2 : '...'}`,
        `3rd half: ÷ 2 = ${decimalResult}`,
      ],
      isShortcut: true,
    };
  }

  if (absDivisor === '5') {
    const doubled = Number(dividendStr) * 2;
    return {
      name: 'Double & Divide by 10 (÷ 5)',
      description: 'Multiply by 2, then move the decimal point 1 place left.',
      steps: [
        `Double ${dividendStr}: ${dividendStr} × 2 = ${Number.isFinite(doubled) ? doubled : '...'}`,
        `Divide by 10: move decimal 1 place left → ${decimalResult}`,
      ],
      isShortcut: true,
    };
  }

  if (absDivisor === '10' || absDivisor === '100' || absDivisor === '1000') {
    const zeros = absDivisor.length - 1;
    return {
      name: `Decimal Shift (÷ ${absDivisor})`,
      description: `Move the decimal point ${zeros} place${zeros > 1 ? 's' : ''} to the left.`,
      steps: [
        `Count the zeros in ${absDivisor}: ${zeros} zero${zeros > 1 ? 's' : ''}.`,
        `Shift the decimal point ${zeros} place${zeros > 1 ? 's' : ''} left in ${dividendStr} → ${decimalResult}.`,
      ],
      isShortcut: true,
    };
  }

  if (absDivisor === '25') {
    const times4 = Number(dividendStr) * 4;
    return {
      name: 'Multiply by 4, Divide by 100 (÷ 25)',
      description: 'Since 25 × 4 = 100, multiply by 4 and shift decimal 2 places left.',
      steps: [
        `Multiply ${dividendStr} × 4 = ${Number.isFinite(times4) ? times4 : '...'}`,
        `Divide by 100 → ${decimalResult}`,
      ],
      isShortcut: true,
    };
  }

  if (absDivisor === '50') {
    const times2 = Number(dividendStr) * 2;
    return {
      name: 'Multiply by 2, Divide by 100 (÷ 50)',
      description: 'Since 50 × 2 = 100, double the number and shift decimal 2 places left.',
      steps: [
        `Multiply ${dividendStr} × 2 = ${Number.isFinite(times2) ? times2 : '...'}`,
        `Divide by 100 → ${decimalResult}`,
      ],
      isShortcut: true,
    };
  }

  return {
    name: 'Multiplication & Long Division',
    description: `No special base-10 shortcut applies to ÷ ${divisorStr}, so using multiplication facts or step-by-step long division is the clearest method.`,
    steps: [
      `Ask: What number × ${divisorStr} gets closest to ${dividendStr}?`,
      `${divisorStr} × ${quotientStr} = ${isPureIntegerString(dividendStr) && isPureIntegerString(divisorStr) ? (BigInt(divisorStr) * BigInt(quotientStr)).toString() : '...'}`,
      remainderStr !== '0' ? `Remainder left over: ${remainderStr}` : `Exact match with 0 remainder!`,
    ],
    isShortcut: false,
  };
}

export function solveDivisionInput(rawDividend: string, rawDivisor: string): DivisionSolution {
  const d1 = rawDividend.trim();
  const d2 = rawDivisor.trim();

  if (!d1 || !d2) {
    return {
      valid: false,
      error: 'Please enter both a Dividend (first number) and a Divisor (second number).',
      isIntegerDivision: false,
      dividendStr: d1,
      divisorStr: d2,
      quotientStr: '0',
      remainderStr: '0',
      decimalResult: '0',
      verification: '',
      teacherExplanation: [],
      smartTrick: { name: '', description: '', steps: [], isShortcut: false },
      easiestMethodReason: '',
      multiplicationMethod: '',
      mentalMethod: '',
      steps: [],
    };
  }

  const numDividend = Number(d1);
  const numDivisor = Number(d2);

  if (!Number.isFinite(numDividend) || !Number.isFinite(numDivisor)) {
    return {
      valid: false,
      error: 'Invalid number format. Please enter valid integers or decimals (e.g. 144, 12.5, -24).',
      isIntegerDivision: false,
      dividendStr: d1,
      divisorStr: d2,
      quotientStr: '0',
      remainderStr: '0',
      decimalResult: '0',
      verification: '',
      teacherExplanation: [],
      smartTrick: { name: '', description: '', steps: [], isShortcut: false },
      easiestMethodReason: '',
      multiplicationMethod: '',
      mentalMethod: '',
      steps: [],
    };
  }

  if (numDivisor === 0) {
    return {
      valid: false,
      error:
        'Division by zero is undefined! Imagine sharing items among 0 groups—there is nobody to receive them, so division by 0 is impossible.',
      isIntegerDivision: false,
      dividendStr: d1,
      divisorStr: d2,
      quotientStr: 'Undefined',
      remainderStr: '0',
      decimalResult: 'Undefined',
      verification: '0 × anything = 0 (can never equal a non-zero dividend)',
      teacherExplanation: [],
      smartTrick: { name: '', description: '', steps: [], isShortcut: false },
      easiestMethodReason: '',
      multiplicationMethod: '',
      mentalMethod: '',
      steps: [],
    };
  }

  const isInt = isPureIntegerString(d1) && isPureIntegerString(d2);
  let quotientStr = '';
  let remainderStr = '0';
  let decimalResult = '';
  let verification = '';
  const steps: LongDivisionStep[] = [];

  if (isInt) {
    const bigDividend = BigInt(d1);
    const bigDivisor = BigInt(d2);
    const bigQuotient = bigDividend / bigDivisor;
    const bigRemainder = bigDividend % bigDivisor;

    quotientStr = bigQuotient.toString();
    remainderStr = (bigRemainder < 0n ? -bigRemainder : bigRemainder).toString();

    const exact = numDividend / numDivisor;
    decimalResult = Number.isInteger(exact)
      ? bigQuotient.toString()
      : exact.toFixed(6).replace(/\.?0+$/, '');

    verification = `${d2} × ${quotientStr}${bigRemainder !== 0n ? ` + (${bigRemainder.toString()})` : ''} = ${d1}`;

    // Build BigInt-safe Long Division steps using absolute values
    const absDivStr = (bigDividend < 0n ? -bigDividend : bigDividend).toString();
    const absDivisor = bigDivisor < 0n ? -bigDivisor : bigDivisor;
    let current = 0n;
    let stepCount = 1;
    let started = false;

    for (let i = 0; i < absDivStr.length; i++) {
      const digit = BigInt(absDivStr[i]);
      current = current * 10n + digit;
      if (i > 0 && started) {
        steps.push({
          stepNumber: stepCount++,
          action: 'Bring Down',
          description: `Bring down ${absDivStr[i]} to make ${current.toString()}.`,
          currentValue: current.toString(),
        });
      }
      if (current < absDivisor && i < absDivStr.length - 1 && !started) {
        continue;
      }
      started = true;
      const qDigit = current / absDivisor;
      const prod = qDigit * absDivisor;
      const rem = current - prod;

      steps.push({
        stepNumber: stepCount++,
        action: 'Divide',
        description: `How many times does ${absDivisor.toString()} fit into ${current.toString()}? ${qDigit.toString()} time${qDigit === 1n ? '' : 's'}.`,
        currentValue: current.toString(),
        quotientDigit: qDigit.toString(),
      });
      steps.push({
        stepNumber: stepCount++,
        action: 'Multiply',
        description: `Multiply ${qDigit.toString()} × ${absDivisor.toString()} = ${prod.toString()}.`,
        currentValue: current.toString(),
        product: prod.toString(),
      });
      steps.push({
        stepNumber: stepCount++,
        action: 'Subtract',
        description: `Subtract ${current.toString()} − ${prod.toString()} = ${rem.toString()}.`,
        currentValue: current.toString(),
        remainder: rem.toString(),
      });
      current = rem;
    }
  } else {
    // Decimal division
    const exact = numDividend / numDivisor;
    decimalResult = exact.toFixed(6).replace(/\.?0+$/, '');
    quotientStr = decimalResult;
    remainderStr = '0';
    verification = `${d2} × ${decimalResult} ≈ ${d1}`;
  }

  const smartTrick = findSmartTrick(d1, d2, quotientStr, remainderStr, decimalResult);

  const teacherExplanation: string[] = isInt
    ? [
        `Step 1: Find how many times ${d2} goes into ${d1}.`,
        `Step 2: ${d2} × ${quotientStr} = ${(BigInt(d2) * BigInt(quotientStr)).toString()}.`,
        `Step 3: ${d1} − ${(BigInt(d2) * BigInt(quotientStr)).toString()} = ${(BigInt(d1) - BigInt(d2) * BigInt(quotientStr)).toString()}.`,
        remainderStr === '0'
          ? `Step 4: Therefore, ${d1} ÷ ${d2} = ${quotientStr}.`
          : `Step 4: Therefore, ${d1} ÷ ${d2} = ${quotientStr} with a remainder of ${remainderStr} (or ${decimalResult} as a decimal).`,
      ]
    : [
        `Step 1: We are dividing decimal numbers: ${d1} ÷ ${d2}.`,
        `Step 2: Shift decimal points if needed so the divisor (${d2}) is easy to work with.`,
        `Step 3: Divide carefully to get ${decimalResult}.`,
        `Step 4: Check by multiplying: ${d2} × ${decimalResult} = ${d1}.`,
      ];

  const easiestMethodReason = smartTrick.isShortcut
    ? `The "${smartTrick.name}" is easiest here because ${d2} has a direct mental shortcut!`
    : isInt && d1.replace('-', '').length <= 2
    ? 'The Multiplication Method is easiest here because the numbers are small enough to recall from times tables.'
    : 'Step-by-Step Long Division is the most reliable method for these numbers.';

  const multiplicationMethod = `Think: "${d2} × ? = ${d1}". Since ${d2} × ${quotientStr} = ${
    isInt ? (BigInt(d2) * BigInt(quotientStr)).toString() : d1
  }${remainderStr !== '0' ? ` (plus ${remainderStr} left over)` : ''}, the answer is ${quotientStr}${
    remainderStr !== '0' ? ` R ${remainderStr}` : ''
  }.`;

  const mentalMethod = isInt
    ? `Break ${d1} into friendly multiples of ${d2} if needed, divide each part, and add the results together.`
    : `Estimate first: round ${d1} and ${d2} to nearby whole numbers to check that ${decimalResult} makes sense.`;

  return {
    valid: true,
    isIntegerDivision: isInt,
    dividendStr: d1,
    divisorStr: d2,
    quotientStr,
    remainderStr,
    decimalResult,
    verification,
    teacherExplanation,
    smartTrick,
    easiestMethodReason,
    multiplicationMethod,
    mentalMethod,
    steps,
  };
}

// Keep backward-compatible PracticeQuestion & generators
export interface PracticeQuestion {
  id: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  type: 'mcq' | 'input';
  prompt: string;
  options?: string[];
  answer: string;
  hint: string;
  explanation: string;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generatePracticeQuestion(level: 'beginner' | 'intermediate' | 'advanced'): PracticeQuestion {
  const id = Math.random().toString(36).slice(2, 9);
  const isMcq = Math.random() > 0.35;

  if (level === 'beginner') {
    const divisor = Math.floor(Math.random() * 8) + 2;
    const quotient = Math.floor(Math.random() * 9) + 1;
    const dividend = divisor * quotient;
    const prompt = `What is ${dividend} ÷ ${divisor}?`;
    const answer = quotient.toString();
    const distractors = new Set<string>([answer]);
    while (distractors.size < 4) {
      const offset = Math.floor(Math.random() * 5) - 2;
      const cand = Math.max(1, quotient + offset);
      distractors.add(cand.toString());
    }
    return {
      id,
      level,
      type: isMcq ? 'mcq' : 'input',
      prompt,
      options: isMcq ? shuffle(Array.from(distractors)) : undefined,
      answer,
      hint: `Think of multiplication: ${divisor} × ? = ${dividend}`,
      explanation: `Because ${divisor} × ${quotient} = ${dividend}, dividing ${dividend} by ${divisor} gives ${quotient}.`,
    };
  }

  if (level === 'intermediate') {
    const withRemainder = Math.random() > 0.5;
    if (withRemainder) {
      const divisor = Math.floor(Math.random() * 8) + 3;
      const quotient = Math.floor(Math.random() * 12) + 4;
      const remainder = Math.floor(Math.random() * (divisor - 1)) + 1;
      const dividend = divisor * quotient + remainder;
      const answer = `${quotient} R ${remainder}`;
      const distractors = new Set<string>([answer]);
      while (distractors.size < 4) {
        const qOff = Math.max(1, quotient + (Math.floor(Math.random() * 3) - 1));
        const rOff = Math.max(1, (remainder + Math.floor(Math.random() * 3)) % divisor || 1);
        distractors.add(`${qOff} R ${rOff}`);
      }
      return {
        id,
        level,
        type: 'mcq',
        prompt: `Divide with remainder: ${dividend} ÷ ${divisor}`,
        options: shuffle(Array.from(distractors)),
        answer,
        hint: `Find the largest multiple of ${divisor} that is less than or equal to ${dividend}.`,
        explanation: `${divisor} × ${quotient} = ${divisor * quotient}. Subtracting from ${dividend} leaves ${remainder}, so the answer is ${quotient} R ${remainder}.`,
      };
    } else {
      const divisor = Math.floor(Math.random() * 11) + 4;
      const quotient = Math.floor(Math.random() * 20) + 10;
      const dividend = divisor * quotient;
      const answer = quotient.toString();
      const distractors = new Set<string>([answer]);
      while (distractors.size < 4) {
        distractors.add(Math.max(2, quotient + Math.floor(Math.random() * 7) - 3).toString());
      }
      return {
        id,
        level,
        type: isMcq ? 'mcq' : 'input',
        prompt: `What is ${dividend} ÷ ${divisor}?`,
        options: isMcq ? shuffle(Array.from(distractors)) : undefined,
        answer,
        hint: `Break ${dividend} into ${divisor * 10} + ${dividend - divisor * 10} and divide each part by ${divisor}.`,
        explanation: `${divisor} × ${quotient} = ${dividend}, so ${dividend} ÷ ${divisor} = ${quotient}.`,
      };
    }
  }

  const mode = Math.floor(Math.random() * 3);
  if (mode === 0) {
    const base = Math.floor(Math.random() * 890) + 15;
    const divisor = Math.random() > 0.5 ? 10 : 100;
    const ans = (base / divisor).toString();
    const distractors = shuffle([
      ans,
      (base / (divisor === 10 ? 100 : 10)).toString(),
      (base * 10).toString(),
      (base / 2).toString(),
    ]);
    return {
      id,
      level,
      type: isMcq ? 'mcq' : 'input',
      prompt: `Calculate: ${base} ÷ ${divisor}`,
      options: isMcq ? Array.from(new Set(distractors)) : undefined,
      answer: ans,
      hint: `Dividing by ${divisor} moves the decimal point ${divisor === 10 ? '1 place' : '2 places'} to the left.`,
      explanation: `Moving the decimal point ${divisor === 10 ? '1 place' : '2 places'} left in ${base} gives ${ans}.`,
    };
  } else if (mode === 1) {
    const pairs = [
      { a: 2, b: 4, ans: '2' },
      { a: 2, b: 6, ans: '3' },
      { a: 3, b: 6, ans: '2' },
      { a: 4, b: 8, ans: '2' },
      { a: 2, b: 8, ans: '4' },
    ];
    const p = pairs[Math.floor(Math.random() * pairs.length)];
    return {
      id,
      level,
      type: isMcq ? 'mcq' : 'input',
      prompt: `Solve using Keep, Change, Flip: 1/${p.a} ÷ 1/${p.b}`,
      options: isMcq ? shuffle(['2', '3', '4', '1']) : undefined,
      answer: p.ans,
      hint: `Keep 1/${p.a}, Change ÷ to ×, and Flip 1/${p.b} to ${p.b}/1.`,
      explanation: `1/${p.a} × ${p.b}/1 = ${p.b}/${p.a} = ${p.ans}.`,
    };
  } else {
    const use25 = Math.random() > 0.5;
    const divisor = use25 ? 25 : 5;
    const quotient = Math.floor(Math.random() * 24) + 6;
    const dividend = divisor * quotient;
    const ans = quotient.toString();
    const distractors = new Set<string>([ans]);
    while (distractors.size < 4) {
      distractors.add(Math.max(2, quotient + Math.floor(Math.random() * 7) - 3).toString());
    }
    return {
      id,
      level,
      type: isMcq ? 'mcq' : 'input',
      prompt: `Use a mental trick: ${dividend} ÷ ${divisor}`,
      options: isMcq ? shuffle(Array.from(distractors)) : undefined,
      answer: ans,
      hint: use25
        ? `Multiply ${dividend} by 4, then divide by 100.`
        : `Multiply ${dividend} by 2, then divide by 10.`,
      explanation: use25
        ? `${dividend} × 4 = ${dividend * 4}. Dividing by 100 gives ${ans}.`
        : `${dividend} × 2 = ${dividend * 2}. Dividing by 10 gives ${ans}.`,
    };
  }
}

export function generateDailyChallenge(): PracticeQuestion[] {
  return [
    generatePracticeQuestion('beginner'),
    generatePracticeQuestion('beginner'),
    generatePracticeQuestion('beginner'),
    generatePracticeQuestion('intermediate'),
    generatePracticeQuestion('intermediate'),
    generatePracticeQuestion('intermediate'),
    generatePracticeQuestion('intermediate'),
    generatePracticeQuestion('advanced'),
    generatePracticeQuestion('advanced'),
    generatePracticeQuestion('advanced'),
  ];
}
