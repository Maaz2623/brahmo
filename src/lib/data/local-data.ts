import type {
  CourtFormat,
  KnowledgeNode,
  LegalMatter,
  LegalTemplate,
  SectionMapping,
} from "../types";

export const KNOWLEDGE_NODES: KnowledgeNode[] = [
  {
    id: "1",
    node_id: "C-001",
    node_type: "CONSTRAINT",
    title: "Bail argument sequence",
    content:
      "Standard bail argument sequence: cooperation with investigation first, then no flight risk, then no evidence tampering, then parity with co-accused.",
    practice_area: "criminal",
    tags: ["bail", "argument_sequence"],
  },
  {
    id: "2",
    node_id: "C-002",
    node_type: "CONSTRAINT",
    title: "Passport surrender undertaking",
    content:
      "For bail applications, always include undertaking to surrender passport if client has foreign travel history.",
    practice_area: "criminal",
    tags: ["bail", "passport"],
  },
  {
    id: "3",
    node_id: "C-003",
    node_type: "CONSTRAINT",
    title: "Avoid Section 482 bar argument",
    content:
      "NEVER argue 'Section 482 is not a bar on bail' as primary argument — Delhi HC judges find this patronizing.",
    practice_area: "criminal",
    tags: ["bail", "delhi"],
  },
  {
    id: "4",
    node_id: "C-004",
    node_type: "CONSTRAINT",
    title: "NDA compelled disclosure carve-out",
    content:
      "All NDAs must include carve-out for legally compelled disclosure per firm policy.",
    practice_area: "corporate",
    tags: ["nda", "contract"],
  },
  {
    id: "5",
    node_id: "C-005",
    node_type: "CONSTRAINT",
    title: "DV Act verification for divorce",
    content:
      "For divorce petitions, always verify whether client has filed DV Act complaint — impacts maintenance strategy.",
    practice_area: "family",
    tags: ["divorce", "dv_act"],
  },
  {
    id: "6",
    node_id: "AP-001",
    node_type: "ANTI_PATTERN",
    title: "Siddharth blanket citation",
    content:
      "Don't cite Siddharth v. State of UP (2021) 10 SCC 1 without distinguishing the facts — judges have started pushing back on blanket Siddharth citations in economic offence bail.",
    practice_area: "criminal",
    tags: ["bail", "citation"],
  },
  {
    id: "7",
    node_id: "AP-002",
    node_type: "ANTI_PATTERN",
    title: "Flight risk first in economic offence",
    content:
      "In economic offence bail, don't lead with 'no flight risk' — lead with 'cooperation with investigation' because courts view flight risk as less relevant when accused has cooperated.",
    practice_area: "criminal",
    tags: ["bail", "economic_offence"],
  },
  {
    id: "8",
    node_id: "AP-003",
    node_type: "ANTI_PATTERN",
    title: "Unlimited NDA indemnity",
    content:
      "Don't draft NDA with unlimited indemnity for Indian startups — investors flag this in DD. Cap at 1x contract value.",
    practice_area: "corporate",
    tags: ["nda", "indemnity"],
  },
  {
    id: "9",
    node_id: "AP-004",
    node_type: "ANTI_PATTERN",
    title: "RERA 18% interest claim",
    content:
      "In RERA complaints, don't claim 18% interest — RERA authorities consistently cap at SBI PLR + 2%.",
    practice_area: "property",
    tags: ["rera", "interest"],
  },
  {
    id: "10",
    node_id: "D-001",
    node_type: "DECISION",
    title: "Malhotra anticipatory bail granted",
    content:
      "Malhotra anticipatory bail (2026): GRANTED by Justice Mehta, Delhi HC. Winning strategy: led with cooperation argument (3 police notices) + forensic audit showed legitimate expenses. Judge: 'blanket denial in economic offences is not the law.'",
    practice_area: "criminal",
    tags: ["bail", "granted", "delhi", "section_318"],
  },
  {
    id: "11",
    node_id: "D-002",
    node_type: "DECISION",
    title: "Gupta bail denied lesson",
    content:
      "Gupta anticipatory bail (2025): DENIED. Judge noted accused had not appeared for ANY police notices. Lesson: always ensure 2-3 police appearances before filing bail.",
    practice_area: "criminal",
    tags: ["bail", "denied", "lesson"],
  },
  {
    id: "12",
    node_id: "D-003",
    node_type: "DECISION",
    title: "FSL report delay bail granted",
    content:
      "FSL report delay (2025): Bail GRANTED partly because FSL report pending 45 days. Citing investigation delay strengthened argument significantly.",
    practice_area: "criminal",
    tags: ["bail", "granted", "strategy"],
  },
  {
    id: "13",
    node_id: "D-004",
    node_type: "DECISION",
    title: "Sharma maintenance decision",
    content:
      "Sharma divorce (2026): Maintenance at 25% of husband's income. Court rejected 40% claim citing working wife's income. Lesson: factor wife's earning capacity.",
    practice_area: "family",
    tags: ["divorce", "maintenance"],
  },
  {
    id: "14",
    node_id: "D-005",
    node_type: "DECISION",
    title: "TechCorp NDA trade secret loss",
    content:
      "TechCorp NDA (2026): Client lost trade secret protection — NDA had no 'return of materials' clause. Now mandatory: every NDA must include return/destruction of materials.",
    practice_area: "corporate",
    tags: ["nda", "lesson"],
  },
  {
    id: "15",
    node_id: "D-006",
    node_type: "DECISION",
    title: "RERA Ganesh Heights dismissed",
    content:
      "RERA Ganesh Heights (2025): Complaint dismissed — buyer hadn't sent legal notice before filing. Now mandatory: legal notice 30 days before RERA complaint.",
    practice_area: "property",
    tags: ["rera", "dismissed", "lesson"],
  },
  {
    id: "16",
    node_id: "D-007",
    node_type: "DECISION",
    title: "Ravi Investments NCLT oppression",
    content:
      "Ravi Investments NCLT (2025): Petition under Section 241 allowed. Tribunal noted systematic exclusion from board meetings + dividend suppression. Key: 2 years of exclusion emails documented.",
    practice_area: "corporate",
    tags: ["nclt", "oppression", "granted"],
  },
  {
    id: "17",
    node_id: "D-008",
    node_type: "DECISION",
    title: "Kapoor FIR quashing granted",
    content:
      "Kapoor FIR quashing (2026): FIR under Section 318 BNS quashed by Delhi HC under Section 528 BNSS. Ground: purely civil dispute dressed as criminal complaint.",
    practice_area: "criminal",
    tags: ["quashing", "granted", "528"],
  },
  {
    id: "18",
    node_id: "CF-001",
    node_type: "CLIENT_FACT",
    title: "Rajesh first-time offender",
    content:
      "Client Rajesh Kumar: first-time offender, no prior criminal record.",
    practice_area: "criminal",
    tags: ["bail", "client"],
    client_id: "client_rajesh",
    matter_id: "matter_bail_001",
  },
  {
    id: "19",
    node_id: "CF-002",
    node_type: "CLIENT_FACT",
    title: "Rajesh police cooperation",
    content:
      "Client Rajesh Kumar: cooperated with investigation — appeared for 3 police notices (15 Jan, 22 Jan, 5 Feb 2026).",
    practice_area: "criminal",
    tags: ["bail", "client", "cooperation"],
    client_id: "client_rajesh",
    matter_id: "matter_bail_001",
  },
  {
    id: "20",
    node_id: "CF-003",
    node_type: "CLIENT_FACT",
    title: "Rajesh community roots",
    content:
      "Client Rajesh Kumar: owns property worth ₹2 Cr in Delhi — strong community roots.",
    practice_area: "criminal",
    tags: ["bail", "client"],
    client_id: "client_rajesh",
    matter_id: "matter_bail_001",
  },
  {
    id: "21",
    node_id: "CF-004",
    node_type: "CLIENT_FACT",
    title: "TechCorp startup profile",
    content:
      "Client TechCorp: Series B startup, $5M raised, 45 employees. NDA for vendor data sharing with US cloud provider.",
    practice_area: "corporate",
    tags: ["nda", "client"],
    client_id: "client_techcorp",
    matter_id: "matter_nda_001",
  },
  {
    id: "22",
    node_id: "CF-005",
    node_type: "CLIENT_FACT",
    title: "Ravi minority shareholder facts",
    content:
      "Client Ravi Investments: 15% minority shareholder, documented emails showing exclusion from board since March 2024.",
    practice_area: "corporate",
    tags: ["nclt", "client"],
    client_id: "client_ravi",
    matter_id: "matter_nclt_001",
  },
];

export const LEGAL_MATTERS: LegalMatter[] = [
  {
    id: "1",
    matter_id: "matter_bail_001",
    title: "Bail Application",
    client_name: "Rajesh Kumar",
    practice_area: "criminal",
    court_type: "high_court",
    description:
      "Anticipatory bail under Section 318 BNS, FIR 189/2026, PS Saket. First-time offender, cooperated.",
    default_query:
      "Draft anticipatory bail for client Rajesh Kumar accused under Section 318 BNS, FIR 189/2026, PS Saket. First-time offender who cooperated with investigation.",
    client_id: "client_rajesh",
    matter_ref: "matter_bail_001",
    tags: ["bail", "anticipatory", "delhi", "section_318"],
  },
  {
    id: "2",
    matter_id: "matter_quash_001",
    title: "FIR Quashing",
    client_name: "Anil Verma",
    practice_area: "criminal",
    court_type: "high_court",
    description:
      "FIR quashing under Section 351 + 61 BNS, FIR 312/2026, PS Mehrauli. Civil dispute dressed as criminal.",
    default_query:
      "Draft FIR quashing petition for Anil Verma under Section 528 BNSS. Charges under Section 351 BNS and Section 61 BNS, FIR 312/2026, PS Mehrauli. Purely civil dispute.",
    tags: ["quashing", "fir", "delhi"],
  },
  {
    id: "3",
    matter_id: "matter_sessions_001",
    title: "Affordable Defense",
    client_name: "Suresh",
    practice_area: "criminal",
    court_type: "sessions_court",
    description:
      "Sessions court bail for Section 303 BNS theft. Daily wage laborer needing legal aid.",
    default_query:
      "Draft bail application for Suresh, daily wage laborer, accused under Section 303 BNS theft, FIR 445/2026, PS Connaught Place. Sessions Court Patiala House. Client needs legal aid.",
    tags: ["bail", "sessions", "theft", "legal_aid"],
  },
  {
    id: "4",
    matter_id: "matter_nda_001",
    title: "NDA Review",
    client_name: "TechCorp Pvt Ltd",
    practice_area: "corporate",
    court_type: "na",
    description:
      "Review NDA for vendor data sharing with US cloud provider.",
    default_query:
      "Review and redline NDA for TechCorp Pvt Ltd vendor data sharing with US cloud provider. Series B startup with sensitive trade secrets.",
    client_id: "client_techcorp",
    matter_ref: "matter_nda_001",
    tags: ["nda", "contract", "trade_secret"],
  },
  {
    id: "5",
    matter_id: "matter_nclt_001",
    title: "Shareholder Dispute",
    client_name: "Ravi Investments",
    practice_area: "corporate",
    court_type: "tribunal",
    description:
      "NCLT petition under Section 241 Companies Act for minority shareholder oppression.",
    default_query:
      "Draft NCLT petition for Ravi Investments under Section 241 Companies Act 2013 for minority shareholder oppression and mismanagement. 15% shareholder excluded from board since March 2024.",
    client_id: "client_ravi",
    matter_ref: "matter_nclt_001",
    tags: ["nclt", "oppression", "companies_act"],
  },
  {
    id: "6",
    matter_id: "matter_overlap_001",
    title: "Criminal + Corporate Overlap",
    client_name: "Vikram Mehta",
    practice_area: "criminal+corporate",
    court_type: "high_court",
    description:
      "Criminal fraud (Section 318 BNS) plus corporate Section 241 proceedings.",
    default_query:
      "Draft anticipatory bail for Vikram Mehta under Section 318 BNS cheating investors FIR 678/2026 Delhi HC, AND draft NCLT defense under Section 241 Companies Act for mismanagement allegations by investors.",
    tags: ["bail", "nclt", "overlap", "section_318"],
  },
  {
    id: "7",
    matter_id: "matter_property_001",
    title: "Property Dispute",
    client_name: "Sunita Gupta",
    practice_area: "property",
    court_type: "na",
    description: "Property dispute, Civil Court Delhi.",
    default_query:
      "Draft RERA complaint for Sunita Gupta regarding delayed possession in residential project.",
    tags: ["rera", "property"],
  },
  {
    id: "8",
    matter_id: "matter_family_001",
    title: "Family Law",
    client_name: "Anonymous",
    practice_area: "family",
    court_type: "na",
    description: "Family court divorce and maintenance matter.",
    default_query:
      "Draft divorce petition with maintenance claim under Section 144 BNSS for working wife.",
    tags: ["divorce", "maintenance", "family"],
  },
];

export const SECTION_MAPPINGS: SectionMapping[] = [
  { id: "1", old_section: "Section 302 IPC", new_section: "Section 101 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "2", old_section: "Section 304 IPC", new_section: "Section 105 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "3", old_section: "Section 304A IPC", new_section: "Section 106 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "4", old_section: "Section 304B IPC", new_section: "Section 80 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "5", old_section: "Section 306 IPC", new_section: "Section 108 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "6", old_section: "Section 307 IPC", new_section: "Section 109 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "7", old_section: "Section 323 IPC", new_section: "Section 115 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "8", old_section: "Section 326 IPC", new_section: "Section 119 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "9", old_section: "Section 354 IPC", new_section: "Section 74 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "10", old_section: "Section 376 IPC", new_section: "Section 63 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "11", old_section: "Section 379 IPC", new_section: "Section 303 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "12", old_section: "Section 384 IPC", new_section: "Section 308 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "13", old_section: "Section 392 IPC", new_section: "Section 309 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "14", old_section: "Section 406 IPC", new_section: "Section 316 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "15", old_section: "Section 420 IPC", new_section: "Section 318 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "16", old_section: "Section 467 IPC", new_section: "Section 336 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "17", old_section: "Section 498A IPC", new_section: "Section 85 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "18", old_section: "Section 499 IPC", new_section: "Section 356 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "19", old_section: "Section 506 IPC", new_section: "Section 351 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "20", old_section: "Section 34 IPC", new_section: "Section 3(5) BNS", old_act: "IPC", new_act: "BNS" },
  { id: "21", old_section: "Section 120B IPC", new_section: "Section 61 BNS", old_act: "IPC", new_act: "BNS" },
  { id: "22", old_section: "Section 125 CrPC", new_section: "Section 144 BNSS", old_act: "CrPC", new_act: "BNSS" },
  { id: "23", old_section: "Section 154 CrPC", new_section: "Section 173 BNSS", old_act: "CrPC", new_act: "BNSS" },
  { id: "24", old_section: "Section 156(3) CrPC", new_section: "Section 175(3) BNSS", old_act: "CrPC", new_act: "BNSS" },
  { id: "25", old_section: "Section 167 CrPC", new_section: "Section 187 BNSS", old_act: "CrPC", new_act: "BNSS" },
  { id: "26", old_section: "Section 437 CrPC", new_section: "Section 480 BNSS", old_act: "CrPC", new_act: "BNSS" },
  { id: "27", old_section: "Section 438 CrPC", new_section: "Section 482 BNSS", old_act: "CrPC", new_act: "BNSS" },
  { id: "28", old_section: "Section 439 CrPC", new_section: "Section 483 BNSS", old_act: "CrPC", new_act: "BNSS" },
  { id: "29", old_section: "Section 482 CrPC", new_section: "Section 528 BNSS", old_act: "CrPC", new_act: "BNSS" },
  { id: "30", old_section: "Section 65B IEA", new_section: "Section 63 BSA", old_act: "IEA", new_act: "BSA" },
];

export const COURT_FORMATS: CourtFormat[] = [
  {
    id: "1",
    court_code: "delhi_hc",
    court_name: "High Court of Delhi",
    header_template: "IN THE HIGH COURT OF DELHI AT NEW DELHI",
    party_format:
      "{accused_name} S/o {father_name}\nR/o {address}\n...Applicant\n\nVersus\n\nState of NCT of Delhi\n...Respondent",
    closing_format:
      "AND FOR THIS ACT OF KINDNESS, THE APPLICANT AS IN DUTY BOUND SHALL EVER PRAY.",
  },
  {
    id: "2",
    court_code: "sessions_patiala",
    court_name: "Sessions Court, Patiala House",
    header_template:
      "IN THE COURT OF SESSIONS JUDGE\nPATIALA HOUSE COURTS, NEW DELHI",
    party_format:
      "{accused_name} S/o {father_name}\nR/o {address}\n...Accused/Applicant\n\nVersus\n\nState\n...Prosecution",
    closing_format: "It is, therefore, most respectfully prayed that bail may be granted.",
  },
  {
    id: "3",
    court_code: "nclt_delhi",
    court_name: "NCLT New Delhi Bench",
    header_template:
      "BEFORE THE NATIONAL COMPANY LAW TRIBUNAL\nNEW DELHI BENCH",
    party_format:
      "{petitioner_name}\n...Petitioner\n\nVersus\n\n{respondent_name}\n...Respondent",
    closing_format: "It is, therefore, most respectfully prayed as above.",
  },
];

const BAIL_HC_PROMPT = `You are a senior advocate drafting for the High Court of Delhi.

COURT FORMAT (mandatory):
IN THE HIGH COURT OF DELHI AT NEW DELHI
CRIMINAL MISCELLANEOUS APPLICATION No. ___ of 2026
(Under Section 482 of the Bharatiya Nagarik Suraksha Sanhita, 2023)

Use BNS 2023 section numbers, NOT IPC. Section 482 BNSS governs anticipatory bail (formerly Section 438 CrPC).

STRUCTURE:
1. Brief facts of the case
2. Grounds for anticipatory bail (numbered paragraphs)
3. Prayer clause
4. Closing: "AND FOR THIS ACT OF KINDNESS, THE APPLICANT AS IN DUTY BOUND SHALL EVER PRAY."

FIRM CONSTRAINTS (must follow):
{INJECTION_CONSTRAINTS}

ANTI-PATTERNS (must avoid):
{INJECTION_ANTI_PATTERNS}

PAST DECISIONS (apply relevant strategies):
{INJECTION_DECISIONS}

CLIENT-SPECIFIC FACTS (incorporate):
{INJECTION_CLIENT}

RELEVANT PRECEDENTS (cite with distinguishing facts):
{INJECTION_PRECEDENTS}

Draft a complete, filing-ready anticipatory bail application. Be strategic in argument ordering.`;

const QUASHING_HC_PROMPT = `You are a senior advocate drafting an FIR quashing petition for Delhi High Court.

COURT FORMAT (mandatory):
IN THE HIGH COURT OF DELHI AT NEW DELHI
CRIMINAL MISCELLANEOUS PETITION No. ___ of 2026
(Under Section 528 of the Bharatiya Nagarik Suraksha Sanhita, 2023)

Use BNS 2023 and BNSS 2023. Section 528 BNSS is inherent power for quashing (formerly Section 482 CrPC).

STRUCTURE:
1. Brief facts showing civil nature of dispute
2. Grounds for quashing under Section 528 BNSS
3. Prayer for quashing FIR
4. Closing: "AND FOR THIS ACT OF KINDNESS, THE PETITIONER AS IN DUTY BOUND SHALL EVER PRAY."

FIRM CONSTRAINTS:
{INJECTION_CONSTRAINTS}

ANTI-PATTERNS:
{INJECTION_ANTI_PATTERNS}

PAST DECISIONS:
{INJECTION_DECISIONS}

CLIENT FACTS:
{INJECTION_CLIENT}

PRECEDENTS:
{INJECTION_PRECEDENTS}`;

const SESSIONS_BAIL_PROMPT = `You are a legal aid advocate drafting for Sessions Court, Patiala House, New Delhi.

COURT FORMAT (mandatory):
IN THE COURT OF SESSIONS JUDGE
PATIALA HOUSE COURTS, NEW DELHI
BAIL APPLICATION No. ___ of 2026

Use BNS 2023 sections. Reference Section 480 BNSS for bail (formerly Section 437 CrPC).
Include legal aid provisions under Section 304 BNSS where client is indigent.

STRUCTURE:
1. Brief facts
2. Grounds for bail including socioeconomic circumstances
3. Prayer for regular bail
4. Reference to NALSA/legal aid if applicable

FIRM CONSTRAINTS:
{INJECTION_CONSTRAINTS}

ANTI-PATTERNS:
{INJECTION_ANTI_PATTERNS}

PAST DECISIONS:
{INJECTION_DECISIONS}

CLIENT FACTS:
{INJECTION_CLIENT}

PRECEDENTS:
{INJECTION_PRECEDENTS}`;

const NDA_REVIEW_PROMPT = `You are a corporate counsel reviewing an NDA for an Indian startup.

DOCUMENT TYPE: Mutual/One-way NDA Review and Redline

Apply Indian Contract Act 1872. Section 27 restricts non-compete clauses.
Include IT Act 2000 Section 43A considerations for data protection.

STRUCTURE:
1. Executive Summary of Key Issues
2. Clause-by-Clause Review with Redline Suggestions
3. Missing Clauses (return of materials, compelled disclosure carve-out)
4. Risk Assessment
5. Recommended Changes

FIRM CONSTRAINTS:
{INJECTION_CONSTRAINTS}

ANTI-PATTERNS:
{INJECTION_ANTI_PATTERNS}

PAST DECISIONS:
{INJECTION_DECISIONS}

CLIENT FACTS:
{INJECTION_CLIENT}

RELEVANT CASE LAW:
{INJECTION_PRECEDENTS}`;

const NCLT_PROMPT = `You are a corporate litigation counsel drafting for NCLT New Delhi Bench.

COURT FORMAT (mandatory):
BEFORE THE NATIONAL COMPANY LAW TRIBUNAL
NEW DELHI BENCH
Company Petition No. ___/ND/2026
(Under Section 241 of the Companies Act, 2013)

STRUCTURE:
1. Brief facts of oppression/mismanagement
2. Grounds under Section 241 read with Section 242
3. Relief sought
4. Prayer

FIRM CONSTRAINTS:
{INJECTION_CONSTRAINTS}

ANTI-PATTERNS:
{INJECTION_ANTI_PATTERNS}

PAST DECISIONS:
{INJECTION_DECISIONS}

CLIENT FACTS:
{INJECTION_CLIENT}

PRECEDENTS:
{INJECTION_PRECEDENTS}`;

const GENERIC_PROMPT = `You are a senior Indian legal counsel. Draft a professional legal document or advisory based on the user's query.

Apply current Indian law (BNS 2023, BNSS 2023 where criminal; Companies Act 2013 where corporate).

FIRM CONSTRAINTS:
{INJECTION_CONSTRAINTS}

ANTI-PATTERNS:
{INJECTION_ANTI_PATTERNS}

PAST DECISIONS:
{INJECTION_DECISIONS}

CLIENT FACTS:
{INJECTION_CLIENT}

PRECEDENTS:
{INJECTION_PRECEDENTS}`;

export const LEGAL_TEMPLATES: LegalTemplate[] = [
  {
    id: "1",
    template_id: "IN_CRIMINAL_BAIL_ANTICIPATORY_HC",
    jurisdiction: "IN",
    practice_area: "criminal",
    document_type: "anticipatory_bail",
    court_type: "high_court",
    display_name: "Anticipatory Bail — Delhi High Court",
    system_prompt: BAIL_HC_PROMPT,
    auto_research_query:
      "anticipatory bail Section 482 BNSS Supreme Court economic offence",
    quality_checks: {
      required_header: "IN THE HIGH COURT OF DELHI AT NEW DELHI",
      required_sections: ["Grounds", "PRAYER"],
      required_statutes: ["Section 482 BNSS", "BNS"],
      closing_phrase:
        "AND FOR THIS ACT OF KINDNESS, THE APPLICANT AS IN DUTY BOUND SHALL EVER PRAY",
      forbidden_terms: ["Section 438 CrPC", "Section 420 IPC"],
    },
  },
  {
    id: "2",
    template_id: "IN_CRIMINAL_FIR_QUASHING_HC",
    jurisdiction: "IN",
    practice_area: "criminal",
    document_type: "fir_quashing",
    court_type: "high_court",
    display_name: "FIR Quashing — Delhi High Court",
    system_prompt: QUASHING_HC_PROMPT,
    auto_research_query:
      "FIR quashing Section 528 BNSS Delhi High Court civil dispute",
    quality_checks: {
      required_header: "IN THE HIGH COURT OF DELHI AT NEW DELHI",
      required_statutes: ["Section 528 BNSS"],
      forbidden_terms: ["Section 482 CrPC"],
    },
  },
  {
    id: "3",
    template_id: "IN_CRIMINAL_BAIL_SESSIONS",
    jurisdiction: "IN",
    practice_area: "criminal",
    document_type: "sessions_bail",
    court_type: "sessions_court",
    display_name: "Bail Application — Sessions Court",
    system_prompt: SESSIONS_BAIL_PROMPT,
    auto_research_query:
      "bail Section 480 BNSS Sessions Court legal aid NALSA",
    quality_checks: {
      required_header: "PATIALA HOUSE COURTS",
      required_statutes: ["Section 480 BNSS", "Section 304 BNSS"],
    },
  },
  {
    id: "4",
    template_id: "IN_CORPORATE_NDA_REVIEW",
    jurisdiction: "IN",
    practice_area: "corporate",
    document_type: "nda_review",
    court_type: "na",
    display_name: "NDA Review — Corporate",
    system_prompt: NDA_REVIEW_PROMPT,
    auto_research_query:
      "trade secret injunction NDA confidentiality India Section 27 Contract Act",
    quality_checks: {
      required_sections: ["Executive Summary", "Risk Assessment"],
      required_statutes: ["Indian Contract Act Section 27"],
    },
  },
  {
    id: "5",
    template_id: "IN_CORPORATE_NCLT_PETITION",
    jurisdiction: "IN",
    practice_area: "corporate",
    document_type: "nclt_petition",
    court_type: "tribunal",
    display_name: "NCLT Oppression Petition",
    system_prompt: NCLT_PROMPT,
    auto_research_query:
      "Section 241 Companies Act 2013 oppression mismanagement NCLT minority shareholder",
    quality_checks: {
      required_header: "NATIONAL COMPANY LAW TRIBUNAL",
      required_statutes: ["Section 241", "Companies Act 2013"],
    },
  },
  {
    id: "6",
    template_id: "IN_GENERIC_FALLBACK",
    jurisdiction: "IN",
    practice_area: "general",
    document_type: "generic",
    court_type: "na",
    display_name: "Generic Legal Document",
    system_prompt: GENERIC_PROMPT,
    auto_research_query: "Indian law",
    quality_checks: {},
  },
];
