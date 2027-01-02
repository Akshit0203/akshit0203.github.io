/* =========================================================
   CERTIFICATIONS - edit this list to add / remove certs.
   cat:  off | def | cloud | net | ai | prog | other
   key:  true = industry certification (shown first, highlighted)
   url:  public verification link (optional)
   ========================================================= */
window.CERT_CATEGORIES = {
  off:   { label: 'offensive',        color: '#6ba3ff' },
  def:   { label: 'defensive & forensics', color: '#4d8dff' },
  cloud: { label: 'cloud',            color: '#38bdf8' },
  net:   { label: 'networking',       color: '#84affc' },
  ai:    { label: 'ai',               color: '#81b4f8' },
  prog:  { label: 'programming & dev', color: '#7dd3fc' },
  other: { label: 'other',            color: '#94a3b8' }
};

window.CERTS = [
  { n: 'OffSec Certified Professional+ (OSCP+)', i: 'OffSec', d: 'Dec 2026', c: 'off', key: true, url: 'https://credentials.offsec.com/122cd1ee-f9f3-411f-bf6e-58fb8d64fcd1' },
  { n: 'OffSec Certified Professional (OSCP)', i: 'OffSec', d: 'Dec 2026', c: 'off', key: true, url: 'https://credentials.offsec.com/de6f6577-78f4-40b3-9104-0b1094f00314' },
  { n: 'Practical Network Penetration Tester (PNPT)', i: 'TCM Security', d: 'Nov 2026', c: 'off', key: true, url: 'https://certified.tcm-sec.com/494482db-316d-4752-a0a1-2a803d1b2e39#acc.JvBGpa2s' },
  { n: 'Certified Professional Penetration Tester (eCPPT)', i: 'INE Security', d: 'Nov 2026', c: 'off', key: true, url: 'https://certs.ine.com/b680f15b-7f78-44bf-a835-98d2e45f819a#acc.9Wqa7Ayj' },
  { n: 'Practical Junior Penetration Tester (PJPT)', i: 'TCM Security', d: 'Nov 2026', c: 'off', key: true, url: 'https://certified.tcm-sec.com/eacd382d-bbd8-4d27-bbb6-a9e15260c184?key=087a6d996b1ced9f85ec96e7b168c21d3c27672e45eb76ca128d45e3e5252fe2#acc.0qQS4xTs' },
  { n: 'Junior Penetration Tester (eJPT)', i: 'INE Security', d: 'Oct 2026', c: 'off', key: true, url: 'https://certs.ine.com/179f7f30-bc40-491d-8bcc-e607e4a8e513#acc.mp04C7XH' },
  { n: 'Practical Penetration Testing', i: 'Hacker Blueprint', d: 'Nov 2026', c: 'off', key: true, url: 'https://app.hackerblueprint.com/verify/HB-W5FP-5A95-XWD8' },
  { n: 'Certified Blue Team Fundamentals (BTF)', i: 'CyberWarFare Labs', d: 'Nov 2026', c: 'def', key: true, url: 'https://labs.cyberwarfare.live/credential/achievement/6af87ac4ad503cfdbcc09380' },
  { n: 'Certified Cyber Security Analyst (C3SA)', i: 'CyberWarFare Labs', d: 'Nov 2026', c: 'def', key: true, url: 'https://labs.cyberwarfare.live/credential/achievement/6af6a18cad503cfdbcbea48d' },
  { n: 'Certified Network Security Fundamentals (CNSF)', i: 'Red Team Leaders', d: 'Nov 2026', c: 'net', key: true, url: 'https://courses.redteamleaders.com/exam-completion/d9c54aabf2d2615e' },
  { n: 'AWS Certified AI Business Strategist', i: 'Amazon Web Services', d: 'Oct 2026', c: 'ai', key: true, url: 'https://www.credly.com/badges/16b045e3-61d5-4eea-9599-c5d8646f3453/public_url' },
  { n: 'Microsoft Certified: Azure Fundamentals (AZ-900)', i: 'Microsoft', d: 'Jun 2026', c: 'cloud', key: true, url: 'https://learn.microsoft.com/api/credentials/share/en-us/89720216/B7608BA90A7B0A64?sharingId=834497DC613889F0' },
  { n: 'Certified Network Security Practitioner (CNSP)', i: 'The SecOps Group', d: 'Feb 2026', c: 'net', key: true, url: 'https://candidate.speedexam.net/certificate.aspx?SSTATE=am4131EniU8ntjp4bO5mXZdsIV5V5n%2FIXJjzJ%2B57pLH9q7j3M6a%2ButANWms1hnO2ZjB9qwtG3pvQvx6VdpjF1tX1pw9tNcazLTtNIYXoYMI%3D' },
  { n: 'GitHub Foundations', i: 'GitHub', d: 'Nov 2025', c: 'prog', key: true, badge: 'assets/img/certs/github-foundations-badge.webp', bw: 260, bh: 257, url: 'https://learn.microsoft.com/api/credentials/share/en-us/89720216/89B65E6732DFD33D?sharingId=834497DC613889F0' },
  { n: 'OCI Certified Architect Associate', i: 'Oracle', d: 'Oct 2025', c: 'cloud', key: true, url: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=587D12F39CF3C36E7C4F9D02B861D2937AE7DB4DD257AFCC0EBA13CED6BBA01D' },
  { n: 'OCI Certified Generative AI Professional', i: 'Oracle', d: 'Oct 2025', c: 'ai', key: true, url: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=6C82967F62E6AC6F0CBAB37C5CCCFCF11D3FBCBEED7FFFBF9893512E5D589644' },
  { n: 'OCI Certified Foundations Associate', i: 'Oracle', d: 'Oct 2025', c: 'cloud', key: true, url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=16BEBC1F3FBA56B1C46842891B5F58162E4D75223467F2899F3A1372443111F9' },
  { n: 'OCI 2025 Certified AI Foundations Associate', i: 'Oracle', d: 'Oct 2025', c: 'ai', key: true, url: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=6EA785CA385230E080F34B6E21C2D51FCF26E3272F9E9DB64954DA1EA396ACF8' },
  { n: 'INE Certified Cloud Associate (ICCA)', i: 'INE Security', d: 'Oct 2025', c: 'cloud', key: true, url: 'https://certs.ine.com/7e3d1d03-00d0-46de-b536-99f2daee89f8' },
  { n: 'CompTIA Security+', i: 'CompTIA', d: 'Oct 2025', c: 'def', key: true, url: 'https://www.credly.com/badges/d85918c8-1406-4ab2-b8ed-068ef418d6d8/public_url' },
  { n: 'AWS Certified Solutions Architect – Associate', i: 'Amazon Web Services', d: 'Oct 2025', c: 'cloud', key: true, url: 'https://www.credly.com/badges/f673cefa-4974-4104-97aa-9ba8b375a230' },
  { n: 'Computer Hacking Forensic Investigator (CHFI)', i: 'EC-Council', d: 'Jun 2025', c: 'def', key: true },
  { n: 'AWS Certified Cloud Practitioner', i: 'Amazon Web Services', d: 'Jun 2025', c: 'cloud', key: true, url: 'https://www.credly.com/badges/88476b83-fc1e-49fb-b2b7-652a4fabf2e2/public_url' },
  { n: 'Cisco Certified Network Associate (CCNA)', i: 'Cisco', d: 'Jun 2025', c: 'net', key: true, url: 'https://www.credly.com/badges/22251836-bd48-4ed7-92ca-dfeb80520f74/public_url' },
  { n: 'CompTIA Network+', i: 'CompTIA', d: 'Jun 2025', c: 'net', key: true, url: 'https://www.credly.com/badges/50d61230-fa7a-4acf-a818-8e2a839bf223/public_url' },
  { n: 'Microsoft Certified: Azure AI Fundamentals (AI-900)', i: 'Microsoft', d: 'Jun 2025', c: 'ai', key: true, url: 'https://www.credly.com/badges/4b029bf0-e0dd-473a-8d3c-95e822de2b19/public_url' },
  { n: 'Microsoft Certified: Security, Compliance & Identity Fundamentals (SC-900)', i: 'Microsoft', d: 'Jun 2025', c: 'cloud', key: true, url: 'https://www.credly.com/badges/5cf50853-fba0-48e1-9a8f-de430399fde0/public_url' },
  { n: 'Certified Ethical Hacker (CEH): Master', i: 'EC-Council', d: 'Nov 2024', c: 'off', key: true },
  { n: 'Certified Ethical Hacker (CEH): Practical', i: 'EC-Council', d: 'Nov 2024', c: 'off', key: true },
  { n: 'Certified Ethical Hacker (CEH)', i: 'EC-Council', d: 'Nov 2024', c: 'off', key: true },
  { n: 'Certified AppSec Practitioner (CAP)', i: 'The SecOps Group', d: 'Jul 2024', c: 'off', key: true, url: 'https://candidate.speedexam.net/certificate.aspx?SSTATE=am4131EniU8ntjp4bO5mXZUqVJtGhwdq4prcS8fzrsPveVRysPfypEKptDRJP%2F00cRk%2FNse2Q0sXnHPaDfEdThxn3MRNfMan%2BioWqXDdBY0%3D' },

  { n: 'Advent of Cyber 2026', i: 'TryHackMe', d: 'Jan 2027', c: 'off', url: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-T55EGUXULN.pdf' },
  { n: 'AI-Powered Web App Hacking', i: 'Hack Smarter Labs', d: 'Dec 2026', c: 'off', url: 'https://www.hacksmarter.org/completion/836d76f6e87f1e18' },
  { n: 'Web App Pentesting', i: 'Hack Smarter Labs', d: 'Dec 2026', c: 'off', url: 'https://www.hacksmarter.org/completion/fbf2cc37bacb6452' },
  { n: 'External Pentest Playbook', i: 'TCM Security', d: 'Nov 2026', c: 'off' },
  { n: 'Linux Privilege Escalation', i: 'TCM Security', d: 'Nov 2026', c: 'off' },
  { n: 'Windows Privilege Escalation', i: 'TCM Security', d: 'Nov 2026', c: 'off' },
  { n: 'Practical Ethical Hacking', i: 'TCM Security', d: 'Nov 2026', c: 'off' },
  { n: '[PEN1] Complete Offensive Pentesting', i: 'Bitten Tech', d: 'Nov 2026', c: 'off' },
  { n: '[PAD1] Active Directory for Pentesters: Red Teaming on Windows Domains', i: 'Bitten Tech', d: 'Nov 2026', c: 'off' },
  { n: '[WINPE1] Windows Privilege Escalation for Offensive Pentesting', i: 'Bitten Tech', d: 'Nov 2026', c: 'off' },
  { n: 'Foundations of Ethical Hacking', i: 'Hack Smarter Labs', d: 'Nov 2026', c: 'off', url: 'https://www.hacksmarter.org/completion/700ecfa4db27345b' },
  { n: 'What Is Hack Smarter?', i: 'Hack Smarter Labs', d: 'Nov 2026', c: 'other', url: 'https://www.hacksmarter.org/completion/555da37a4b79a045' },
  { n: 'CompTIA Pentest+ Learning Path', i: 'TryHackMe', d: 'Oct 2026', c: 'off', url: 'https://tryhackme.com/certificate/THM-32LGVYNWGZ' },
  { n: '[LINPE1] Linux Privilege Escalation for Offensive Pentesting', i: 'Bitten Tech', d: 'Oct 2026', c: 'off' },
  { n: '[BASH1] Shell Scripting for Automation', i: 'Bitten Tech', d: 'Oct 2026', c: 'prog' },
  { n: 'AWS Skill Builder Exam Prep: AI Business Strategist', i: 'Amazon Web Services', d: 'Oct 2026', c: 'ai' },
  { n: 'AWS Certified AI Business Strategist (course)', i: 'Udemy', d: 'Oct 2026', c: 'ai', url: 'https://www.udemy.com/certificate/UC-45f5dd24-f2d6-4093-9156-a51cf6df7f43/' },
  { n: 'Practical Security Fundamentals', i: 'TCM Security', d: 'Sep 2026', c: 'def' },
  { n: 'Linux 100', i: 'TCM Security', d: 'Sep 2026', c: 'prog' },
  { n: 'Summer SkillUp: AI-ML Workshop', i: 'GeeksforGeeks', d: 'Jun 2026', c: 'ai' },
  { n: 'Drone Forensics', i: 'Qubits Tensors', d: 'Jun 2026', c: 'def' },
  { n: 'AI Skills Fest 2026', i: 'Microsoft', d: 'Jun 2026', c: 'ai', url: 'https://www.credly.com/badges/3ab0df22-feb5-4391-9ea6-76dbc22b4c00/public_url' },
  { n: 'Solve for Tomorrow', i: 'Samsung', d: 'Jun 2026', c: 'other' },
  { n: 'Vulnerability Management Foundations', i: 'Qualys', d: 'May 2026', c: 'def' },
  { n: 'Claude 101', i: 'Anthropic', d: 'Mar 2026', c: 'ai', url: 'https://verify.skilljar.com/c/5qxgya6x2zta' },
  { n: 'DevOps, Cloud Computing & Cyber Security Masterclass', i: 'Scaler', d: 'Mar 2026', c: 'cloud' },
  { n: 'CloudSEK External Threat Monitoring Solutions', i: 'CloudSEK', d: 'Mar 2026', c: 'def' },
  { n: 'Student SOC Program Foundations', i: 'Microsoft', d: 'Feb 2026', c: 'def' },
  { n: 'Cyber Security 101 (SEC1)', i: 'TryHackMe', d: 'Feb 2026', c: 'def', url: 'https://www.credly.com/badges/57ad42b8-211d-41fe-a981-6f2f8b1f4093' },
  { n: 'Web Fundamentals', i: 'TryHackMe', d: 'Feb 2026', c: 'off' },
  { n: 'Advent of Cyber 2025', i: 'TryHackMe', d: 'Jan 2026', c: 'off' },
  { n: 'Learn To LinkedIn', i: 'WebVeda', d: 'Dec 2025', c: 'other' },
  { n: 'McKinsey Forward Program', i: 'McKinsey & Company', d: 'Dec 2025', c: 'other', url: 'https://www.credly.com/badges/63ad478c-edf5-4dbc-8fe4-25fa05b73d00/public_url' },
  { n: 'Programming 100: Fundamentals', i: 'TCM Security', d: 'Dec 2025', c: 'prog' },
  { n: 'Programming in Java', i: 'Vityarthi', d: 'Nov 2025', c: 'prog' },
  { n: 'Jr Penetration Tester', i: 'TryHackMe', d: 'Nov 2025', c: 'off', url: 'https://tryhackme.com/certificate/THM-AAG8GD8CIR' },
  { n: 'Cloud Foundations & Management (ICCA)', i: 'INE Security', d: 'Oct 2025', c: 'cloud' },
  { n: 'Fundamentals of Cloud Identity, Security & Compliance', i: 'INE Security', d: 'Oct 2025', c: 'cloud' },
  { n: 'Cloud Management Concepts', i: 'INE Security', d: 'Oct 2025', c: 'cloud' },
  { n: 'Cloud Foundations', i: 'INE Security', d: 'Oct 2025', c: 'cloud' },
  { n: 'CompTIA Security+ (course)', i: 'Udemy', d: 'Oct 2025', c: 'def', url: 'https://ude.my/UC-9d81921c-a5ab-4ca0-959d-4ab00d9763a2' },
  { n: 'UST GenCyS 2025', i: 'UST', d: 'Aug 2025', c: 'other' },
  { n: 'Assessment Methodologies: Footprinting & Scanning', i: 'INE Security', d: 'Aug 2025', c: 'off' },
  { n: '[EHCS] TechHacker Ethical Hacking and Cyber Security', i: 'Bitten Tech', d: 'Jul 2025', c: 'off' },
  { n: 'Assessment Methodologies: Information Gathering CTF 1', i: 'INE Security', d: 'Jul 2025', c: 'off' },
  { n: 'Assessment Methodologies: Footprinting and Scanning CTF 1', i: 'INE Security', d: 'Jul 2025', c: 'off' },
  { n: 'Assessment Methodologies: Information Gathering', i: 'INE Security', d: 'Jul 2025', c: 'off' },
  { n: 'TheTechUnique Cyber Security Professional', i: 'TheTechUnique Academy', d: 'Jul 2025', c: 'off' },
  { n: 'Cyber Security 101', i: 'TryHackMe', d: 'Jul 2025', c: 'def', url: 'https://tryhackme.com/certificate/THM-UM0VTQWBPA' },
  { n: 'Cyber Forensics and Investigation', i: 'Craw Security', d: 'Jul 2025', c: 'def' },
  { n: 'CompTIA Network+ (course)', i: 'Udemy', d: 'Jun 2025', c: 'net' },
  { n: 'End Point Security', i: 'Craw Security', d: 'Jun 2025', c: 'def' },
  { n: 'AWS Certified Cloud Practitioner (course)', i: 'Udemy', d: 'Jun 2025', c: 'cloud' },
  { n: 'OSINTCon 2025', i: 'OSINTCon', d: 'Jun 2025', c: 'def', url: 'https://credsverse.com/credentials/68c77902-66b9-45bb-b525-61bc04ddcc27' },
  { n: 'Python Foundation', i: 'Infosys Springboard', d: 'May 2025', c: 'prog' },
  { n: 'Marketing Analytics', i: 'NPTEL', d: 'May 2025', c: 'other' },
  { n: 'Java Foundations Associate', i: 'Oracle', d: 'Apr 2025', c: 'prog' },
  { n: 'Raspberry Pi Essential Training', i: 'LinkedIn Learning', d: 'Apr 2025', c: 'prog', url: 'https://www.linkedin.com/learning/certificates/2ead3f6653be8667e67704dc06a7e16940e20fc929ea376211f564f0fbe10668/' },
  { n: 'Cyber Security Analyst', i: 'IBM', d: 'Apr 2025', c: 'def', url: 'https://courses.ibmcep.cognitiveclass.ai/certificates/a176ec2fed074d5b99afb0308eac99ab' },
  { n: 'Convolutional Neural Networks', i: 'Great Learning', d: 'Apr 2025', c: 'ai', url: 'https://www.mygreatlearning.com/certificate/DPWJTSAI' },
  { n: 'Python Essentials', i: 'Vityarthi', d: 'Mar 2025', c: 'prog' },
  { n: 'Pre Security', i: 'TryHackMe', d: 'Mar 2025', c: 'def', url: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-NAHGWROIRM.pdf' },
  { n: 'Cisco Certified Network Associate (course)', i: 'Craw Security', d: 'Mar 2025', c: 'net' },
  { n: 'Fundamentals of AI and ML', i: 'Vityarthi', d: 'Feb 2025', c: 'ai' },
  { n: 'AWS Associate', i: 'Craw Security', d: 'Feb 2025', c: 'cloud' },
  { n: 'IoT Pentesting', i: 'Craw Security', d: 'Jan 2025', c: 'off' },
  { n: 'ISC2 Candidate', i: 'ISC2', d: 'Nov 2024', c: 'def', url: 'https://www.credly.com/badges/bd99d6c7-28a0-42f4-80b9-1a5bdda5bdc3/linked_in_profile' },
  { n: 'AWS Certified Cloud Practitioner (course)', i: 'GeeksforGeeks', d: 'Oct 2024', c: 'cloud', url: 'https://www.geeksforgeeks.org/certificate/2eaad18dda5af7eb89f3de8f13fa784c' },
  { n: 'Ethical Hacking', i: 'Craw Security', d: 'Sep 2024', c: 'off' },
  { n: 'Super Trader VIP: Equity & Derivatives Trading', i: 'StockWiz Technologies', d: 'Sep 2024', c: 'other' },
  { n: 'IMSI Catcher: Mobile Tower Hacking', i: 'Cyber Octopus', d: 'Aug 2024', c: 'off' },
  { n: 'SS7 Attack Vulnerabilities', i: 'Cyber Octopus', d: 'Aug 2024', c: 'off' },
  { n: 'Ethical Hacking', i: 'Cyber Octopus', d: 'Aug 2024', c: 'off' },
  { n: 'Azure Fundamentals Cloud Skill Challenge', i: 'Microsoft Imagine Cup', d: 'Jun 2024', c: 'cloud' },
  { n: 'Introduction to Critical Infrastructure Protection', i: 'OPSWAT Academy', d: 'May 2024', c: 'def', url: 'https://learn.opswatacademy.com/certificate/J918Rvw7Bw' },
  { n: 'Cloud Computing', i: 'NPTEL', d: 'May 2024', c: 'cloud' },
  { n: 'Arcade Carnival', i: 'Google Cloud', d: 'Feb 2024', c: 'cloud', url: 'https://www.cloudskillsboost.google/public_profiles/b236a612-2bdb-4cec-9530-3a1cc34955a1/badges/8072001' },
  { n: 'Web Server Pentesting', i: 'Shield Net Security', d: 'Feb 2024', c: 'off' },
  { n: 'Analyzing and Visualizing Data with Microsoft Power BI', i: 'Skill Nation', d: 'Jan 2024', c: 'other' },
  { n: 'The Bits and Bytes of Computer Networking', i: 'Google · Coursera', d: 'Dec 2023', c: 'net', url: 'https://coursera.org/share/bd5a92173c6f0b85530dfa9d132b83d3' },
  { n: 'Cyber Hygiene Practitioner', i: 'MeitY (Govt. of India)', d: 'Nov 2023', c: 'def' },
  { n: 'Kali Linux', i: 'Shield Net Security', d: 'Nov 2023', c: 'off' },
  { n: 'MATLAB Onramp', i: 'MathWorks', d: 'Sep 2022', c: 'prog' }
];

/* Highlighted certifications (the big cards above the list), in display order. */
window.CERT_FEATURED = [
  { s: 'OSCP+',     n: 'OffSec Certified Professional+',            i: 'OffSec',       d: 'Dec 2026', url: 'https://credentials.offsec.com/122cd1ee-f9f3-411f-bf6e-58fb8d64fcd1', img: 'assets/img/certs/oscp-plus.webp', iw: 1000, ih: 773 },
  { s: 'PNPT',      n: 'Practical Network Penetration Tester',      i: 'TCM Security', d: 'Nov 2026', url: 'https://certified.tcm-sec.com/494482db-316d-4752-a0a1-2a803d1b2e39#acc.JvBGpa2s', img: 'assets/img/certs/pnpt.webp', iw: 1000, ih: 773 },
  { s: 'eCPPT',     n: 'Certified Professional Penetration Tester', i: 'INE Security', d: 'Nov 2026', url: 'https://certs.ine.com/b680f15b-7f78-44bf-a835-98d2e45f819a#acc.9Wqa7Ayj', img: 'assets/img/certs/ecppt.webp', iw: 1000, ih: 773 },
  { s: 'Security+', n: 'CompTIA Security+',                         i: 'CompTIA',      d: 'Oct 2025', url: 'https://www.credly.com/badges/d85918c8-1406-4ab2-b8ed-068ef418d6d8/public_url', img: 'assets/img/certs/security-plus.webp', iw: 1000, ih: 773, badge: 'assets/img/certs/security-plus-badge.webp', bw: 260, bh: 247 },
  { s: 'SAA',       n: 'Solutions Architect – Associate',           i: 'AWS',          d: 'Oct 2025', url: 'https://www.credly.com/badges/f673cefa-4974-4104-97aa-9ba8b375a230', img: 'assets/img/certs/aws-saa.webp', iw: 1000, ih: 770, badge: 'assets/img/certs/aws-saa-badge.webp', bw: 225, bh: 260 },
  { s: 'CCNA',      n: 'Cisco Certified Network Associate',         i: 'Cisco',        d: 'Jun 2025', url: 'https://www.credly.com/badges/22251836-bd48-4ed7-92ca-dfeb80520f74/public_url', img: 'assets/img/certs/ccna.webp', iw: 1000, ih: 772, badge: 'assets/img/certs/ccna-badge.webp', bw: 260, bh: 167 },
  { s: 'CEH',       n: 'Certified Ethical Hacker: Theory + Practical', i: 'EC-Council', d: 'Nov 2024', img: 'assets/img/certs/ceh-master.webp', iw: 1000, ih: 1271, badge: 'assets/img/certs/ceh-badge.webp', bw: 260, bh: 260 },
  { s: 'AIBS',      n: 'AI Business Strategist',                    i: 'AWS',          d: 'Oct 2026', url: 'https://www.credly.com/badges/16b045e3-61d5-4eea-9599-c5d8646f3453/public_url', img: 'assets/img/certs/aws-aibs.webp', iw: 1000, ih: 772, badge: 'assets/img/certs/aws-aibs-badge.webp', bw: 194, bh: 260 },
  { s: 'Network+',  n: 'CompTIA Network+',                          i: 'CompTIA',      d: 'Jun 2025', url: 'https://www.credly.com/badges/50d61230-fa7a-4acf-a818-8e2a839bf223/public_url', img: 'assets/img/certs/network-plus.webp', iw: 1000, ih: 772, badge: 'assets/img/certs/network-plus-badge.webp', bw: 260, bh: 247 },
  { s: 'CHFI',      n: 'Computer Hacking Forensic Investigator',    i: 'EC-Council',   d: 'Jun 2025', img: 'assets/img/certs/chfi.webp', iw: 1000, ih: 787, badge: 'assets/img/certs/chfi-badge.webp', bw: 260, bh: 186 },
  { s: 'SEC1',      n: 'Cyber Security 101',                        i: 'TryHackMe',    d: 'Feb 2026', url: 'https://www.credly.com/badges/57ad42b8-211d-41fe-a981-6f2f8b1f4093', img: 'assets/img/certs/thm-sec1.webp', iw: 1000, ih: 644, badge: 'assets/img/certs/thm-sec1-badge.webp', bw: 217, bh: 260 },
  { s: 'ICCA',      n: 'INE Certified Cloud Associate',             i: 'INE Security', d: 'Oct 2025', url: 'https://certs.ine.com/7e3d1d03-00d0-46de-b536-99f2daee89f8', img: 'assets/img/certs/icca.webp', iw: 1000, ih: 772, badge: 'assets/img/certs/icca-badge.webp', bw: 199, bh: 260 },
  { s: 'PJPT',      n: 'Practical Junior Penetration Tester',       i: 'TCM Security', d: 'Nov 2026', url: 'https://certified.tcm-sec.com/eacd382d-bbd8-4d27-bbb6-a9e15260c184?key=087a6d996b1ced9f85ec96e7b168c21d3c27672e45eb76ca128d45e3e5252fe2#acc.0qQS4xTs', badge: 'assets/img/certs/pjpt-badge.webp', bw: 259, bh: 260 },
  { s: 'eJPT',      n: 'Junior Penetration Tester',                 i: 'INE Security', d: 'Oct 2026', url: 'https://certs.ine.com/179f7f30-bc40-491d-8bcc-e607e4a8e513#acc.mp04C7XH', badge: 'assets/img/certs/ejpt-badge.webp', bw: 185, bh: 240 },
  { s: 'CCP',       n: 'Cloud Practitioner',                        i: 'AWS',          d: 'Jun 2025', url: 'https://www.credly.com/badges/88476b83-fc1e-49fb-b2b7-652a4fabf2e2/public_url', badge: 'assets/img/certs/aws-ccp-badge.webp', bw: 225, bh: 260 },
  { s: 'SC-900',    n: 'Security, Compliance & Identity Fundamentals', i: 'Microsoft', d: 'Jun 2025', url: 'https://www.credly.com/badges/5cf50853-fba0-48e1-9a8f-de430399fde0/public_url', badge: 'assets/img/certs/sc-900-badge.webp', bw: 252, bh: 260 },
  { s: 'AI-900',    n: 'Azure AI Fundamentals',                     i: 'Microsoft',    d: 'Jun 2025', url: 'https://www.credly.com/badges/4b029bf0-e0dd-473a-8d3c-95e822de2b19/public_url', badge: 'assets/img/certs/ai-900-badge.webp', bw: 252, bh: 260 },
  { s: 'AZ-900',    n: 'Azure Fundamentals',                        i: 'Microsoft',    d: 'Jun 2026', url: 'https://learn.microsoft.com/api/credentials/share/en-us/89720216/B7608BA90A7B0A64?sharingId=834497DC613889F0', badge: 'assets/img/certs/az-900-badge.webp', bw: 252, bh: 260 },
];

/* ---------- render highlighted ---------- */
(() => {
  const box = document.getElementById('cert-feature');
  if (!box) return;
  const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  box.innerHTML = window.CERT_FEATURED.map(c => {
    const tag = c.url ? 'a' : 'div';
    const zoom = !c.url && c.img; /* no verify link but has a certificate image -> click to pop out */
    const attrs = c.url
      ? ` href="${esc(c.url)}" target="_blank" rel="noopener" title="Verify credential"`
      : (zoom ? ` role="button" tabindex="0" title="View certificate" aria-label="${esc(c.n)} certificate" data-zoom="${esc(c.img)}"` : '');
    return `<${tag} class="cf${c.img ? ' cf-big' : ''}${zoom ? ' cf-zoom' : ''}"${attrs}>
      ${c.badge ? `<img class="cf-badge" src="${esc(c.badge)}" alt="${esc(c.s)} badge" width="${c.bw}" height="${c.bh}" loading="lazy">` : '<div class="seal"><svg><use href="#i-shield"/></svg></div>'}
      <div class="cf-iss">${esc(c.i)}</div>
      <div class="name">${esc(c.s)}</div>
      <div class="full">${esc(c.n)}</div>
      ${c.img ? `<img class="cf-img" src="${esc(c.img)}" alt="${esc(c.n)} certificate" width="${c.iw}" height="${c.ih}" loading="lazy">` : ''}
      <div class="by">${esc(c.d)}${c.url ? ' <span class="cf-v">verify ↗</span>' : (zoom ? ' <span class="cf-v">view ↗</span>' : '')}</div>
    </${tag}>`;
  }).join('');

  /* click-to-zoom lightbox for featured certs that have no verify link (CEH, CHFI) */
  let lb = null;
  const buildLb = () => {
    lb = document.createElement('div');
    lb.className = 'cf-lb';
    lb.innerHTML = '<button class="cf-lb-close" type="button" aria-label="Close">&times;</button><img alt="">';
    document.body.appendChild(lb);
    const img = lb.querySelector('img');
    const hide = () => { lb.classList.remove('open'); document.body.style.overflow = ''; setTimeout(() => { img.src = ''; }, 220); };
    lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.cf-lb-close')) hide(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && lb.classList.contains('open')) hide(); });
    lb._show = (src, alt) => { img.src = src; img.alt = alt || ''; document.body.style.overflow = 'hidden'; void lb.offsetWidth; lb.classList.add('open'); };
  };
  /* shared homepage image lightbox: any element with data-zoom (featured certs + the profiles activity image) */
  const open = card => { if (!lb) buildLb(); lb._show(card.dataset.zoom, card.getAttribute('aria-label')); };
  document.addEventListener('click', e => { const card = e.target.closest('[data-zoom]'); if (card) open(card); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('[data-zoom]'); if (!card) return;
    e.preventDefault(); open(card);
  });
})();

/* ---------- render ---------- */
(() => {
  const grid = document.getElementById('cert-grid');
  const filters = document.getElementById('cert-filters');
  const search = document.getElementById('cert-search');
  const more = document.getElementById('cert-more');
  const count = document.getElementById('cert-count');
  if (!grid) return;
  const CATS = window.CERT_CATEGORIES, list = window.CERTS;
  /* the only ones shown before "Show all", in this order */
  const PREVIEW = ['Practical Penetration Testing', 'Jr Penetration Tester', 'Practical Ethical Hacking',
    '[PEN1] Complete Offensive Pentesting', 'Windows Privilege Escalation', 'Linux Privilege Escalation',
    'External Pentest Playbook', 'Advent of Cyber 2026', 'AI-Powered Web App Hacking'];
  const INITIAL = PREVIEW.length;
  const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const M = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
  const when = d => { const [m, y] = d.split(' '); return +y * 100 + (M[m] || 0); };
  const ABBR = { 'OffSec': 'OS', 'TCM Security': 'TCM', 'INE Security': 'INE', 'Amazon Web Services': 'AWS', 'Microsoft': 'MS', 'Microsoft Imagine Cup': 'MS',
    'Oracle': 'OCI', 'TryHackMe': 'THM', 'EC-Council': 'EC', 'CompTIA': 'CT', 'Cisco': 'CS', 'Bitten Tech': 'BT', 'Craw Security': 'CRW', 'Udemy': 'UD',
    'GitHub': 'GH', 'Google Cloud': 'G', 'Google · Coursera': 'G', 'The SecOps Group': 'SO', 'CyberWarFare Labs': 'CWL', 'Hack Smarter Labs': 'HS',
    'LinkedIn Learning': 'in', 'GeeksforGeeks': 'GfG', 'Anthropic': 'A', 'ISC2': 'ISC', 'IBM': 'IBM', 'Cyber Octopus': 'CO', 'Red Team Leaders': 'RTL',
    'Hacker Blueprint': 'HB', 'MeitY (Govt. of India)': 'GoI', 'NPTEL': 'NP', 'MathWorks': 'MW' };
  const LOGO_BY_NAME = {"Practical Junior Penetration Tester (PJPT)": "assets/img/certs/pjpt-badge.webp", "Junior Penetration Tester (eJPT)": "assets/img/certs/ejpt-badge.webp", "INE Certified Cloud Associate (ICCA)": "assets/img/certs/icca-badge.webp", "AWS Certified AI Business Strategist": "assets/img/certs/aws-aibs-badge.webp", "AWS Certified Solutions Architect – Associate": "assets/img/certs/aws-saa-badge.webp", "AWS Certified Cloud Practitioner": "assets/img/certs/aws-ccp-badge.webp", "Microsoft Certified: Azure Fundamentals (AZ-900)": "assets/img/certs/az-900-badge.webp", "Microsoft Certified: Azure AI Fundamentals (AI-900)": "assets/img/certs/ai-900-badge.webp", "Microsoft Certified: Security, Compliance & Identity Fundamentals (SC-900)": "assets/img/certs/sc-900-badge.webp", "CompTIA Security+": "assets/img/certs/security-plus-badge.webp", "CompTIA Network+": "assets/img/certs/network-plus-badge.webp", "Computer Hacking Forensic Investigator (CHFI)": "assets/img/certs/chfi-badge.webp", "Certified Ethical Hacker (CEH): Master": "assets/img/certs/ceh-badge.webp", "Cisco Certified Network Associate (CCNA)": "assets/img/certs/ccna-badge.webp", "Cyber Security 101 (SEC1)": "assets/img/certs/thm-sec1-badge.webp"};
  LOGO_BY_NAME['Certified Ethical Hacker (CEH): Practical'] = LOGO_BY_NAME['Certified Ethical Hacker (CEH)'] = 'assets/img/issuers/ceh.webp';
  LOGO_BY_NAME['AWS Skill Builder Exam Prep: AI Business Strategist'] = 'assets/img/issuers/aws-skill-builder.webp';
  LOGO_BY_NAME['AI Skills Fest 2026'] = 'assets/img/issuers/ai-skills-fest.webp';
  const LOGO_BY_ISSUER = {"OffSec": "assets/img/issuers/offsec.webp", "TCM Security": "assets/img/issuers/tcm.webp", "INE Security": "assets/img/issuers/ine.webp", "Hacker Blueprint": "assets/img/issuers/hackerblueprint.webp", "CyberWarFare Labs": "assets/img/issuers/cwl.webp", "Red Team Leaders": "assets/img/issuers/rtl.webp", "Microsoft": "assets/img/issuers/microsoft.webp", "The SecOps Group": "assets/img/issuers/secops.webp", "Oracle": "assets/img/issuers/oracle.webp", "Bitten Tech": "assets/img/issuers/bitten.webp", "Hack Smarter Labs": "assets/img/issuers/hacksmarter.webp", "TryHackMe": "assets/img/issuers/tryhackme.webp", "Udemy": "assets/img/issuers/udemy.webp", "GeeksforGeeks": "assets/img/issuers/gfg.webp", "Samsung": "assets/img/issuers/samsung.webp", "Qualys": "assets/img/issuers/qualys.webp", "Anthropic": "assets/img/issuers/anthropic.webp", "Scaler": "assets/img/issuers/scaler.webp", "CloudSEK": "assets/img/issuers/cloudsek.webp", "WebVeda": "assets/img/issuers/webveda.webp", "McKinsey & Company": "assets/img/issuers/mckinsey-forward.webp", "Vityarthi": "assets/img/issuers/vityarthi.webp", "UST": "assets/img/issuers/ust.webp", "TheTechUnique Academy": "assets/img/issuers/techunique.webp", "Craw Security": "assets/img/issuers/craw.webp", "OSINTCon": "assets/img/issuers/osintcon.webp", "Infosys Springboard": "assets/img/issuers/infosys.webp", "NPTEL": "assets/img/issuers/nptel.webp", "LinkedIn Learning": "assets/img/issuers/linkedin-learning.webp", "IBM": "assets/img/issuers/ibm.webp", "Great Learning": "assets/img/issuers/great-learning.webp", "ISC2": "assets/img/issuers/isc2.webp", "StockWiz Technologies": "assets/img/issuers/stockwiz.webp", "Cyber Octopus": "assets/img/issuers/cyber-octopus.webp", "Microsoft Imagine Cup": "assets/img/issuers/ms-student-ambassador.webp", "OPSWAT Academy": "assets/img/issuers/opswat-icip.webp", "Google Cloud": "assets/img/issuers/google-cloud.webp", "Shield Net Security": "assets/img/issuers/shield-net.webp", "MeitY (Govt. of India)": "assets/img/issuers/meity.webp", "Qubits Tensors": "assets/img/issuers/qubits-tensors.webp", "Skill Nation": "assets/img/issuers/skill-nation.webp", "Google · Coursera": "assets/img/issuers/coursera.webp", "MathWorks": "assets/img/issuers/mathworks.webp"};
  const logoOf = c => c.badge || LOGO_BY_NAME[c.n] || LOGO_BY_ISSUER[c.i];
  const abbr = i => ABBR[i] || i.split(/\s+/).map(w => w[0]).join('').slice(0, 3).toUpperCase();

  /* priority order: most recognised first; anything not listed follows by key status, then date */
  const PRIORITY = ["OffSec Certified Professional+ (OSCP+)", "OffSec Certified Professional (OSCP)", "Practical Network Penetration Tester (PNPT)", "Certified Professional Penetration Tester (eCPPT)", "CompTIA Security+", "Certified Ethical Hacker (CEH): Master", "Cisco Certified Network Associate (CCNA)", "AWS Certified Solutions Architect – Associate", "Certified Ethical Hacker (CEH): Practical", "CompTIA Network+", "Junior Penetration Tester (eJPT)", "Practical Junior Penetration Tester (PJPT)", "Microsoft Certified: Security, Compliance & Identity Fundamentals (SC-900)", "Microsoft Certified: Azure Fundamentals (AZ-900)", "AWS Certified Cloud Practitioner", "AWS Certified AI Business Strategist", "Certified Ethical Hacker (CEH)", "Microsoft Certified: Azure AI Fundamentals (AI-900)", "INE Certified Cloud Associate (ICCA)", "Computer Hacking Forensic Investigator (CHFI)", "Cyber Security 101 (SEC1)", "Practical Penetration Testing", "Jr Penetration Tester", "CompTIA Pentest+ Learning Path", "Practical Ethical Hacking", "[PEN1] Complete Offensive Pentesting", "Windows Privilege Escalation", "[WINPE1] Windows Privilege Escalation for Offensive Pentesting", "Linux Privilege Escalation", "[LINPE1] Linux Privilege Escalation for Offensive Pentesting", "[PAD1] Active Directory for Pentesters: Red Teaming on Windows Domains", "External Pentest Playbook", "[BASH1] Shell Scripting for Automation", "CloudSEK External Threat Monitoring Solutions", "Cyber Security Analyst", "AWS Skill Builder Exam Prep: AI Business Strategist", "Linux 100", "Programming 100: Fundamentals", "Certified Network Security Practitioner (CNSP)", "Certified AppSec Practitioner (CAP)", "Certified Blue Team Fundamentals (BTF)", "Certified Cyber Security Analyst (C3SA)", "Certified Network Security Fundamentals (CNSF)", "GitHub Foundations", "OCI Certified Generative AI Professional", "OCI Certified Architect Associate", "OCI 2025 Certified AI Foundations Associate", "OCI Certified Foundations Associate", "Vulnerability Management Foundations", "Student SOC Program Foundations"];
  /* already shown as highlighted tiles above: in the default view they go to the end of the list */
  const FEATURED_FULL = new Set(["OffSec Certified Professional+ (OSCP+)", "Practical Network Penetration Tester (PNPT)", "Certified Professional Penetration Tester (eCPPT)", "CompTIA Security+", "CompTIA Network+", "Certified Ethical Hacker (CEH): Master", "Certified Ethical Hacker (CEH): Practical", "Certified Ethical Hacker (CEH)", "Computer Hacking Forensic Investigator (CHFI)", "Practical Junior Penetration Tester (PJPT)", "Junior Penetration Tester (eJPT)", "INE Certified Cloud Associate (ICCA)", "Cyber Security 101 (SEC1)", "AWS Certified Solutions Architect – Associate", "AWS Certified AI Business Strategist", "AWS Certified Cloud Practitioner", "Cisco Certified Network Associate (CCNA)", "Microsoft Certified: Security, Compliance & Identity Fundamentals (SC-900)", "Microsoft Certified: Azure AI Fundamentals (AI-900)", "Microsoft Certified: Azure Fundamentals (AZ-900)"]);
  const rank = c => { const r = PRIORITY.indexOf(c.n); return r < 0 ? 1e4 : r; };
  const sorted = list.map((c, idx) => ({ ...c, idx })).sort((a, b) => rank(a) - rank(b) || (b.key ? 1 : 0) - (a.key ? 1 : 0) || when(b.d) - when(a.d) || a.idx - b.idx);
  grid.innerHTML = sorted.map(c => {
    const col = (CATS[c.c] || CATS.other).color;
    const tag = c.url ? 'a' : 'div';
    const attrs = c.url ? ` href="${esc(c.url)}" target="_blank" rel="noopener" title="Verify credential"` : '';
    return `<${tag} class="cert${c.key ? ' key' : ''}" data-n="${esc(c.n)}" data-c="${c.c}" data-q="${esc((c.n + ' ' + c.i).toLowerCase())}" style="--c:${col}"${attrs}>
      ${logoOf(c) ? `<img class="dot dot-badge" src="${esc(logoOf(c))}" alt="" loading="lazy">` : `<span class="dot">${esc(abbr(c.i))}</span>`}
      <div class="cert-txt"><div class="name">${esc(c.n)}</div><div class="by">${esc(c.i)} · ${esc(c.d)}${c.url ? ' <span class="verify">· verify ↗</span>' : ''}</div></div>
    </${tag}>`;
  }).join('');

  const cards = [...grid.children];
  const pre = PREVIEW.map(n => cards.find(el => el.dataset.n === n)).filter(Boolean), rest = cards.filter(el => !pre.includes(el));
  const defaultCards = [...pre, ...rest.filter(el => !FEATURED_FULL.has(el.dataset.n)), ...rest.filter(el => FEATURED_FULL.has(el.dataset.n))];
  let order = null;
  const counts = list.reduce((a, c) => (a[c.c] = (a[c.c] || 0) + 1, a), {});
  filters.innerHTML = `<button class="filter on" data-cf="all">all <span>${list.length}</span></button>` +
    Object.keys(CATS).filter(k => counts[k]).map(k => `<button class="filter" data-cf="${k}">${esc(CATS[k].label)} <span>${counts[k]}</span></button>`).join('');

  let cat = 'all', q = '', expanded = false;
  const apply = () => {
    const narrowed = cat !== 'all' || q;
    const want = narrowed ? cards : defaultCards;
    if (order !== want) { grid.append(...want); order = want; }
    let shown = 0, matches = 0;
    want.forEach(el => {
      const ok = (cat === 'all' || el.dataset.c === cat) && (!q || el.dataset.q.includes(q));
      if (ok) matches++;
      const vis = ok && (expanded || narrowed || shown < INITIAL);
      if (vis) shown++;
      el.classList.toggle('hide', !vis);
    });
    more.hidden = narrowed || matches <= INITIAL;
    more.querySelector('span').textContent = expanded ? 'Show fewer' : `Show all ${matches} certifications & courses`;
    count.textContent = q || cat !== 'all' ? `${matches} match${matches === 1 ? '' : 'es'}` : `${list.length} total · ${list.filter(c => c.url).length} verifiable`;
  };
  filters.addEventListener('click', e => {
    const b = e.target.closest('[data-cf]'); if (!b) return;
    filters.querySelectorAll('.filter').forEach(x => x.classList.toggle('on', x === b));
    cat = b.dataset.cf; apply();
  });
  search.addEventListener('input', () => { q = search.value.trim().toLowerCase(); apply(); });
  more.addEventListener('click', () => {
    expanded = !expanded; apply();
    if (!expanded) grid.scrollIntoView({ block: 'start' });
  });
  apply();
})();
