/* =========================================================
   PROJECTS — edit this list to add / change projects.

   Images: put one picture per project in  assets/img/projects/
   named after the "img" value below, e.g. assets/img/projects/imsi-catcher.jpg
   (.jpg, .png or .webp all work). Until an image exists, a styled
   placeholder is shown instead.
   ========================================================= */
window.PROJECT_CATEGORIES = {
  ai:      'AI Security',
  exploit: 'Exploit Dev',
  net:     'Network & AppSec',
  rf:      'Wireless & RF',
  malware: 'Malware Analysis',
  siem:    'Detection & SIEM',
  dfir:    'Forensics',
  iot:     'IoT & Embedded',
  infra:   'Linux & Infra',
  data:    'Data Analytics'
};

window.PROJECTS = [
  { title: 'AI-Powered Cybersecurity Automation with ShellGPT & OpenAI API', repo: 'ai-pentest-automation-shellgpt', cat: 'ai', img: 'ai-pentest-shellgpt',
    desc: 'Natural-language-to-shell command generation for recon, scanning and supervised exploitation — every command gated behind a human execute / describe / abort prompt.',
    tags: ['ShellGPT', 'OpenAI API', 'Bash'] },
  { title: 'WordPress Reflex Gallery Plugin RCE — CVE-2015-1201 PoC', repo: 'CVE-2015-1201-wordpress-Reflex-Gallery-plugin-RCE-PoC', cat: 'exploit', img: 'cve-2015-1201',
    desc: 'Python proof of concept for an unauthenticated file-upload flaw — from no login to code execution as the web-server user, with root-cause analysis.',
    tags: ['Python', 'WordPress', 'RCE'] },
  { title: 'Bug Bounty Recon Automation', repo: 'bugbounty-recon-automation', cat: 'net', img: 'bugbounty-recon',
    desc: 'One Bash pipeline that chains subdomain enumeration, live-host probing, JS discovery, takeover detection and directory fuzzing.',
    tags: ['Bash', 'Recon', 'CI'] },
  { title: 'Multi-threaded Port Scanner', repo: 'Multi-threaded-Port-Scanner-Python', cat: 'net', img: 'port-scanner',
    desc: "Fast TCP connect scanner in pure Python: threads sweep all 65,535 ports concurrently, resolve hostnames and exit cleanly on Ctrl+C. No external dependencies.",
    tags: ['Python', 'Networking'] },
  { title: 'Wi-Fi Deauthentication & Password Cracking Analysis', repo: 'flipper-zero-wifi-security-assessment', cat: 'rf', img: 'wifi-deauth',
    desc: "Full WPA2-PSK attack chain with a Flipper Zero and an ESP32 running Marauder: recon, deauthentication, EAPOL/PMKID capture and offline cracking with hashcat (mode 22000).",
    tags: ['Flipper Zero', 'Wi-Fi', 'WPA'] },
  { title: 'Wi-Fi Camera MITM Attack Lab', repo: 'wifi-camera-mitm', cat: 'iot', img: 'wifi-camera',
    desc: "ARP-spoofing man-in-the-middle against a Wi-Fi IoT camera with Bettercap, capturing credentials sent over plain HTTP on the LAN, plus hardening advice.",
    tags: ['IoT', 'MITM'] },
  { title: 'Email Spoofing Simulation using Social-Engineer Toolkit', repo: 'email-spoofing-set-lab', cat: 'net', img: 'email-spoofing',
    desc: "Lab demo of SMTP sender forgery with the Social-Engineer Toolkit: a spoofed message reaches a Gmail inbox. Shows how SPF, DKIM and DMARC stop it.",
    tags: ['SET', 'Social Engineering'] },
  { title: 'Wireless HID Attack using Flipper Zero', repo: 'flipper-zero-bluetooth-badusb', cat: 'rf', img: 'wireless-hid',
    desc: "Cable-free keystroke injection: the Flipper Zero poses as a Bluetooth keyboard and runs scripted payloads on Windows 11 and Android 14, exposing the Bluetooth HID trust model.",
    tags: ['Flipper Zero', 'BadUSB', 'Bluetooth'] },
  { title: 'Wi-Fi Credential Harvesting using Flipper Zero + Marauder', repo: 'flipper-zero-evil-portal-wifi-harvesting', cat: 'rf', img: 'evil-portal',
    desc: "Evil-twin access point with a captive-portal phishing page, built on a Flipper Zero and ESP32 running Marauder, harvesting test credentials to SD-card logs. A red-team awareness lab.",
    tags: ['Flipper Zero', 'Marauder', 'Evil Portal'] },
  { title: 'Car Key Fob Replay Attack Vulnerability Analysis', repo: 'Car-Key-Fob-Replay-Attack-Vulnerability-Analysis-Using-HackRF-with-PortaPack-H2-', cat: 'rf', img: 'car-key-fob',
    desc: "Finding a key fob's frequency, then capturing and replaying lock/unlock signals with a HackRF One and PortaPack H2+. Shows why fixed codes fail and how rolling codes defend.",
    tags: ['HackRF', 'PortaPack H2', 'Replay'] },
  { title: 'Drone Signal Interception & Replay Attack', repo: 'drone-rf-security-hackrf', cat: 'rf', img: 'drone-rf-replay',
    desc: "Attack-surface study of a consumer drone's 2.4 GHz control link: signal interception, replay that moves the drone without its controller, and jamming, all with a HackRF One and PortaPack.",
    tags: ['HackRF One', 'PortaPack H2+'] },
  { title: 'RF Message Injection — Simulating the 2024 Lebanon Pager Attack', repo: 'rf-pocsag-pager-injection-poc', cat: 'rf', img: 'pager-injection',
    desc: "Controlled reconstruction of the signalling weakness behind the 2024 Lebanon pager incident: unauthenticated message injection into legacy POCSAG paging with commodity SDR hardware.",
    tags: ['SDR', 'POCSAG', 'HackRF'] },
  { title: 'IMSI Catcher — GSM Network Analysis', repo: 'imsi-catcher-sdr-geolocation', cat: 'rf', img: 'imsi-catcher',
    desc: "Passive GSM 900 analysis with a HackRF One, gr-gsm and Wireshark: decoding broadcast channels, identifying IMSI exposure in 2G and geolocating cell towers through open APIs.",
    tags: ['HackRF', 'DragonOS', 'SigintOS', 'GSM'] },
  { title: 'GPS Spoofing Demonstration using HackRF One', repo: 'gps-spoofing-sdr-aviation-security-research', cat: 'rf', img: 'gps-spoofing',
    desc: "Simulated GPS L1 signal from a HackRF One, fed into a receiver in a shielded setup, convinces it that it sits at IGI Airport, New Delhi. Explores GNSS risk to aviation.",
    tags: ['HackRF One', 'GPS', 'Aviation'] },
  { title: 'Real-Time VoIP Call Interception & Analysis using Wireshark', repo: 'voip-traffic-interception-analysis', cat: 'net', img: 'voip-interception',
    desc: "End-to-end VoIP interception: monitor-mode capture with an Alfa adapter, WPA2 decryption, SIP/RTP isolation in Wireshark and playback of reconstructed calls.",
    tags: ['VoIP', 'Wireshark'] },
  { title: 'VoIP Call Spoofing System using Magnus Billing', repo: 'voip-callerid-spoofing-lab', cat: 'net', img: 'voip-spoofing',
    desc: "Self-hosted Asterisk + MagnusBilling lab on Debian 11 showing how Caller ID is forged over SIP, and how STIR/SHAKEN and SIP over TLS defend against it.",
    tags: ['VoIP', 'Magnus Billing', 'Debian 11'] },
  { title: 'Technical Analysis of Delhi Metro Card using Flipper Zero', repo: 'delhi-metro-desfire-transit-card-flipper-analysis', cat: 'rf', img: 'metro-card',
    desc: "Read-only teardown of a Delhi Metro \"ONE\" card (MIFARE DESFire) with a Flipper Zero: identifiers, memory layout, applications, file system, access control and key configuration.",
    tags: ['Flipper Zero', 'NFC', 'DESFire'] },
  { title: 'GSM, Wi-Fi & Bluetooth Jamming Research', repo: 'hackrf-sdr-gsm-wifi-bluetooth-jammer', cat: 'rf', img: 'rf-jamming',
    desc: "Shielded-lab study of denial-of-service against GSM, Wi-Fi and Bluetooth bands, shaping noise waveforms in GNU Radio Companion and driving them through a HackRF One.",
    tags: ['HackRF', 'GSM', 'Wi-Fi', 'Bluetooth'] },
  { title: 'Real-Time Aircraft Tracking using ADS-B & Mode S Decoding', repo: 'aircraft-tracking-sdr-adsb-mode-s', cat: 'rf', img: 'adsb-tracking',
    desc: "Live aircraft tracking from 1090 MHz ADS-B / Mode S broadcasts with a HackRF in SDRangel and standalone on a PortaPack (Mayhem), down to hand-decoding DF17 frames and CPR positions.",
    tags: ['SDR', 'ADS-B', 'Mode S'] },
  { title: 'Windows RAT Malware Analysis — XWorm', repo: 'Windows-RAT-Malware-Analysis', cat: 'malware', img: 'xworm',
    desc: "Full lifecycle of the XWorm v5.0 RAT in a cloud Windows 11 lab: Azure-hosted C2, SFX-packaged payload, delivery, persistence and remote control, mapped to MITRE ATT&CK with defences.",
    tags: ['Windows', 'RAT', 'XWorm'] },
  { title: 'Android RAT Threat Analysis — CraxsRAT', repo: 'android-rat-threat-report', cat: 'malware', img: 'craxsrat',
    desc: "Defence-oriented threat report on the CraxsRAT Android RAT family: capabilities, attack chain, MITRE ATT&CK (Mobile) mapping, behavioural indicators and mitigations. No malware included.",
    tags: ['Android', 'RAT', 'CraxsRAT'] },
  { title: 'Enterprise-Grade Incident Handling & Threat Investigation with Splunk SIEM', repo: 'splunk-botsv1-incident-investigation', cat: 'siem', img: 'splunk-botsv1',
    desc: 'Full attack-chain reconstruction of an APT web-server compromise in the BOTS v1 dataset, with SPL, IOC enrichment and MITRE ATT&CK mapping.',
    tags: ['Splunk', 'SPL', 'MITRE ATT&CK'] },
  { title: 'Wazuh SIEM Deployment & Threat Detection', repo: 'wazuh-siem-threat-detection-lab', cat: 'siem', img: 'wazuh-siem',
    desc: "Wazuh SIEM/XDR lab collecting Windows and Linux logs: custom rules and decoders, file-integrity monitoring, MITRE ATT&CK alert mapping and PCI DSS reporting, validated with simulated attacks.",
    tags: ['Wazuh', 'SIEM', 'Detection'] },
  { title: 'RAM Forensics with Magnet AXIOM — Volatile Memory Analysis', repo: 'windows-ram-forensics-magnet-axiom', cat: 'dfir', img: 'ram-forensics',
    desc: "Live memory investigation of a Windows 11 host: capture with Magnet RAM Capture, then analysis in AXIOM. Recovered 7,722 artifacts, including web activity, media and in-memory IoCs.",
    tags: ['Magnet AXIOM', 'Memory'] },
  { title: 'Deleted Data Recovery & Forensic Imaging using FTK Imager + Autopsy', repo: 'USB-Forensic-Imaging-and-Data-Recovery-Lab', cat: 'dfir', img: 'usb-forensics',
    desc: "Forensically sound imaging of a USB drive in FTK Imager with hash verification, then recovery of deleted NTFS data in Autopsy, following NIST SP 800-86.",
    tags: ['FTK Imager', 'Autopsy'] },
  { title: 'PX4 Drone Flight Log Forensics', repo: 'uav-forensics-px4-flight-log-analysis', cat: 'dfir', img: 'drone-forensics',
    desc: "End-to-end drone investigation: evidence handling, imaging the Pixhawk SD card, rebuilding PX4 ULog telemetry and court-style reporting, with a zero-dependency Python ULog parser.",
    tags: ['PX4', 'UAV'] },
  { title: "Windows Password & Data Recovery using Hiren's Bootable USB", repo: 'windows-password-bypass-data-recovery', cat: 'dfir', img: 'hirens-recovery',
    desc: "Physical-access attack on Windows with Hiren's BootCD PE: offline account recovery, user-data extraction and deleted-file recovery with Recuva. Shows why BitLocker and Secure Boot matter.",
    tags: ["Hiren's BootCD", 'Windows'] },
  { title: 'Distributed Wi-Fi CSI Human Sensing', repo: 'distributed-wifi-csi-human-sensing', cat: 'iot', img: 'wifi-csi-distributed',
    desc: 'Multi-node Wi-Fi CSI sensing platform for real-time presence detection, motion sensing, occupancy estimation and RF-based environment awareness.',
    tags: ['ESP32-S3', 'RuView', 'Wi-Fi CSI'] },
  { title: 'Wi-Fi CSI Human Radar', repo: 'wifi-csi-human-radar', cat: 'iot', img: 'wifi-csi-radar',
    desc: "Device-free human presence detection and indoor tracking from Wi-Fi Channel State Information: ESP32-S3 nodes stream over WebSockets to a Python backend and live dashboard.",
    tags: ['Wi-Fi CSI', 'Sensing'] },
  { title: 'AI-Powered Smart Door Security System with Facial Recognition', repo: 'AI-Powered-Smart-Door-Security-IoT-Monitoring-System', cat: 'iot', img: 'smart-door',
    desc: "On-device face recognition on a Raspberry Pi 5 (dlib embeddings), ultrasonic door-breach sensing, GPIO alarms and SMTP intrusion alerts with photo evidence. No cloud needed.",
    tags: ['IoT', 'Facial Recognition'] },
  { title: 'Secure IoT Home Automation & Monitoring Platform', repo: 'secure-iot-home-automation', cat: 'iot', img: 'iot-home',
    desc: "Edge-first smart home across Raspberry Pi, ESP32 and Arduino: local automation rules, REST API and web dashboard, Blynk control over TLS, event logging and e-mail alerts.",
    tags: ['IoT', 'Automation'] },
  { title: 'Sensor Interfacing & Data Acquisition using Scientech 2311', repo: 'scientech-2311-sensor-interfacing-lab', cat: 'iot', img: 'sensor-lab',
    desc: "Sensor characterisation on the Scientech 2311 SensorLab: optical, IR, thermal and heart-rate sensors, taken from transducer physics through signal conditioning to ADC capture and plots.",
    tags: ['Sensors', 'Embedded'] },
  { title: 'Intelligent Fill Control System for Water Tanks', repo: 'Intelligent-Fill-Control-System-for-Water-Tanks', cat: 'iot', img: 'water-tank',
    desc: "Raspberry Pi water-tank monitor: ultrasonic level sensing, LED and seven-segment indicators, and readings sent to a remote server for web monitoring.",
    tags: ['Embedded', 'Automation'] },
  { title: 'Bash & Linux Automation', repo: 'bash-linux-automation', cat: 'infra', img: 'bash-automation',
    desc: "Bash automation on Kali Linux: a terminal-startup quote banner, and scheduled tar backups shipped to a remote host over key-based SSH/scp with cron.",
    tags: ['Bash', 'Linux'] },
  { title: 'Cisco Routers, Switches & Server Configuration and Management', repo: 'cisco-enterprise-network-lab', cat: 'infra', img: 'cisco-lab',
    desc: "Hands-on configuration of physical Cisco 2811 routers and Catalyst switches: VLANs, trunking, inter-VLAN and static routing, DHCP/DNS, SSH access and L2/L3 troubleshooting.",
    tags: ['Cisco', 'Networking'] },
  { title: 'Power BI Dashboard — Sales & Order Analytics', repo: 'Power-BI-Dashboard-Sales-Order-Analytics', cat: 'data', img: 'powerbi-dashboard',
    desc: "Interactive Power BI dashboard covering sales, profit, orders, regions, segments and shipping modes, built from data modelling and DAX through to drill-down visuals.",
    tags: ['Power BI', 'Analytics'] }

];

/* ---------- render ---------- */
(() => {
  const grid = document.getElementById('project-grid');
  const filters = document.getElementById('project-filters');
  if (!grid) return;
  const GH = 'https://github.com/Akshit0203/';
  const IMG = 'assets/img/projects/';
  const EXTS = ['jpg', 'png', 'webp', 'jpeg'];
  const INITIAL = 9;
  const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CATS = window.PROJECT_CATEGORIES, list = window.PROJECTS;

  const ICONS = {
    ai: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 10h4v4h-4z"/>',
    exploit: '<path d="M4 17l6-6-6-6M12 19h8"/>',
    siem: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M8 11h6M11 8v6"/>',
    rf: '<path d="M5 12a7 7 0 0 1 14 0M8.5 12a3.5 3.5 0 0 1 7 0"/><circle cx="12" cy="12" r="1"/><path d="M12 13v8M9 21h6"/>',
    net: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="8.5" y="14" width="7" height="7" rx="1.5"/><path d="M6.5 10v2h11v-2M12 12v2"/>',
    dfir: '<path d="M4 4h10l6 6v10H4z"/><path d="M14 4v6h6"/><circle cx="11" cy="15" r="2.5"/><path d="m13 17 2 2"/>',
    malware: '<rect x="8" y="6" width="8" height="12" rx="4"/><path d="M12 6V3M8 10H4M8 14H4M16 10h4M16 14h4M9 18l-2 3M15 18l2 3"/>',
    iot: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    infra: '<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01"/>',
    data: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'
  };
  const icon = c => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[c] || ICONS.exploit}</svg>`;

  grid.innerHTML = list.map((p, i) => {
    const url = GH + p.repo;
    return `<article class="proj reveal" data-cat="${p.cat}" data-i="${i}">
      <a class="proj-img" href="${url}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
        <span class="ph">${icon(p.cat)}<span>${esc(CATS[p.cat])}</span></span>
        <img alt="" loading="lazy" decoding="async" data-base="${IMG + p.img}" data-ext="0" src="${IMG + p.img}.${EXTS[0]}">
      </a>
      <div class="proj-body">
        <p class="kind">${esc(CATS[p.cat])}</p>
        <h3><a href="${url}" target="_blank" rel="noopener">${esc(p.title)}</a></h3>
        ${p.desc ? `<p class="desc">${esc(p.desc)}</p>` : ''}
        <div class="tag-row">${(p.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        <a class="repo" href="${url}" target="_blank" rel="noopener"><svg><use href="#i-gh"/></svg>view repository</a>
      </div>
    </article>`;
  }).join('');

  // image fallback chain: .jpg → .png → .webp → .jpeg → placeholder
  grid.querySelectorAll('.proj-img img').forEach(img => {
    img.addEventListener('load', () => {
      img.parentElement.classList.add('has-img');
      if (img.naturalWidth / img.naturalHeight > 2.3) img.classList.add('wide'); // banners: show whole image
    });
    img.addEventListener('error', () => {
      const n = +img.dataset.ext + 1;
      if (n < EXTS.length) { img.dataset.ext = n; img.src = `${img.dataset.base}.${EXTS[n]}`; }
      else img.remove();
    });
  });

  // filters + show more
  const cards = [...grid.children];
  const counts = list.reduce((a, p) => (a[p.cat] = (a[p.cat] || 0) + 1, a), {});
  filters.innerHTML = `<button class="filter on" data-pf="all">all <span>${list.length}</span></button>` +
    Object.keys(CATS).filter(k => counts[k]).map(k => `<button class="filter" data-pf="${k}">${esc(CATS[k].toLowerCase())} <span>${counts[k]}</span></button>`).join('');

  const moreBtn = document.getElementById('project-more');
  let current = 'all', expanded = false;
  const apply = (initial) => {
    let shown = 0;
    const matches = cards.filter(c => current === 'all' || c.dataset.cat === current);
    cards.forEach(c => {
      const match = matches.includes(c);
      const visible = match && (expanded || current !== 'all' || shown < INITIAL);
      if (visible) { shown++; if (!initial) c.classList.add('in'); }
      c.classList.toggle('hide', !visible);
    });
    const hidden = matches.length - shown;
    moreBtn.hidden = hidden <= 0 && !expanded || current !== 'all';
    moreBtn.querySelector('span').textContent = expanded ? 'Show fewer projects' : `Show all ${matches.length} projects`;
  };
  filters.addEventListener('click', e => {
    const b = e.target.closest('[data-pf]'); if (!b) return;
    filters.querySelectorAll('.filter').forEach(x => x.classList.toggle('on', x === b));
    current = b.dataset.pf; apply();
  });
  moreBtn.addEventListener('click', () => {
    expanded = !expanded; apply();
    if (!expanded) document.getElementById('projects').scrollIntoView();
  });
  apply(true);
})();
