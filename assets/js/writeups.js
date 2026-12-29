/* CTF / lab writeups - generated from the Obsidian vault by build_writeups.py */
window.WRITEUPS = [
  {
    "slug": "htb-certified",
    "read": 11,
    "name": "HTB Certified",
    "platform": "Hack The Box",
    "os": "Windows",
    "cat": "ad",
    "catLabel": "Active Directory",
    "diff": "Medium",
    "date": "2026-10-29",
    "path": [
      "BloodHound",
      "WriteOwner ACL chain",
      "Shadow Credentials",
      "ADCS ESC9",
      "Domain Admin"
    ],
    "tags": [
      "Active Directory",
      "BloodHound",
      "ACL Abuse",
      "Shadow Credentials",
      "ADCS ESC9",
      "Pass-the-Hash"
    ]
  },
  {
    "slug": "htb-cicada",
    "read": 6,
    "name": "HTB Cicada",
    "platform": "Hack The Box",
    "os": "Windows",
    "cat": "ad",
    "catLabel": "Active Directory",
    "diff": "Easy",
    "date": "2024-08-26",
    "path": [
      "Guest SMB",
      "RID brute + spray",
      "creds in LDAP & shares",
      "SeBackupPrivilege",
      "NTDS dump"
    ],
    "tags": [
      "Active Directory",
      "Password Spray",
      "Credential Hunting",
      "SeBackupPrivilege",
      "NTDS"
    ]
  },
  {
    "slug": "ad-chain-crosslink",
    "read": 44,
    "name": "Hacker Blueprint AD Chain: Crosslink",
    "platform": "AD Lab · Multi-host",
    "os": "Windows",
    "cat": "ad",
    "catLabel": "Active Directory",
    "diff": "",
    "date": "",
    "path": [
      "foothold client",
      "service abuse → SYSTEM",
      "pivot to internal subnet",
      "NTLM relay",
      "second client",
      "Domain Controller"
    ],
    "tags": [
      "Active Directory",
      "Pivoting",
      "Tunneling",
      "NTLM Relay",
      "Lateral Movement"
    ]
  },
  {
    "slug": "pg-squid",
    "read": 8,
    "name": "OffSec Squid",
    "platform": "OffSec PG",
    "os": "Windows",
    "cat": "windows",
    "catLabel": "Windows",
    "diff": "Hard",
    "date": "2026-09-12",
    "path": [
      "Squid proxy port scan",
      "phpMyAdmin",
      "SQLi web-shell upload",
      "FullPowers",
      "GodPotato (SeImpersonate)",
      "SYSTEM"
    ],
    "tags": [
      "Windows",
      "Squid Proxy",
      "phpMyAdmin",
      "SeImpersonate",
      "GodPotato"
    ]
  },
  {
    "slug": "pg-craft",
    "read": 9,
    "name": "OffSec Craft",
    "platform": "OffSec PG",
    "os": "Windows",
    "cat": "windows",
    "catLabel": "Windows",
    "diff": "",
    "date": "2026-08-09",
    "path": [
      "resume upload (ODT only)",
      "LibreOffice Basic macro",
      "reverse shell",
      "SeImpersonate",
      "GodPotato",
      "SYSTEM"
    ],
    "tags": [
      "Windows",
      "Client-Side",
      "Macro",
      "SeImpersonate",
      "GodPotato"
    ]
  },
  {
    "slug": "thm-relevant",
    "read": 11,
    "name": "THM Relevant",
    "platform": "TryHackMe",
    "os": "Windows",
    "cat": "windows",
    "catLabel": "Windows",
    "diff": "",
    "date": "2026-10-19",
    "path": [
      "anonymous SMB share",
      "writable share served by IIS",
      "ASPX web shell",
      "SeImpersonate",
      "PrintSpoofer",
      "SYSTEM"
    ],
    "tags": [
      "Windows",
      "SMB",
      "IIS",
      "SeImpersonate",
      "PrintSpoofer"
    ]
  },
  {
    "slug": "thm-internal",
    "read": 14,
    "name": "THM Internal",
    "platform": "TryHackMe",
    "os": "Linux",
    "cat": "linux",
    "catLabel": "Linux",
    "diff": "",
    "date": "2026-10-19",
    "path": [
      "WPScan brute",
      "theme-editor RCE",
      "creds → aubreanna",
      "SSH tunnel to Jenkins",
      "PwnKit (CVE-2021-4034)",
      "root"
    ],
    "tags": [
      "Linux",
      "WordPress",
      "Pivoting",
      "Jenkins",
      "CVE-2021-4034"
    ]
  },
  {
    "slug": "pg-sosimple",
    "read": 16,
    "name": "OffSec SoSimple",
    "platform": "OffSec PG",
    "os": "Linux",
    "cat": "linux",
    "catLabel": "Linux",
    "diff": "",
    "date": "2026-07-18",
    "path": [
      "WPScan",
      "Social Warfare RCE (CVE-2019-9978)",
      "leaked SSH key",
      "sudo service",
      "sudo script",
      "root"
    ],
    "tags": [
      "Linux",
      "WordPress",
      "CVE-2019-9978",
      "SSH Key Reuse",
      "Sudo Abuse"
    ]
  },
  {
    "slug": "pg-dc-1",
    "read": 19,
    "name": "OffSec DC-1",
    "platform": "OffSec PG",
    "os": "Linux",
    "cat": "linux",
    "catLabel": "Linux",
    "diff": "",
    "date": "2026-07-15",
    "path": [
      "Drupal 7",
      "Drupalgeddon2 (CVE-2018-7600)",
      "reverse shell",
      "SUID find",
      "root"
    ],
    "tags": [
      "Linux",
      "Drupal",
      "CVE-2018-7600",
      "SUID",
      "GTFOBins"
    ]
  },
  {
    "slug": "aws-vpc-ec2",
    "read": 11,
    "name": "AWS VPC & EC2",
    "platform": "AWS Lab",
    "os": "Cloud",
    "cat": "cloud",
    "catLabel": "AWS",
    "diff": "",
    "date": "2025-07-25",
    "path": [
      "custom VPC",
      "two subnets",
      "internet gateway",
      "NAT gateway",
      "route tables",
      "EC2"
    ],
    "tags": [
      "AWS",
      "VPC",
      "EC2",
      "NAT Gateway",
      "Security Groups"
    ]
  },
  {
    "slug": "aws-iam-role",
    "read": 8,
    "name": "AWS IAM Roles",
    "platform": "AWS Lab",
    "os": "Cloud",
    "cat": "cloud",
    "catLabel": "AWS",
    "diff": "",
    "date": "2025-07-06",
    "path": [
      "trust policy",
      "S3 role",
      "inline sts:AssumeRole policy",
      "switch role",
      "S3 access"
    ],
    "tags": [
      "AWS",
      "IAM",
      "STS",
      "AssumeRole",
      "S3"
    ]
  },
  {
    "slug": "aws-load-balancer",
    "read": 8,
    "name": "AWS Load Balancer & Auto Scaling",
    "platform": "AWS Lab",
    "os": "Cloud",
    "cat": "cloud",
    "catLabel": "AWS",
    "diff": "",
    "date": "2025-07-31",
    "path": [
      "VPC across two zones",
      "target group",
      "application load balancer",
      "launch template",
      "auto scaling group",
      "self-healing test"
    ],
    "tags": [
      "AWS",
      "Load Balancer",
      "Auto Scaling",
      "EC2",
      "High Availability"
    ]
  }
];
