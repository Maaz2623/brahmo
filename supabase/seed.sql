-- Seed: 20 Knowledge Nodes + Templates + Matters + Section Mappings
-- Run after schema.sql

-- Knowledge Nodes (20 firm knowledge nodes from assessment)
INSERT INTO knowledge_nodes (node_id, node_type, title, content, practice_area, tags, client_id, matter_id) VALUES
('C-001', 'CONSTRAINT', 'Bail argument sequence', 'Standard bail argument sequence: cooperation with investigation first, then no flight risk, then no evidence tampering, then parity with co-accused.', 'criminal', '["bail", "argument_sequence"]', NULL, NULL),
('C-002', 'CONSTRAINT', 'Passport surrender undertaking', 'For bail applications, always include undertaking to surrender passport if client has foreign travel history.', 'criminal', '["bail", "passport"]', NULL, NULL),
('C-003', 'CONSTRAINT', 'Avoid Section 482 bar argument', 'NEVER argue ''Section 482 is not a bar on bail'' as primary argument — Delhi HC judges find this patronizing.', 'criminal', '["bail", "delhi"]', NULL, NULL),
('C-004', 'CONSTRAINT', 'NDA compelled disclosure carve-out', 'All NDAs must include carve-out for legally compelled disclosure per firm policy.', 'corporate', '["nda", "contract"]', NULL, NULL),
('C-005', 'CONSTRAINT', 'DV Act verification for divorce', 'For divorce petitions, always verify whether client has filed DV Act complaint — impacts maintenance strategy.', 'family', '["divorce", "dv_act"]', NULL, NULL),
('AP-001', 'ANTI_PATTERN', 'Siddharth blanket citation', 'Don''t cite Siddharth v. State of UP (2021) 10 SCC 1 without distinguishing the facts — judges have started pushing back on blanket Siddharth citations in economic offence bail.', 'criminal', '["bail", "citation"]', NULL, NULL),
('AP-002', 'ANTI_PATTERN', 'Flight risk first in economic offence', 'In economic offence bail, don''t lead with ''no flight risk'' — lead with ''cooperation with investigation'' because courts view flight risk as less relevant when accused has cooperated.', 'criminal', '["bail", "economic_offence"]', NULL, NULL),
('AP-003', 'ANTI_PATTERN', 'Unlimited NDA indemnity', 'Don''t draft NDA with unlimited indemnity for Indian startups — investors flag this in DD. Cap at 1x contract value.', 'corporate', '["nda", "indemnity"]', NULL, NULL),
('AP-004', 'ANTI_PATTERN', 'RERA 18% interest claim', 'In RERA complaints, don''t claim 18% interest — RERA authorities consistently cap at SBI PLR + 2%.', 'property', '["rera", "interest"]', NULL, NULL),
('D-001', 'DECISION', 'Malhotra anticipatory bail granted', 'Malhotra anticipatory bail (2026): GRANTED by Justice Mehta, Delhi HC. Winning strategy: led with cooperation argument (3 police notices) + forensic audit showed legitimate expenses. Judge: ''blanket denial in economic offences is not the law.''', 'criminal', '["bail", "granted", "delhi", "section_318"]', NULL, NULL),
('D-002', 'DECISION', 'Gupta bail denied lesson', 'Gupta anticipatory bail (2025): DENIED. Judge noted accused had not appeared for ANY police notices. Lesson: always ensure 2-3 police appearances before filing bail.', 'criminal', '["bail", "denied", "lesson"]', NULL, NULL),
('D-003', 'DECISION', 'FSL report delay bail granted', 'FSL report delay (2025): Bail GRANTED partly because FSL report pending 45 days. Citing investigation delay strengthened argument significantly.', 'criminal', '["bail", "granted", "strategy"]', NULL, NULL),
('D-004', 'DECISION', 'Sharma maintenance decision', 'Sharma divorce (2026): Maintenance at 25% of husband''s income. Court rejected 40% claim citing working wife''s income. Lesson: factor wife''s earning capacity.', 'family', '["divorce", "maintenance"]', NULL, NULL),
('D-005', 'DECISION', 'TechCorp NDA trade secret loss', 'TechCorp NDA (2026): Client lost trade secret protection — NDA had no ''return of materials'' clause. Now mandatory: every NDA must include return/destruction of materials.', 'corporate', '["nda", "lesson"]', NULL, NULL),
('D-006', 'DECISION', 'RERA Ganesh Heights dismissed', 'RERA Ganesh Heights (2025): Complaint dismissed — buyer hadn''t sent legal notice before filing. Now mandatory: legal notice 30 days before RERA complaint.', 'property', '["rera", "dismissed", "lesson"]', NULL, NULL),
('D-007', 'DECISION', 'Ravi Investments NCLT oppression', 'Ravi Investments NCLT (2025): Petition under Section 241 allowed. Tribunal noted systematic exclusion from board meetings + dividend suppression. Key: 2 years of exclusion emails documented.', 'corporate', '["nclt", "oppression", "granted"]', NULL, NULL),
('D-008', 'DECISION', 'Kapoor FIR quashing granted', 'Kapoor FIR quashing (2026): FIR under Section 318 BNS quashed by Delhi HC under Section 528 BNSS. Ground: purely civil dispute dressed as criminal complaint.', 'criminal', '["quashing", "granted", "528"]', NULL, NULL),
('CF-001', 'CLIENT_FACT', 'Rajesh first-time offender', 'Client Rajesh Kumar: first-time offender, no prior criminal record.', 'criminal', '["bail", "client"]', 'client_rajesh', 'matter_bail_001'),
('CF-002', 'CLIENT_FACT', 'Rajesh police cooperation', 'Client Rajesh Kumar: cooperated with investigation — appeared for 3 police notices (15 Jan, 22 Jan, 5 Feb 2026).', 'criminal', '["bail", "client", "cooperation"]', 'client_rajesh', 'matter_bail_001'),
('CF-003', 'CLIENT_FACT', 'Rajesh community roots', 'Client Rajesh Kumar: owns property worth ₹2 Cr in Delhi — strong community roots.', 'criminal', '["bail", "client"]', 'client_rajesh', 'matter_bail_001'),
('CF-004', 'CLIENT_FACT', 'TechCorp startup profile', 'Client TechCorp: Series B startup, $5M raised, 45 employees. NDA for vendor data sharing with US cloud provider.', 'corporate', '["nda", "client"]', 'client_techcorp', 'matter_nda_001'),
('CF-005', 'CLIENT_FACT', 'Ravi minority shareholder facts', 'Client Ravi Investments: 15% minority shareholder, documented emails showing exclusion from board since March 2024.', 'corporate', '["nclt", "client"]', 'client_ravi', 'matter_nclt_001')
ON CONFLICT (node_id) DO NOTHING;

-- Section Mappings (30 entries)
INSERT INTO section_mappings (old_section, new_section, old_act, new_act) VALUES
('Section 302 IPC', 'Section 101 BNS', 'IPC', 'BNS'),
('Section 304 IPC', 'Section 105 BNS', 'IPC', 'BNS'),
('Section 304A IPC', 'Section 106 BNS', 'IPC', 'BNS'),
('Section 304B IPC', 'Section 80 BNS', 'IPC', 'BNS'),
('Section 306 IPC', 'Section 108 BNS', 'IPC', 'BNS'),
('Section 307 IPC', 'Section 109 BNS', 'IPC', 'BNS'),
('Section 323 IPC', 'Section 115 BNS', 'IPC', 'BNS'),
('Section 326 IPC', 'Section 119 BNS', 'IPC', 'BNS'),
('Section 354 IPC', 'Section 74 BNS', 'IPC', 'BNS'),
('Section 376 IPC', 'Section 63 BNS', 'IPC', 'BNS'),
('Section 379 IPC', 'Section 303 BNS', 'IPC', 'BNS'),
('Section 384 IPC', 'Section 308 BNS', 'IPC', 'BNS'),
('Section 392 IPC', 'Section 309 BNS', 'IPC', 'BNS'),
('Section 406 IPC', 'Section 316 BNS', 'IPC', 'BNS'),
('Section 420 IPC', 'Section 318 BNS', 'IPC', 'BNS'),
('Section 467 IPC', 'Section 336 BNS', 'IPC', 'BNS'),
('Section 498A IPC', 'Section 85 BNS', 'IPC', 'BNS'),
('Section 499 IPC', 'Section 356 BNS', 'IPC', 'BNS'),
('Section 506 IPC', 'Section 351 BNS', 'IPC', 'BNS'),
('Section 34 IPC', 'Section 3(5) BNS', 'IPC', 'BNS'),
('Section 120B IPC', 'Section 61 BNS', 'IPC', 'BNS'),
('Section 125 CrPC', 'Section 144 BNSS', 'CrPC', 'BNSS'),
('Section 154 CrPC', 'Section 173 BNSS', 'CrPC', 'BNSS'),
('Section 156(3) CrPC', 'Section 175(3) BNSS', 'CrPC', 'BNSS'),
('Section 167 CrPC', 'Section 187 BNSS', 'CrPC', 'BNSS'),
('Section 437 CrPC', 'Section 480 BNSS', 'CrPC', 'BNSS'),
('Section 438 CrPC', 'Section 482 BNSS', 'CrPC', 'BNSS'),
('Section 439 CrPC', 'Section 483 BNSS', 'CrPC', 'BNSS'),
('Section 482 CrPC', 'Section 528 BNSS', 'CrPC', 'BNSS'),
('Section 65B IEA', 'Section 63 BSA', 'IEA', 'BSA')
ON CONFLICT (old_section, old_act) DO NOTHING;

-- Court Formats
INSERT INTO court_formats (court_code, court_name, header_template, party_format, closing_format) VALUES
('delhi_hc', 'High Court of Delhi', 'IN THE HIGH COURT OF DELHI AT NEW DELHI', '{accused_name} S/o {father_name}\nR/o {address}\n...Applicant\n\nVersus\n\nState of NCT of Delhi\n...Respondent', 'AND FOR THIS ACT OF KINDNESS, THE APPLICANT AS IN DUTY BOUND SHALL EVER PRAY.'),
('sessions_patiala', 'Sessions Court, Patiala House', 'IN THE COURT OF SESSIONS JUDGE\nPATIALA HOUSE COURTS, NEW DELHI', '{accused_name} S/o {father_name}\nR/o {address}\n...Accused/Applicant\n\nVersus\n\nState\n...Prosecution', 'It is, therefore, most respectfully prayed that bail may be granted.'),
('nclt_delhi', 'NCLT New Delhi Bench', 'BEFORE THE NATIONAL COMPANY LAW TRIBUNAL\nNEW DELHI BENCH', '{petitioner_name}\n...Petitioner\n\nVersus\n\n{respondent_name}\n...Respondent', 'It is, therefore, most respectfully prayed as above.')
ON CONFLICT (court_code) DO NOTHING;

-- Legal Matters (8 matters)
INSERT INTO legal_matters (matter_id, title, client_name, practice_area, court_type, description, default_query, client_id, matter_ref, tags) VALUES
('matter_bail_001', 'Bail Application', 'Rajesh Kumar', 'criminal', 'high_court', 'Anticipatory bail under Section 318 BNS, FIR 189/2026, PS Saket.', 'Draft anticipatory bail for client Rajesh Kumar accused under Section 318 BNS, FIR 189/2026, PS Saket. First-time offender who cooperated with investigation.', 'client_rajesh', 'matter_bail_001', '["bail", "anticipatory", "delhi", "section_318"]'),
('matter_quash_001', 'FIR Quashing', 'Anil Verma', 'criminal', 'high_court', 'FIR quashing under Section 351 + 61 BNS.', 'Draft FIR quashing petition for Anil Verma under Section 528 BNSS. Charges under Section 351 BNS and Section 61 BNS, FIR 312/2026, PS Mehrauli. Purely civil dispute.', NULL, NULL, '["quashing", "fir", "delhi"]'),
('matter_sessions_001', 'Affordable Defense', 'Suresh', 'criminal', 'sessions_court', 'Sessions court bail for Section 303 BNS theft.', 'Draft bail application for Suresh, daily wage laborer, accused under Section 303 BNS theft, FIR 445/2026, PS Connaught Place. Sessions Court Patiala House. Client needs legal aid.', NULL, NULL, '["bail", "sessions", "theft", "legal_aid"]'),
('matter_nda_001', 'NDA Review', 'TechCorp Pvt Ltd', 'corporate', 'na', 'Review NDA for vendor data sharing.', 'Review and redline NDA for TechCorp Pvt Ltd vendor data sharing with US cloud provider. Series B startup with sensitive trade secrets.', 'client_techcorp', 'matter_nda_001', '["nda", "contract", "trade_secret"]'),
('matter_nclt_001', 'Shareholder Dispute', 'Ravi Investments', 'corporate', 'tribunal', 'NCLT petition under Section 241.', 'Draft NCLT petition for Ravi Investments under Section 241 Companies Act 2013 for minority shareholder oppression and mismanagement. 15% shareholder excluded from board since March 2024.', 'client_ravi', 'matter_nclt_001', '["nclt", "oppression", "companies_act"]'),
('matter_overlap_001', 'Criminal + Corporate Overlap', 'Vikram Mehta', 'criminal+corporate', 'high_court', 'Criminal fraud plus corporate proceedings.', 'Draft anticipatory bail for Vikram Mehta under Section 318 BNS cheating investors FIR 678/2026 Delhi HC, AND draft NCLT defense under Section 241 Companies Act for mismanagement allegations by investors.', NULL, NULL, '["bail", "nclt", "overlap", "section_318"]'),
('matter_property_001', 'Property Dispute', 'Sunita Gupta', 'property', 'na', 'Property dispute, Civil Court Delhi.', 'Draft RERA complaint for Sunita Gupta regarding delayed possession in residential project.', NULL, NULL, '["rera", "property"]'),
('matter_family_001', 'Family Law', 'Anonymous', 'family', 'na', 'Family court divorce and maintenance.', 'Draft divorce petition with maintenance claim under Section 144 BNSS for working wife.', NULL, NULL, '["divorce", "maintenance", "family"]')
ON CONFLICT (matter_id) DO NOTHING;

-- Note: legal_templates are loaded via application seed (local-data.ts)
-- Copy template system_prompts from src/lib/data/local-data.ts into Supabase if needed
