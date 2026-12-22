/* =========================================================
   PROJECTS - edit this list to add / change projects.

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
    desc: "Turns plain-English intent into shell commands for recon, scanning and supervised exploitation, with every command gated behind a human execute / describe / abort prompt.",
    tags: ['ShellGPT', 'OpenAI API', 'Bash'] },
  { title: 'WordPress Reflex Gallery Plugin RCE: CVE-2015-1201 PoC', repo: 'CVE-2015-1201-wordpress-Reflex-Gallery-plugin-RCE-PoC', cat: 'exploit', img: 'cve-2015-1201',
    desc: "Drives an unauthenticated file-upload flaw from no login to code execution as the web-server user. Python PoC with full root-cause analysis.",
    tags: ['Python', 'WordPress', 'RCE'] },
  { title: 'Bug Bounty Recon Automation', repo: 'bugbounty-recon-automation', cat: 'net', img: 'bugbounty-recon',
    desc: "Chains subdomain enumeration, live-host probing, JS discovery, takeover detection and directory fuzzing into a single Bash recon pipeline.",
    tags: ['Bash', 'Recon', 'CI'] },
  { title: 'Multi-threaded Port Scanner', repo: 'Multi-threaded-Port-Scanner-Python', cat: 'net', img: 'port-scanner',
    desc: "Sweeps all 65,535 TCP ports concurrently in pure Python, resolves hostnames and exits cleanly on Ctrl+C. Zero external dependencies.",
    tags: ['Python', 'Networking'] },
  { title: 'Enterprise-Grade Incident Handling & Threat Investigation with Splunk SIEM', repo: 'splunk-botsv1-incident-investigation', cat: 'siem', img: 'splunk-botsv1',
    desc: "Reconstructs the full attack chain of an APT web-server compromise in the BOTS v1 dataset, with SPL queries, IOC enrichment and MITRE ATT&CK mapping.",
    tags: ['Splunk', 'SPL', 'MITRE ATT&CK'] },
  { title: 'Deleted Data Recovery & Forensic Imaging using FTK Imager + Autopsy', repo: 'USB-Forensic-Imaging-and-Data-Recovery-Lab', cat: 'dfir', img: 'usb-forensics',
    desc: "Images a USB drive in FTK Imager with hash verification, then recovers deleted NTFS data in Autopsy, following NIST SP 800-86.",
    tags: ['FTK Imager', 'Autopsy'] },
  { title: 'Distributed Wi-Fi CSI Human Sensing', repo: 'distributed-wifi-csi-human-sensing', cat: 'iot', img: 'wifi-csi-distributed',
    desc: "Multi-node Wi-Fi CSI platform for device-free, real-time presence detection, motion sensing and occupancy estimation, with no cameras or wearables.",
    tags: ['ESP32-S3', 'RuView', 'Wi-Fi CSI'] },
  { title: 'Wi-Fi Deauthentication & Password Cracking Analysis', repo: 'flipper-zero-wifi-security-assessment', cat: 'rf', img: 'wifi-deauth',
    desc: "Runs the full WPA2-PSK attack chain on a Flipper Zero and ESP32 (Marauder): recon, deauthentication, EAPOL/PMKID capture and offline cracking with hashcat (mode 22000).",
    tags: ['Flipper Zero', 'Wi-Fi', 'WPA'] },
  { title: 'IMSI Catcher: GSM Network Analysis', repo: 'imsi-catcher-sdr-geolocation', cat: 'rf', img: 'imsi-catcher',
    desc: "Passively analyses GSM 900 with a HackRF One, gr-gsm and Wireshark: decodes broadcast channels, exposes IMSI leakage and geolocates cell towers via open APIs.",
    tags: ['HackRF', 'DragonOS', 'SigintOS', 'GSM'] },
  { title: 'Wazuh SIEM Deployment & Threat Detection', repo: 'wazuh-siem-threat-detection-lab', cat: 'siem', img: 'wazuh-siem',
    desc: "Stands up a Wazuh SIEM/XDR lab over Windows and Linux: custom rules and decoders, file-integrity monitoring, MITRE ATT&CK alert mapping and PCI DSS reporting, validated with simulated attacks.",
    tags: ['Wazuh', 'SIEM', 'Detection'] },
  { title: 'Wi-Fi Camera MITM Attack Lab', repo: 'wifi-camera-mitm', cat: 'iot', img: 'wifi-camera',
    desc: "Intercepts a Wi-Fi IoT camera with Bettercap ARP spoofing, capturing credentials sent in plain HTTP across the LAN, plus hardening advice.",
    tags: ['IoT', 'MITM'] },
  { title: 'Email Spoofing Simulation using Social-Engineer Toolkit', repo: 'email-spoofing-set-lab', cat: 'net', img: 'email-spoofing',
    desc: "Forges SMTP sender identity with the Social-Engineer Toolkit so a spoofed message lands in a Gmail inbox, then shows how SPF, DKIM and DMARC stop it.",
    tags: ['SET', 'Social Engineering'] },
  { title: 'Wireless HID Attack using Flipper Zero', repo: 'flipper-zero-bluetooth-badusb', cat: 'rf', img: 'wireless-hid',
    desc: "Injects keystrokes with no cable: a Flipper Zero posing as a Bluetooth keyboard runs scripted payloads on Windows 11 and Android 14, exposing the Bluetooth HID trust model.",
    tags: ['Flipper Zero', 'BadUSB', 'Bluetooth'] },
  { title: 'Wi-Fi Credential Harvesting using Flipper Zero + Marauder', repo: 'flipper-zero-evil-portal-wifi-harvesting', cat: 'rf', img: 'evil-portal',
    desc: "Stands up an evil-twin AP with a captive-portal phishing page on a Flipper Zero and ESP32 (Marauder), logging test credentials to SD card. A red-team awareness lab.",
    tags: ['Flipper Zero', 'Marauder', 'Evil Portal'] },
  { title: 'Car Key Fob Replay Attack Vulnerability Analysis', repo: 'Car-Key-Fob-Replay-Attack-Vulnerability-Analysis-Using-HackRF-with-PortaPack-H2-', cat: 'rf', img: 'car-key-fob',
    desc: "Finds a key fob's frequency, then captures and replays lock/unlock signals with a HackRF One and PortaPack H2+. Shows why fixed codes fail and how rolling codes defend.",
    tags: ['HackRF', 'PortaPack H2', 'Replay'] },
  { title: 'Drone Signal Interception & Replay Attack', repo: 'drone-rf-security-hackrf', cat: 'rf', img: 'drone-rf-replay',
    desc: "Maps the attack surface of a consumer drone's 2.4 GHz control link: signal interception, replay that moves the drone without its controller, and jamming, all with a HackRF One and PortaPack.",
    tags: ['HackRF One', 'PortaPack H2+'] },
  { title: 'RF Message Injection: Simulating the 2024 Lebanon Pager Attack', repo: 'rf-pocsag-pager-injection-poc', cat: 'rf', img: 'pager-injection',
    desc: "Reconstructs the signalling weakness behind the 2024 Lebanon pager incident: unauthenticated message injection into legacy POCSAG paging with commodity SDR hardware.",
    tags: ['SDR', 'POCSAG', 'HackRF'] },
  { title: 'GPS Spoofing Demonstration using HackRF One', repo: 'gps-spoofing-sdr-aviation-security-research', cat: 'rf', img: 'gps-spoofing',
    desc: "Synthesises a GPS L1 signal on a HackRF One in a shielded setup and convinces a receiver it sits at IGI Airport, New Delhi. Explores GNSS risk to aviation.",
    tags: ['HackRF One', 'GPS', 'Aviation'] },
  { title: 'Real-Time VoIP Call Interception & Analysis using Wireshark', repo: 'voip-traffic-interception-analysis', cat: 'net', img: 'voip-interception',
    desc: "Captures VoIP end to end: monitor-mode capture on an Alfa adapter, WPA2 decryption, SIP/RTP isolation in Wireshark and playback of reconstructed calls.",
    tags: ['VoIP', 'Wireshark'] },
  { title: 'VoIP Call Spoofing System using Magnus Billing', repo: 'voip-callerid-spoofing-lab', cat: 'net', img: 'voip-spoofing',
    desc: "Forges Caller ID over SIP on a self-hosted Asterisk + MagnusBilling lab (Debian 11), then shows how STIR/SHAKEN and SIP over TLS defend against it.",
    tags: ['VoIP', 'Magnus Billing', 'Debian 11'] },
  { title: 'Technical Analysis of Delhi Metro Card using Flipper Zero', repo: 'delhi-metro-desfire-transit-card-flipper-analysis', cat: 'rf', img: 'metro-card',
    desc: 'Performs a read-only teardown of a Delhi Metro "ONE" card (MIFARE DESFire) with a Flipper Zero: identifiers, memory layout, applications, file system, access control and key configuration.',
    tags: ['Flipper Zero', 'NFC', 'DESFire'] },
  { title: 'GSM, Wi-Fi & Bluetooth Jamming Research', repo: 'hackrf-sdr-gsm-wifi-bluetooth-jammer', cat: 'rf', img: 'rf-jamming',
    desc: "Studies denial-of-service against GSM, Wi-Fi and Bluetooth bands in a shielded lab, shaping noise waveforms in GNU Radio Companion and driving them through a HackRF One.",
    tags: ['HackRF', 'GSM', 'Wi-Fi', 'Bluetooth'] },
  { title: 'Real-Time Aircraft Tracking using ADS-B & Mode S Decoding', repo: 'aircraft-tracking-sdr-adsb-mode-s', cat: 'rf', img: 'adsb-tracking',
    desc: "Tracks live aircraft from 1090 MHz ADS-B / Mode S with a HackRF in SDRangel and standalone on a PortaPack (Mayhem), down to hand-decoding DF17 frames and CPR positions.",
    tags: ['SDR', 'ADS-B', 'Mode S'] },
  { title: 'Windows RAT Malware Analysis: XWorm', repo: 'Windows-RAT-Malware-Analysis', cat: 'malware', img: 'xworm',
    desc: "Detonates the XWorm v5.0 RAT through its full lifecycle in a cloud Windows 11 lab: Azure-hosted C2, SFX-packaged payload, delivery, persistence and remote control, mapped to MITRE ATT&CK with defences.",
    tags: ['Windows', 'RAT', 'XWorm'] },
  { title: 'Android RAT Threat Analysis: CraxsRAT', repo: 'android-rat-threat-report', cat: 'malware', img: 'craxsrat',
    desc: "Profiles the CraxsRAT Android RAT family in a defence-oriented threat report: capabilities, attack chain, MITRE ATT&CK (Mobile) mapping, behavioural indicators and mitigations. No malware included.",
    tags: ['Android', 'RAT', 'CraxsRAT'] },
  { title: 'RAM Forensics with Magnet AXIOM: Volatile Memory Analysis', repo: 'windows-ram-forensics-magnet-axiom', cat: 'dfir', img: 'ram-forensics',
    desc: "Captures a Windows 11 host's live memory with Magnet RAM Capture and analyses it in AXIOM, recovering 7,722 artifacts including web activity, media and in-memory IoCs.",
    tags: ['Magnet AXIOM', 'Memory'] },
  { title: 'PX4 Drone Flight Log Forensics', repo: 'uav-forensics-px4-flight-log-analysis', cat: 'dfir', img: 'drone-forensics',
    desc: "Runs an end-to-end drone investigation: evidence handling, imaging the Pixhawk SD card, rebuilding PX4 ULog telemetry and court-style reporting, with a zero-dependency Python ULog parser.",
    tags: ['PX4', 'UAV'] },
  { title: "Windows Password & Data Recovery using Hiren's Bootable USB", repo: 'windows-password-bypass-data-recovery', cat: 'dfir', img: 'hirens-recovery',
    desc: "Exploits physical access to Windows with Hiren's BootCD PE: offline account recovery, user-data extraction and deleted-file recovery with Recuva. Shows why BitLocker and Secure Boot matter.",
    tags: ["Hiren's BootCD", 'Windows'] },
  { title: 'Wi-Fi CSI Human Radar', repo: 'wifi-csi-human-radar', cat: 'iot', img: 'wifi-csi-radar',
    desc: "Detects and tracks people indoors with nothing on them, from Wi-Fi Channel State Information: ESP32-S3 nodes stream over WebSockets to a Python backend and live dashboard.",
    tags: ['Wi-Fi CSI', 'Sensing'] },
  { title: 'AI-Powered Smart Door Security System with Facial Recognition', repo: 'AI-Powered-Smart-Door-Security-IoT-Monitoring-System', cat: 'iot', img: 'smart-door',
    desc: "Recognises faces on-device on a Raspberry Pi 5 (dlib embeddings), senses door breaches with ultrasonics, and fires GPIO alarms and SMTP alerts with photo evidence. No cloud needed.",
    tags: ['IoT', 'Facial Recognition'] },
  { title: 'Secure IoT Home Automation & Monitoring Platform', repo: 'secure-iot-home-automation', cat: 'iot', img: 'iot-home',
    desc: "Runs an edge-first smart home across Raspberry Pi, ESP32 and Arduino: local automation rules, REST API and web dashboard, Blynk control over TLS, event logging and e-mail alerts.",
    tags: ['IoT', 'Automation'] },
  { title: 'Sensor Interfacing & Data Acquisition using Scientech 2311', repo: 'scientech-2311-sensor-interfacing-lab', cat: 'iot', img: 'sensor-lab',
    desc: "Characterises optical, IR, thermal and heart-rate sensors on the Scientech 2311 SensorLab, from transducer physics through signal conditioning to ADC capture and plots.",
    tags: ['Sensors', 'Embedded'] },
  { title: 'Intelligent Fill Control System for Water Tanks', repo: 'Intelligent-Fill-Control-System-for-Water-Tanks', cat: 'iot', img: 'water-tank',
    desc: "Monitors a water tank on a Raspberry Pi: ultrasonic level sensing, LED and seven-segment indicators, and readings pushed to a remote server for web monitoring.",
    tags: ['Embedded', 'Automation'] },
  { title: 'Bash & Linux Automation', repo: 'bash-linux-automation', cat: 'infra', img: 'bash-automation',
    desc: "Automates Kali Linux with Bash: a terminal-startup quote banner, and scheduled tar backups shipped to a remote host over key-based SSH/scp with cron.",
    tags: ['Bash', 'Linux'] },
  { title: 'Cisco Routers, Switches & Server Configuration and Management', repo: 'cisco-enterprise-network-lab', cat: 'infra', img: 'cisco-lab',
    desc: "Configures physical Cisco 2811 routers and Catalyst switches hands-on: VLANs, trunking, inter-VLAN and static routing, DHCP/DNS, SSH access and L2/L3 troubleshooting.",
    tags: ['Cisco', 'Networking'] },
  { title: 'Power BI Dashboard: Sales & Order Analytics', repo: 'Power-BI-Dashboard-Sales-Order-Analytics', cat: 'data', img: 'powerbi-dashboard',
    desc: "Models sales data and builds an interactive Power BI dashboard across profit, orders, regions, segments and shipping modes, from DAX measures to drill-down visuals.",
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

  /* grouped into broader sections (each with a full-width heading); cards keep their own category label */
  const GROUPS = [
    { id: 'off',  label: 'Offensive security & AppSec',      icon: 'exploit', cats: ['exploit', 'net'] },
    { id: 'def',  label: 'Detection, malware & forensics',   icon: 'siem',    cats: ['siem', 'malware', 'dfir'] },
    { id: 'ai',   label: 'AI, automation & infrastructure',  icon: 'ai',      cats: ['ai', 'infra', 'data'] },
    { id: 'rf',   label: 'Wireless & RF',                    icon: 'rf',      cats: ['rf'] },
    { id: 'iot',  label: 'IoT & embedded',                   icon: 'iot',     cats: ['iot'] }
  ];
  const groupOf = c => GROUPS.find(g => g.cats.includes(c)) || GROUPS[GROUPS.length - 1];
  const gOrd = c => GROUPS.indexOf(groupOf(c)), cOrd = c => groupOf(c).cats.indexOf(c);
  const sortedIdx = list.map((p, i) => i).sort((a, b) => gOrd(list[a].cat) - gOrd(list[b].cat) || cOrd(list[a].cat) - cOrd(list[b].cat) || a - b);
  const gCount = g => list.filter(p => groupOf(p.cat) === g).length;
  let lastG = null;
  grid.innerHTML = sortedIdx.map(i => {
    const p = list[i], g = groupOf(p.cat);
    const head = g !== lastG ? `<div class="proj-group" data-g="${g.id}"><span class="pg-ic">${icon(g.icon)}</span><h3>${esc(g.label)}</h3><span class="pg-n">${gCount(g)} projects</span></div>` : '';
    lastG = g;
    return head.replace('data-g=', `data-cats="${g.cats.join(' ')}" data-g=`) + projCard(p, i);
  }).join('');

  function projCard(p, i) {
    const url = GH + p.repo;
    return `<article class="proj reveal" data-cat="${p.cat}" data-i="${i}">
      <a class="proj-img" href="${url}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
        <span class="ph">${icon(p.cat)}<span>${esc(CATS[p.cat])}</span></span>
        <img alt="" width="1280" height="720" loading="lazy" decoding="async" data-base="${IMG + p.img}" data-ext="0" src="${IMG + p.img}.${EXTS[0]}">
      </a>
      <div class="proj-body">
        <p class="kind">${esc(CATS[p.cat])}</p>
        <h3><a href="${url}" target="_blank" rel="noopener">${esc(p.title)}</a></h3>
        ${p.desc ? `<p class="desc">${esc(p.desc)}</p>` : ''}
        <div class="tag-row">${(p.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        <a class="repo" href="${url}" target="_blank" rel="noopener"><svg><use href="#i-gh"/></svg>view repository</a>
      </div>
    </article>`;
  }

  // image fallback chain: .jpg → .png → .webp → .jpeg → placeholder
  grid.querySelectorAll('.proj-img img').forEach(img => {
    img.addEventListener('load', () => {
      img.parentElement.classList.add('has-img');
      // whole image is shown; a blurred copy of it fills the rest of the box
      img.parentElement.style.setProperty('--pbg', `url("${img.currentSrc || img.src}")`);
    });
    img.addEventListener('error', () => {
      const n = +img.dataset.ext + 1;
      if (n < EXTS.length) { img.dataset.ext = n; img.src = `${img.dataset.base}.${EXTS[n]}`; }
      else img.remove();
    });
  });

  // filters + show more
  const cards = [...grid.querySelectorAll('.proj')];
  const heads = [...grid.querySelectorAll('.proj-group')];
  const counts = list.reduce((a, p) => (a[p.cat] = (a[p.cat] || 0) + 1, a), {});
  filters.innerHTML = `<button class="filter on" data-pf="all">all <span>${list.length}</span></button>` +
    Object.keys(CATS).filter(k => counts[k]).map(k => `<button class="filter" data-pf="${k}">${esc(CATS[k].toLowerCase())} <span>${counts[k]}</span></button>`).join('');

  const moreBtn = document.getElementById('project-more');
  let current = 'all', expanded = false;
  /* before "show all": the shortlist (first INITIAL projects in the PROJECTS list, in that order) as a flat grid.
     after "show all": everything, grouped under headings. */
  const grouped = [...grid.children];
  const featHead = document.createElement('div');
  featHead.className = 'proj-group proj-featured';
  featHead.innerHTML = `<span class="pg-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg></span><h3>Featured</h3><span class="pg-n">${INITIAL} picks</span>`;
  const shortlist = cards.filter(c => +c.dataset.i < INITIAL).sort((x, y) => x.dataset.i - y.dataset.i);
  /* layouts: 'pinned' = Featured only (before show all); 'full' = Featured on top, then every other project under its group;
     'filter' = one category, no headings */
  const rest = grouped.filter(el => !shortlist.includes(el));
  const isRest = c => !shortlist.includes(c);
  heads.forEach(h => {
    const cs = h.dataset.cats.split(' '), n = cards.filter(c => cs.includes(c.dataset.cat) && isRest(c)).length;
    h.querySelector('.pg-n').textContent = `${n} project${n === 1 ? '' : 's'}`;
  });
  let layout = null;
  const apply = (initial) => {
    const mode = current !== 'all' ? 'filter' : expanded ? 'full' : 'pinned';
    if (layout !== mode) {
      if (mode === 'filter') { featHead.remove(); grid.append(...grouped); }
      else if (mode === 'pinned') grid.append(featHead, ...shortlist);
      else grid.append(featHead, ...shortlist, ...rest);
      layout = mode;
    }
    const matches = cards.filter(c => current === 'all' || c.dataset.cat === current);
    let shown = 0;
    cards.forEach(c => {
      const visible = mode === 'pinned' ? shortlist.includes(c) : matches.includes(c);
      if (visible) { shown++; if (!initial) c.classList.add('in'); }
      c.classList.toggle('hide', !visible);
    });
    heads.forEach(h => { const cs = h.dataset.cats.split(' '); h.classList.toggle('hide', mode !== 'full' || !cards.some(c => cs.includes(c.dataset.cat) && isRest(c))); });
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
