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
  siem:    'Detection & SIEM',
  rf:      'Wireless & RF',
  net:     'Network & AppSec',
  dfir:    'Forensics',
  malware: 'Malware Analysis',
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
  { title: 'Enterprise-Grade Incident Handling & Threat Investigation with Splunk SIEM', repo: 'splunk-botsv1-incident-investigation', cat: 'siem', img: 'splunk-botsv1',
    desc: 'Full attack-chain reconstruction of an APT web-server compromise in the BOTS v1 dataset, with SPL, IOC enrichment and MITRE ATT&CK mapping.',
    tags: ['Splunk', 'SPL', 'MITRE ATT&CK'] },
  { title: 'Bug Bounty Recon Automation', repo: 'bugbounty-recon-automation', cat: 'net', img: 'bugbounty-recon',
    desc: 'One Bash pipeline that chains subdomain enumeration, live-host probing, JS discovery, takeover detection and directory fuzzing.',
    tags: ['Bash', 'Recon', 'CI'] },
  { title: 'IMSI Catcher — GSM Network Analysis', repo: 'imsi-catcher-sdr-geolocation', cat: 'rf', img: 'imsi-catcher',
    tags: ['HackRF', 'DragonOS', 'SigintOS', 'GSM'] },
  { title: 'RF Message Injection — Simulating the 2024 Lebanon Pager Attack', repo: 'rf-pocsag-pager-injection-poc', cat: 'rf', img: 'pager-injection',
    tags: ['SDR', 'POCSAG', 'HackRF'] },
  { title: 'Drone Signal Interception & Replay Attack', repo: 'drone-rf-security-hackrf', cat: 'rf', img: 'drone-rf-replay',
    tags: ['HackRF One', 'PortaPack H2+'] },
  { title: 'Wazuh SIEM Deployment & Threat Detection', repo: 'wazuh-siem-threat-detection-lab', cat: 'siem', img: 'wazuh-siem',
    tags: ['Wazuh', 'SIEM', 'Detection'] },
  { title: 'Distributed Wi-Fi CSI Human Sensing', repo: 'distributed-wifi-csi-human-sensing', cat: 'iot', img: 'wifi-csi-distributed',
    desc: 'Multi-node Wi-Fi CSI sensing platform for real-time presence detection, motion sensing, occupancy estimation and RF-based environment awareness.',
    tags: ['ESP32-S3', 'RuView', 'Wi-Fi CSI'] },
  { title: 'Car Key Fob Replay Attack Vulnerability Analysis', repo: 'Car-Key-Fob-Replay-Attack-Vulnerability-Analysis-Using-HackRF-with-PortaPack-H2-', cat: 'rf', img: 'car-key-fob',
    tags: ['HackRF', 'PortaPack H2', 'Replay'] },
  { title: 'Windows RAT Malware Analysis — XWorm', repo: 'Windows-RAT-Malware-Analysis', cat: 'malware', img: 'xworm',
    tags: ['Windows', 'RAT', 'XWorm'] },
  { title: 'Android RAT Threat Analysis — CraxsRAT', repo: 'android-rat-threat-report', cat: 'malware', img: 'craxsrat',
    tags: ['Android', 'RAT', 'CraxsRAT'] },
  { title: 'GPS Spoofing Demonstration using HackRF One', repo: 'gps-spoofing-sdr-aviation-security-research', cat: 'rf', img: 'gps-spoofing',
    tags: ['HackRF One', 'GPS', 'Aviation'] },
  { title: 'GSM, Wi-Fi & Bluetooth Jamming Research', repo: 'hackrf-sdr-gsm-wifi-bluetooth-jammer', cat: 'rf', img: 'rf-jamming',
    tags: ['HackRF', 'GSM', 'Wi-Fi', 'Bluetooth'] },
  { title: 'Real-Time Aircraft Tracking using ADS-B & Mode S Decoding', repo: 'aircraft-tracking-sdr-adsb-mode-s', cat: 'rf', img: 'adsb-tracking',
    tags: ['SDR', 'ADS-B', 'Mode S'] },
  { title: 'Technical Analysis of Delhi Metro Card using Flipper Zero', repo: 'delhi-metro-desfire-transit-card-flipper-analysis', cat: 'rf', img: 'metro-card',
    tags: ['Flipper Zero', 'NFC', 'DESFire'] },
  { title: 'Wi-Fi Deauthentication & Password Cracking Analysis', repo: 'flipper-zero-wifi-security-assessment', cat: 'rf', img: 'wifi-deauth',
    tags: ['Flipper Zero', 'Wi-Fi', 'WPA'] },
  { title: 'Wi-Fi Credential Harvesting using Flipper Zero + Marauder', repo: 'flipper-zero-evil-portal-wifi-harvesting', cat: 'rf', img: 'evil-portal',
    tags: ['Flipper Zero', 'Marauder', 'Evil Portal'] },
  { title: 'Wireless HID Attack using Flipper Zero', repo: 'flipper-zero-bluetooth-badusb', cat: 'rf', img: 'wireless-hid',
    tags: ['Flipper Zero', 'BadUSB', 'Bluetooth'] },
  { title: 'VoIP Call Spoofing System using Magnus Billing', repo: 'voip-callerid-spoofing-lab', cat: 'net', img: 'voip-spoofing',
    tags: ['VoIP', 'Magnus Billing', 'Debian 11'] },
  { title: 'Real-Time VoIP Call Interception & Analysis using Wireshark', repo: 'voip-traffic-interception-analysis', cat: 'net', img: 'voip-interception',
    tags: ['VoIP', 'Wireshark'] },
  { title: 'Email Spoofing Simulation using Social-Engineer Toolkit', repo: 'email-spoofing-set-lab', cat: 'net', img: 'email-spoofing',
    tags: ['SET', 'Social Engineering'] },
  { title: 'Multi-threaded Port Scanner', repo: 'Multi-threaded-Port-Scanner-Python', cat: 'net', img: 'port-scanner',
    tags: ['Python', 'Networking'] },
  { title: 'RAM Forensics with Magnet AXIOM — Volatile Memory Analysis', repo: 'windows-ram-forensics-magnet-axiom', cat: 'dfir', img: 'ram-forensics',
    tags: ['Magnet AXIOM', 'Memory'] },
  { title: 'Deleted Data Recovery & Forensic Imaging using FTK Imager + Autopsy', repo: 'USB-Forensic-Imaging-and-Data-Recovery-Lab', cat: 'dfir', img: 'usb-forensics',
    tags: ['FTK Imager', 'Autopsy'] },
  { title: 'PX4 Drone Flight Log Forensics', repo: 'uav-forensics-px4-flight-log-analysis', cat: 'dfir', img: 'drone-forensics',
    tags: ['PX4', 'UAV'] },
  { title: "Windows Password & Data Recovery using Hiren's Bootable USB", repo: 'windows-password-bypass-data-recovery', cat: 'dfir', img: 'hirens-recovery',
    tags: ["Hiren's BootCD", 'Windows'] },
  { title: 'Wi-Fi Camera Hacking Simulation', repo: 'wifi-camera-mitm', cat: 'iot', img: 'wifi-camera',
    tags: ['IoT', 'MITM'] },
  { title: 'Wi-Fi CSI Human Radar', repo: 'wifi-csi-human-radar', cat: 'iot', img: 'wifi-csi-radar',
    tags: ['Wi-Fi CSI', 'Sensing'] },
  { title: 'AI-Powered Smart Door Security System with Facial Recognition', repo: 'AI-Powered-Smart-Door-Security-IoT-Monitoring-System', cat: 'iot', img: 'smart-door',
    tags: ['IoT', 'Facial Recognition'] },
  { title: 'Secure IoT Home Automation & Monitoring Platform', repo: 'secure-iot-home-automation', cat: 'iot', img: 'iot-home',
    tags: ['IoT', 'Automation'] },
  { title: 'Sensor Interfacing & Data Acquisition using Scientech 2311', repo: 'scientech-2311-sensor-interfacing-lab', cat: 'iot', img: 'sensor-lab',
    tags: ['Sensors', 'Embedded'] },
  { title: 'Intelligent Fill Control System for Water Tanks', repo: 'Intelligent-Fill-Control-System-for-Water-Tanks', cat: 'iot', img: 'water-tank',
    tags: ['Embedded', 'Automation'] },
  { title: 'Cisco Routers, Switches & Server Configuration and Management', repo: 'cisco-enterprise-network-lab', cat: 'infra', img: 'cisco-lab',
    tags: ['Cisco', 'Networking'] },
  { title: 'Bash & Linux Automation', repo: 'bash-linux-automation', cat: 'infra', img: 'bash-automation',
    tags: ['Bash', 'Linux'] },
  { title: 'Power BI Dashboard — Sales & Order Analytics', repo: 'Power-BI-Dashboard-Sales-Order-Analytics', cat: 'data', img: 'powerbi-dashboard',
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
