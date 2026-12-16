// Question format:
//   q       – question text
//   correct – the correct option
//   wrong   – three distractors
//   explain – shown after answering
//   menti   – true if the question comes from the in-lecture Mentimeter quiz
// Options are shuffled at runtime, so avoid "all/none of the above".

export default {
  id: 'introduction',
  lecture: 1,
  title: 'Introduction',
  subtitle: 'Security goals, adversaries & principles',
  questions: [
    {
      q: 'What does the "A" in "CIA" stand for?',
      correct: 'Availability',
      wrong: ['Authentication', 'Anonymity', 'Access Control'],
      explain: 'CIA = Confidentiality, Integrity, Availability, the three main security goals.',
      menti: true,
    },
    {
      q: 'Allowlisting follows which security principle?',
      correct: 'Fail-safe defaults',
      wrong: ['Complete mediation', 'Least privilege', 'Economy of mechanism'],
      explain: 'With an allowlist, everything not explicitly permitted is denied. The default state is the secure one.',
      menti: true,
    },
    {
      q: 'According to the Danish Resilience Agency (SAMSIK), which cyber threat against Denmark is assessed as the LOWEST?',
      correct: 'Cyber terrorism',
      wrong: ['Cyber activism', 'Cyber espionage', 'Cyber crime'],
      explain: 'Cyber terrorism is assessed as NONE. Espionage and crime are VERY HIGH, and activism is HIGH.',
      menti: true,
    },
    {
      q: 'What is the sole assumption one should ideally rely on in security?',
      correct: 'Maths (e.g. hardness of cryptographic problems)',
      wrong: ['Honesty of people', 'Correctness of hardware', 'Correctness of software'],
      explain: 'Every assumption is a potential vulnerability. People, hardware and software can all fail or be subverted. Well-studied mathematical hardness is the most robust foundation.',
      menti: true,
    },
    {
      q: 'Kerckhoffs\'s principle is another name for which security principle?',
      correct: 'Open design',
      wrong: ['Economy of mechanism', 'Minimum exposure', 'Complete mediation'],
      explain: 'Open design: the security of a system should not depend on the secrecy of its mechanisms. Assume the adversary knows the system (Shannon).',
    },
    {
      q: '"Keep it simple, because complex designs yield complex failure analysis" describes which principle?',
      correct: 'Economy of mechanism',
      wrong: ['Psychological acceptability', 'Least privilege', 'Fail-safe defaults'],
      explain: 'Economy of mechanism (simplicity) is a general engineering principle: simpler designs are easier to analyse and get right.',
    },
    {
      q: '"If you don\'t need it, turn it off" best describes which principle?',
      correct: 'Minimum exposure',
      wrong: ['Open design', 'Complete mediation', 'No single point of failure'],
      explain: 'Minimum exposure means minimising the attack surface: fewer external interfaces, less information, shorter windows of opportunity.',
    },
    {
      q: 'A presentation program that does not run as root is an example of:',
      correct: 'Least privilege',
      wrong: ['Fail-safe defaults', 'Minimum exposure', 'Separation of duties'],
      explain: 'Least privilege: every component should run with the smallest set of privileges it needs.',
    },
    {
      q: 'The connection to the authentication server is lost. Following fail-safe defaults, the system should:',
      correct: 'Deny everyone access until the server is back',
      wrong: [
        'Let everyone in until the server is back',
        'Let in only users who logged in recently',
        'Switch to a backup password stored on the client',
      ],
      explain: 'Fail-safe defaults: start in, and return to, a secure state when something fails.',
    },
    {
      q: 'OS file permissions can be bypassed by reading the physical disk directly. Which principle is violated?',
      correct: 'Complete mediation',
      wrong: ['Open design', 'Economy of mechanism', 'Psychological acceptability'],
      explain: 'Complete mediation: every access to every object must be checked. The Maginot line is the classic analogy: strong walls that do not cover all paths. Disk encryption fixes this case.',
    },
    {
      q: 'Separation of duties is a key technique for which principle?',
      correct: 'No single point of failure (defence in depth)',
      wrong: ['Least privilege', 'Minimum exposure', 'Open design'],
      explain: 'Build redundant mechanisms so that one failure (or one corrupt insider) is not enough to break security.',
    },
    {
      q: 'A password policy requires 16+ characters, all character classes, a change every 3 months and no copy-paste. Users start writing passwords on post-its. Which principle was neglected?',
      correct: 'Psychological acceptability',
      wrong: ['Complete mediation', 'Fail-safe defaults', 'Open design'],
      explain: 'Security mechanisms that are too hard to use make users work around them. Design usable security that helps users make the right choice.',
    },
    {
      q: 'Eavesdropping and man-in-the-middle attacks primarily threaten:',
      correct: 'Confidentiality',
      wrong: ['Availability', 'Accountability', 'Non-repudiation'],
      explain: 'Confidentiality means preventing unauthorised access to information.',
    },
    {
      q: 'Masquerading, message tampering and replaying are attacks on:',
      correct: 'Integrity',
      wrong: ['Confidentiality', 'Availability', 'Privacy'],
      explain: 'Integrity means preventing unauthorised altering of information (including its origin and freshness).',
    },
    {
      q: 'In 1586 Thomas Phelippes intercepted and decrypted a letter in the Babington plot, then added a forged postscript. The forged postscript is an attack on:',
      correct: 'Integrity',
      wrong: ['Availability', 'Confidentiality', 'Anonymity'],
      explain: 'Decrypting the letter broke confidentiality, but adding text to it is tampering, which breaks integrity.',
    },
    {
      q: 'The 2018 Gatwick drone disruption, which cost easyJet nearly $20 million, is an example of an attack on:',
      correct: 'Availability',
      wrong: ['Integrity', 'Confidentiality', 'Authentication'],
      explain: 'Like (D)DoS attacks, it prevented authorised use of a system (the airport).',
    },
    {
      q: 'Why is security described as "impossibly hard"?',
      correct: 'The defender must stop all attacks, while the adversary only needs one that works',
      wrong: [
        'Cryptography is mathematically unproven',
        'Attackers always have more computing power than defenders',
        'Security standards change every year',
      ],
      explain: 'This asymmetry is why there is no perfect security. Security is instead measured in the resources the adversary needs.',
    },
    {
      q: 'In this course, security is measured in terms of:',
      correct: 'The resources required of the adversary',
      wrong: [
        'The number of security mechanisms deployed',
        'The number of known vulnerabilities',
        'The length of the passwords used',
      ],
      explain: 'Since perfect security does not exist, a system is "more secure" when an attack costs the adversary more time, money or capability.',
    },
    {
      q: 'Each technical or non-technical security assumption should be regarded as:',
      correct: 'A potential vulnerability',
      wrong: ['A security guarantee', 'A security goal', 'An irrelevant detail'],
      explain: 'Stuxnet showed how an assumed technical boundary (an air gap) can fail. Keep assumptions as few as possible.',
    },
    {
      q: 'Stuxnet is used in the lecture to illustrate that:',
      correct: 'A technical boundary assumed to be secure can fail',
      wrong: [
        'Strong passwords prevent state-sponsored attacks',
        'Cyber terrorism is the biggest threat to Denmark',
        'Open-source software is always vulnerable',
      ],
      explain: 'Stuxnet reached air-gapped industrial systems, showing that an "isolated network" assumption is a potential vulnerability.',
    },
    {
      q: 'Which adversaries does SAMSIK name as regularly carrying out cyber espionage against Denmark?',
      correct: 'State actors, in particular Russia and China',
      wrong: [
        'Hacktivist groups protesting climate policy',
        'Militant extremist groups',
        'Script kiddies looking for fame',
      ],
      explain: 'The cyber espionage threat is VERY HIGH, driven by states seeking foreign, security and defence policy information.',
    },
    {
      q: 'Pro-Russian hacktivists target Danish organisations mostly with which kind of attack?',
      correct: 'DDoS attacks',
      wrong: ['Ransomware', 'Cryptojacking', 'Supply-chain backdoors'],
      explain: 'The threat of cyber activism is HIGH. It mainly means DDoS attacks, and sometimes attempts to manipulate operational technology (e.g. a water utility in 2024).',
    },
    {
      q: 'The course\'s "wrapping up" advice is to design systems with:',
      correct: 'As few assumptions and as many goals and principles as possible',
      wrong: [
        'As many assumptions as needed to simplify the design',
        'Only the CIA goals and no other principles',
        'A single strong principle applied everywhere',
      ],
      explain: 'Adversary: assume a state-sponsored one. Assumptions: as few as possible. Goals and principles: as many as possible.',
    },
  ],
}
