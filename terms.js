const terms = {
  CIDR: [
    "Classless Inter-Domain Routing",
    "The number after the slash gives the number of network bits. A /24 leaves eight host bits in IPv4.",
  ],
  RBAC: [
    "Role-Based Access Control",
    "Grants permissions to roles and assigns users to those roles.",
  ],
  EMI: [
    "Electromagnetic Interference",
    "Electrical or magnetic noise that can corrupt signals in nearby copper cables.",
  ],
  EOS: [
    "End of Support",
    "The point when the vendor stops supporting a product, including routine fixes.",
  ],
  OOB: [
    "Out-of-Band Management",
    "Uses a separate management path that can remain available during a production network failure.",
  ],
  DR: [
    "Disaster Recovery",
    "Restores systems and data after a major disruption.",
  ],
  IPFIX: [
    "IP Flow Information Export",
    "A standard format for sending flow records from network devices to a collector.",
  ],
  IGMP: [
    "Internet Group Management Protocol",
    "Lets IPv4 hosts report multicast group membership to nearby routers.",
  ],
  SPAN: [
    "Switched Port Analyzer",
    "Cisco’s name for a feature that copies selected traffic to a monitoring port.",
  ],
  QoS: [
    "Quality of Service",
    "Classifies and prioritizes traffic when different applications compete for link capacity.",
  ],
  PoLP: [
    "Principle of Least Privilege",
    "Limits a person or service to the permissions needed for its assigned work.",
  ],
  U: [
    "Rack unit",
    "A vertical measurement of 1.75 inches or 44.45 mm in an equipment rack.",
  ],
  Tx: ["Transmit", "The side of a link that sends the signal."],
  Rx: ["Receive", "The side of a link that accepts the incoming signal."],

  AAA: [
    "Authentication, Authorization and Accounting",
    "Checks identity, controls permissions and records activity.",
  ],
  AAAA: [
    "IPv6 address record (quad A)",
    "Maps a DNS name to a 128-bit IPv6 address.",
  ],
  ACL: [
    "Access Control List",
    "An ordered set of rules that permits or denies traffic.",
  ],
  AP: ["Access Point", "Connects wireless clients to a network."],
  ARP: [
    "Address Resolution Protocol",
    "Finds the local hardware address for an IPv4 next hop.",
  ],
  AWS: [
    "Amazon Web Services",
    "A cloud provider offering virtual networks, servers and other services.",
  ],
  BGP: [
    "Border Gateway Protocol",
    "Exchanges routes between autonomous systems using path information and policy.",
  ],
  BNC: ["Bayonet Neill–Concelman", "A twist-lock connector for coaxial cable."],
  BSSID: [
    "Basic Service Set Identifier",
    "Identifies a particular wireless service set, usually by a radio interface’s MAC address.",
  ],
  CA: [
    "Certificate Authority",
    "Issues and signs certificates that bind identities to public keys.",
  ],
  CDN: [
    "Content Delivery Network",
    "Serves cached content from distributed locations closer to users.",
  ],
  CLI: [
    "Command-Line Interface",
    "Lets an administrator manage a device with typed commands.",
  ],
  CNAME: [
    "Canonical Name",
    "A DNS record that points an alias to another name.",
  ],
  DHCP: [
    "Dynamic Host Configuration Protocol",
    "Supplies clients with settings such as an IP address, gateway and DNS servers.",
  ],
  DHCPv4: [
    "Dynamic Host Configuration Protocol for IPv4",
    "Leases IPv4 settings using UDP ports 67 and 68.",
  ],
  DHCPDISCOVER: [
    "DHCP Discover",
    "A client looks for servers that can provide a lease.",
  ],
  DHCPOFFER: [
    "DHCP Offer",
    "A server proposes an address and configuration to a client.",
  ],
  DHCPREQUEST: [
    "DHCP Request",
    "A client requests an offered address or renews an existing lease.",
  ],
  DHCPACK: [
    "DHCP Acknowledgment",
    "A server confirms the client’s lease and configuration.",
  ],
  DHCPNAK: [
    "DHCP Negative Acknowledgment",
    "A server rejects the requested address configuration.",
  ],
  DNS: [
    "Domain Name System",
    "Looks up records associated with names, including IP addresses and mail servers.",
  ],
  DNSSEC: [
    "Domain Name System Security Extensions",
    "Uses digital signatures to verify the origin and integrity of DNS records.",
  ],
  ESP: [
    "Encapsulating Security Payload",
    "A protocol in the Internet Protocol Security suite that can encrypt traffic and protect its integrity.",
  ],
  ESSID: [
    "Extended Service Set Identifier",
    "The network name shared by wireless service sets in an extended network.",
  ],
  FaaS: [
    "Function as a Service",
    "Runs individual functions on provider-managed infrastructure.",
  ],
  FCS: [
    "Frame Check Sequence",
    "A value the receiver checks to detect frame corruption.",
  ],
  FHRP: [
    "First Hop Redundancy Protocol",
    "A family of protocols that lets routers share a resilient default gateway.",
  ],
  FTP: [
    "File Transfer Protocol",
    "Transfers files between systems, typically without encryption.",
  ],
  GHz: [
    "Gigahertz",
    "One billion cycles per second, used to describe radio frequency.",
  ],
  Gbps: [
    "Gigabits per second",
    "A rate of one billion bits per second per Gbps.",
  ],
  HSRP: [
    "Hot Standby Router Protocol",
    "Lets routers provide a shared gateway with an active router and a standby.",
  ],
  HTTP: [
    "Hypertext Transfer Protocol",
    "Carries web requests and responses, including status codes.",
  ],
  HTTPS: [
    "Hypertext Transfer Protocol Secure",
    "Protects HTTP traffic with TLS, usually on port 443.",
  ],
  IaaS: [
    "Infrastructure as a Service",
    "The provider supplies computing resources while the customer manages the guest operating system.",
  ],
  IaC: [
    "Infrastructure as Code",
    "Defines infrastructure in repeatable, version-controlled files.",
  ],
  ICMP: [
    "Internet Control Message Protocol",
    "Carries diagnostic messages and network errors, including ping replies.",
  ],
  ID: [
    "Identifier",
    "A value that distinguishes a device, network or transaction.",
  ],
  IDF: [
    "Intermediate Distribution Frame",
    "A local cabling distribution point linked to the main distribution frame.",
  ],
  IDS: [
    "Intrusion Detection System",
    "Monitors activity and alerts on signs of suspicious behavior.",
  ],
  IGP: [
    "Interior Gateway Protocol (also called Internal Gateway Protocol)",
    "A routing protocol used within one autonomous system.",
  ],
  IoT: [
    "Internet of Things",
    "Networked physical devices such as sensors, cameras and appliances.",
  ],
  IP: [
    "Internet Protocol",
    "Provides logical addressing and routes packets between networks.",
  ],
  IPAM: [
    "Internet Protocol Address Management",
    "Tracks address assignments, subnet allocations and available space.",
  ],
  IPsec: [
    "Internet Protocol Security",
    "A suite of protocols that protects traffic at the network layer.",
  ],
  IPv4: [
    "Internet Protocol version 4",
    "Uses 32-bit addresses commonly written as four decimal numbers.",
  ],
  IPv6: [
    "Internet Protocol version 6",
    "Uses 128-bit addresses written in hexadecimal groups.",
  ],
  IT: [
    "Information Technology",
    "The systems and staff that support computing and network services.",
  ],
  KVM: [
    "Keyboard, Video and Mouse",
    "A switch lets one console control several computers.",
  ],
  LACP: [
    "Link Aggregation Control Protocol",
    "Negotiates which physical links can participate in a logical bundle.",
  ],
  LAN: [
    "Local Area Network",
    "Connects devices within a limited area such as a building.",
  ],
  LC: [
    "Local Connector",
    "A small, latched fiber connector common on high-density panels.",
  ],
  LDAP: [
    "Lightweight Directory Access Protocol",
    "Queries and updates directory entries such as users and groups.",
  ],
  LLDP: [
    "Link Layer Discovery Protocol",
    "Advertises device and port information to directly connected neighbors.",
  ],
  LR: [
    "Long Reach",
    "An optical Ethernet designation used for longer single-mode fiber links.",
  ],
  LX: [
    "Long Wavelength",
    "A Gigabit Ethernet optical designation used with compatible fiber and optics.",
  ],
  MAC: [
    "Media Access Control",
    "At the data link layer, MAC addresses identify interfaces for frame delivery.",
  ],
  MB: [
    "Megabyte",
    "One million bytes. Multiply by eight to convert decimal megabytes to megabits.",
  ],
  Mbps: [
    "Megabits per second",
    "A measure of data rate in millions of bits per second.",
  ],
  MDF: [
    "Main Distribution Frame",
    "The main point where network cabling and backbone connections meet.",
  ],
  MFA: [
    "Multifactor Authentication",
    "Checks identity using at least two different categories of evidence.",
  ],
  MHz: [
    "Megahertz",
    "One million cycles per second, often used for channel width or spacing.",
  ],
  MPLS: [
    "Multiprotocol Label Switching",
    "Forwards traffic through a network using labels.",
  ],
  MSS: [
    "Maximum Segment Size",
    "The maximum TCP payload a peer advertises it can receive in one segment.",
  ],
  MTBF: [
    "Mean Time Between Failures",
    "The average operating time between failures of a repairable system.",
  ],
  MTTR: [
    "Mean Time to Repair",
    "The average time needed to repair a failure and restore operation.",
  ],
  MTU: [
    "Maximum Transmission Unit",
    "The largest packet a link can carry as a single unit at the relevant layer.",
  ],
  MX: [
    "Mail Exchange",
    "A DNS record that identifies the mail servers for a domain.",
  ],
  NAS: [
    "Network-Attached Storage",
    "Provides shared file access across a network.",
  ],
  NAT: [
    "Network Address Translation",
    "Rewrites IP addresses as packets cross a network boundary.",
  ],
  NAT64: [
    "Network Address Translation from IPv6 to IPv4",
    "Lets IPv6 clients communicate with IPv4 services through a translator.",
  ],
  NTP: [
    "Network Time Protocol",
    "Synchronizes clocks so timestamps can be compared across devices.",
  ],
  NTS: [
    "Network Time Security",
    "Authenticates network time exchanges to help detect forged responses.",
  ],
  NXDOMAIN: [
    "Non-Existent Domain",
    "A DNS response indicating that the queried name does not exist.",
  ],
  OM1: [
    "Optical Multimode 1",
    "A multimode fiber grade commonly using a 62.5 micrometer core.",
  ],
  OS: ["Operating System", "Manages hardware resources and runs applications."],
  OSI: [
    "Open Systems Interconnection",
    "A seven-layer reference model for describing network functions.",
  ],
  OSPF: [
    "Open Shortest Path First",
    "A link-state routing protocol that selects paths by total cost.",
  ],
  OTDR: [
    "Optical Time-Domain Reflectometer",
    "Uses light pulses and returning signals to estimate where fiber faults occur.",
  ],
  OUI: [
    "Organizationally Unique Identifier",
    "An assigned prefix that identifies an organization in certain hardware addresses.",
  ],
  PaaS: [
    "Platform as a Service",
    "Provides a managed runtime for deploying application code.",
  ],
  PAT: [
    "Port Address Translation",
    "Uses translated ports to let multiple connections share one public IP address.",
  ],
  PC: ["Personal Computer", "An endpoint such as a desktop or laptop."],
  "PCI DSS": [
    "Payment Card Industry Data Security Standard",
    "Sets security requirements for environments that handle payment card data.",
  ],
  PDU: [
    "Power Distribution Unit",
    "Distributes electrical power to equipment in a rack.",
  ],
  PIN: [
    "Personal Identification Number",
    "A numeric secret used as a knowledge factor.",
  ],
  PKI: [
    "Public Key Infrastructure",
    "Manages the certificates, keys and trust relationships used to verify identities.",
  ],
  PoE: [
    "Power over Ethernet",
    "Delivers electrical power and network data over Ethernet cabling.",
  ],
  "PoE+": [
    "Power over Ethernet Plus",
    "The 802.3at standard allows up to 30 W at the source port.",
  ],
  PTR: [
    "Pointer",
    "A DNS record used for reverse lookups from an address to a hostname.",
  ],
  RADIUS: [
    "Remote Authentication Dial-In User Service",
    "Provides centralized network access authentication, authorization and accounting.",
  ],
  RC4: [
    "Rivest Cipher 4",
    "An obsolete stream cipher used by older wireless security schemes.",
  ],
  "RG-6": [
    "Radio Guide 6",
    "A coaxial cable type often used for cable television and broadband.",
  ],
  RIP: [
    "Routing Information Protocol",
    "A distance-vector routing protocol that counts hops.",
  ],
  RJ45: [
    "Registered Jack 45",
    "The common name for the eight-position modular connector used with twisted-pair Ethernet.",
  ],
  RPO: [
    "Recovery Point Objective",
    "How much recent data the business can afford to lose, measured in time.",
  ],
  RTO: [
    "Recovery Time Objective",
    "How long the business can tolerate an interruption before service must return.",
  ],
  SaaS: [
    "Software as a Service",
    "A provider hosts and operates a ready-to-use application.",
  ],
  SAE: [
    "Simultaneous Authentication of Equals",
    "A password-based key exchange used by WPA3-Personal.",
  ],
  SAN: [
    "Storage Area Network",
    "Provides servers with block-level access to storage over a network.",
  ],
  SASE: [
    "Secure Access Service Edge",
    "Combines wide area networking and cloud-delivered security services.",
  ],
  SC: [
    "Subscriber Connector",
    "A push-pull optical connector with a larger ferrule than LC.",
  ],
  "SD-WAN": [
    "Software-Defined Wide Area Network",
    "Applies central policy to select paths across different network connections.",
  ],
  SFP: [
    "Small Form-Factor Pluggable",
    "A removable transceiver that connects a network port to compatible media.",
  ],
  SFTP: [
    "Secure File Transfer Protocol (SSH File Transfer Protocol)",
    "Transfers and manages files through an encrypted SSH connection.",
  ],
  SLA: [
    "Service Level Agreement",
    "Defines agreed service targets such as uptime and response time.",
  ],
  SLAAC: [
    "Stateless Address Autoconfiguration",
    "Lets IPv6 hosts form addresses from advertised prefixes and interface identifiers.",
  ],
  SMTP: [
    "Simple Mail Transfer Protocol",
    "Transfers outgoing mail between clients and servers or between mail servers.",
  ],
  SNMP: [
    "Simple Network Management Protocol",
    "Reads device counters, manages settings and reports network events.",
  ],
  SNMPv3: [
    "Simple Network Management Protocol version 3",
    "Supports message authentication and encryption at configurable security levels.",
  ],
  SPF: [
    "Shortest Path First",
    "The algorithm OSPF uses to calculate paths with the lowest total cost.",
  ],
  SSH: [
    "Secure Shell",
    "Provides encrypted remote command access, usually on TCP port 22.",
  ],
  SSID: ["Service Set Identifier", "The Wi-Fi network name a user selects."],
  SSO: [
    "Single Sign-On",
    "Lets several applications rely on one authenticated session.",
  ],
  STP: [
    "Spanning Tree Protocol",
    "Prevents Layer 2 loops by keeping redundant forwarding paths inactive until needed.",
  ],
  TC: [
    "Truncated",
    "A DNS flag indicating that the response could not include all the required data.",
  ],
  TCP: [
    "Transmission Control Protocol",
    "Delivers an ordered byte stream and retransmits missing data.",
  ],
  TDR: [
    "Time-Domain Reflectometer",
    "Uses electrical reflections to estimate the distance to a copper cable fault.",
  ],
  TFTP: [
    "Trivial File Transfer Protocol",
    "A simple UDP file transfer protocol with no built-in authentication.",
  ],
  TLS: [
    "Transport Layer Security",
    "Protects data in transit and can authenticate the remote service.",
  ],
  TTL: [
    "Time to Live",
    "Limits DNS cache duration in seconds or the number of hops an IPv4 packet can travel.",
  ],
  UDP: [
    "User Datagram Protocol",
    "Sends independent datagrams without a connection handshake or built-in retransmission.",
  ],
  UPS: [
    "Uninterruptible Power Supply",
    "Supplies temporary backup power during an outage.",
  ],
  VIP: [
    "Virtual IP address",
    "A logical IP address that a service or group of devices can share.",
  ],
  VLAN: [
    "Virtual Local Area Network",
    "Creates a separate Layer 2 broadcast domain on shared switching infrastructure.",
  ],
  VM: [
    "Virtual Machine",
    "A software-defined computer running its own guest operating system.",
  ],
  VNI: [
    "Virtual Extensible LAN Network Identifier",
    "A 24-bit field that identifies a VXLAN overlay segment.",
  ],
  VPC: [
    "Virtual Private Cloud",
    "A logically isolated cloud network with its own subnets and routes.",
  ],
  VPN: [
    "Virtual Private Network",
    "Creates a private connection across a shared network.",
  ],
  VRRP: [
    "Virtual Router Redundancy Protocol",
    "Lets a backup router take over a shared gateway when the active router fails.",
  ],
  VXLAN: [
    "Virtual Extensible Local Area Network",
    "Carries Ethernet frames across an IP network using UDP encapsulation.",
  ],
  WAN: [
    "Wide Area Network",
    "Connects networks across geographically distant sites.",
  ],
  WEP: [
    "Wired Equivalent Privacy",
    "An obsolete Wi-Fi security scheme with serious weaknesses.",
  ],
  WPA2: [
    "Wi-Fi Protected Access 2",
    "A wireless security standard whose Personal mode typically uses a pre-shared key.",
  ],
  WPA3: [
    "Wi-Fi Protected Access 3",
    "A wireless security standard whose Personal mode uses SAE.",
  ],
  authPriv: [
    "Authentication and Privacy",
    "Authenticates SNMP messages and encrypts their contents.",
  ],
  authNoPriv: [
    "Authentication without Privacy",
    "Authenticates SNMP messages while leaving their contents readable.",
  ],
  noAuthNoPriv: [
    "No Authentication and No Privacy",
    "Provides neither message authentication nor encryption in SNMP.",
  ],
  dB: ["Decibel", "Expresses gain or loss as a logarithmic ratio."],
  dBm: [
    "Decibels relative to one milliwatt",
    "Expresses absolute signal power. A more negative reading means weaker power.",
  ],
  ms: [
    "Millisecond",
    "One thousandth of a second, commonly used to measure latency.",
  ],
  Wh: [
    "Watt-hour",
    "A unit of energy equal to one watt of power used for one hour.",
  ],
  W: [
    "Watt",
    "A unit of power used to measure a device’s draw or a switch’s power budget.",
  ],
  "Wi-Fi": [
    "Wireless networking brand name",
    "Refers to wireless networking based on IEEE 802.11. Wi-Fi has no official acronym expansion.",
  ],
  "1000BASE-T": [
    "Gigabit baseband Ethernet over twisted pair",
    "Carries 1 Gbps over a standard copper channel of up to 100 meters.",
  ],
  "1000BASE-LX": [
    "Gigabit baseband Ethernet using long-wavelength optics",
    "Supports longer fiber connections with compatible transceivers.",
  ],
  "10GBASE-T": [
    "10 Gigabit baseband Ethernet over twisted pair",
    "Carries 10 Gbps over suitably rated copper cabling.",
  ],
  "10GBASE-LR": [
    "10 Gigabit baseband Ethernet using long-reach optics",
    "Supports links up to 10 km over suitable single-mode fiber.",
  ],
  "802.1Q": [
    "VLAN tagging standard",
    "Identifies which virtual LAN a frame belongs to on a shared Ethernet link.",
  ],
  "802.1X": [
    "Port-based network access control",
    "Uses an authenticator to control access while a client proves its identity.",
  ],
  "802.3af": [
    "Original Power over Ethernet standard",
    "Allows up to 15.4 W from the power source per port.",
  ],
  "802.3at": [
    "Power over Ethernet Plus standard",
    "Allows up to 30 W at the source and 25.5 W at the device.",
  ],
  "802.11ac": [
    "Wi-Fi 5",
    "A wireless LAN standard that operates in the 5 GHz band.",
  ],
  "802.11ax": [
    "Wi-Fi 6",
    "A wireless LAN standard designed to improve efficiency in busy networks.",
  ],
  GET: [
    "SNMP GetRequest",
    "A manager asks an agent for the values of specific managed objects.",
  ],
  A: ["Address record", "Maps a DNS name to a 32-bit IPv4 address."],
  RFC: [
    "Request for Comments",
    "A numbered publication describing an internet protocol, standard or related topic.",
  ],
  US: [
    "United States",
    "The regulatory region assumed for this wireless channel plan.",
  ],
  "ip.addr": [
    "IP address field",
    "Matches either the source or destination IPv4 address in Wireshark.",
  ],
  "ip.src": ["IP source address field", "Matches the sender’s IPv4 address."],
  "ip.dst": [
    "IP destination address field",
    "Matches the recipient’s IPv4 address.",
  ],
  "eth.src": [
    "Ethernet source address field",
    "Matches the source MAC address in an Ethernet frame.",
  ],
};
// Resolve longer names before their prefixes. Only matched dictionary text is rendered.
const termPattern = new RegExp(
  "\\b(?:" +
    Object.keys(terms)
      .sort((a, b) => b.length - a.length)
      .map((key) => key.replace(/[.+]/g, "\\$&"))
      .join("|") +
    ")(?:s)?(?![A-Za-z0-9_])",
  "g",
);
function termsIn(text, context = text) {
  const found = new Map();
  const certificate = /certificate SAN/.test(context);
  for (const match of text.matchAll(termPattern)) {
    const term = Object.hasOwn(terms, match[0])
      ? match[0]
      : match[0].slice(0, -1);
    if (term === "A") {
      const before = text.slice(0, match.index);
      if (/\d\s$/.test(before)) {
        found.set("A", [
          "Ampere",
          "A unit of electrical current used to check circuit capacity.",
        ]);
        continue;
      }
      if (
        text !== "A" &&
        !/^A (?:record|and AAAA|holds IPv4)/.test(text.slice(match.index))
      )
        continue;
    }
    if (term === "SAN" && certificate) {
      found.set(term, [
        "Subject Alternative Name",
        "A certificate extension listing identities such as DNS names that the certificate covers.",
      ]);
    } else found.set(term, terms[term]);
  }
  for (const word of ["DISCOVER", "OFFER", "REQUEST", "ACK", "NAK"]) {
    if (new RegExp("\\b" + word + "\\b").test(text))
      found.set("DHCP" + word, terms["DHCP" + word]);
  }
  if (
    [...found.keys()].some((t) => /^DHCP[A-Z]/.test(t)) &&
    !found.has("DHCPv4")
  )
    found.set("DHCP", terms.DHCP);
  if (/\bip\.(addr|src|dst)\b/.test(text)) found.set("IP", terms.IP);
  if (/TcpTestSucceeded/i.test(text)) found.set("TCP", terms.TCP);
  return found;
}
function definitionList(entries) {
  if (!entries.size) return "";
  return (
    '<dl class="terms">' +
    Array.from(
      entries,
      ([short, [full, description]]) =>
        "<dt><strong>" +
        short +
        "</strong> · " +
        full +
        "</dt><dd>" +
        description +
        "</dd>",
    ).join("") +
    "</dl>"
  );
}
function reviewTerms(question, answer, lesson, explanation = "", missed = "") {
  const context = question + " " + answer;
  const core = termsIn(answer, context);
  for (const [key, definition] of termsIn(question, context))
    core.set(key, definition);
  for (const [key, definition] of termsIn(missed, context))
    core.set(key, definition);
  const codes = relatedCodes[lesson.title] ?? [];
  for (const code of codes) core.set(code, terms[code]);
  if (/\/\d{1,2}\b/.test(context) || lesson.title === "Reading a subnet mask")
    core.set("CIDR", terms.CIDR);
  const related = relatedTerms[lesson.title];
  if (related) core.set(related[0], related.slice(1));
  const extra = termsIn(
    [lesson.title, lesson.info, lesson.example, explanation].join(" "),
    context,
  );
  for (const key of core.keys()) extra.delete(key);
  const main = core.size ? core : extra;
  return (
    (main.size
      ? '<section class="definitions"><h3>Key terms</h3>' +
        definitionList(main) +
        "</section>"
      : "") +
    (core.size && extra.size
      ? '<details class="moreTerms"><summary>More terms · ' +
        [...extra.keys()].join(", ") +
        "</summary>" +
        definitionList(extra) +
        "</details>"
      : "")
  );
}
// Teach related terms even when the question only describes the concept.
const relatedTerms = {
  "Calculating a loss rate": [
    "Packet loss",
    "Missing packets",
    "The share of transmitted packets that fail to reach the destination during the measurement interval.",
  ],
  "Tracing a leaf-to-leaf path": [
    "Leaf",
    "Access switch",
    "Connects endpoints to the spine switches in a data center fabric.",
  ],
  "Finding the common failure point": [
    "SPOF",
    "Single Point of Failure",
    "One component whose failure can interrupt an entire service.",
  ],
  "Where the permanent cable ends": [
    "Patch panel",
    "Passive termination point",
    "Provides labeled connections between fixed cabling and replaceable patch cords.",
  ],
  "Following the heat": [
    "Intake",
    "Air inlet",
    "The side of a device that draws in cooler air.",
  ],
  "When to undo a change": [
    "Rollback",
    "Restoration of the previous state",
    "Returns a system to a known working configuration when a change fails.",
  ],
  "Building a useful baseline": [
    "Baseline",
    "Reference measurement",
    "A record of typical conditions used to identify unusual behavior.",
  ],
  "Recognizing a deceptive request": [
    "Phishing",
    "Message-based deception",
    "An attempt to trick someone into revealing information or taking an unsafe action.",
  ],
  "Checking individual access": [
    "Tailgating",
    "Unauthorized physical entry",
    "Following an authorized person through a controlled entrance without individual clearance.",
  ],
  "Hardening a new device": [
    "Hardening",
    "Reducing exposure",
    "Securing a device by removing unsafe defaults, unnecessary access and unused services.",
  ],
  "Testing one variable": [
    "Known-good",
    "Verified working component",
    "A tested replacement that helps isolate whether a suspected part caused a fault.",
  ],
  "What belongs in an incident record?": [
    "RCA",
    "Root Cause Analysis",
    "Investigates the underlying reason for an incident so the team can prevent it from recurring.",
  ],
  "Reading a wire map": [
    "Open",
    "Broken circuit",
    "A conductor has no continuous path between its two ends.",
  ],
  "Counting campus tiers": [
    "Core",
    "Network backbone",
    "The high-capacity layer linking distribution blocks in a campus network.",
  ],
  "Putting events in order": [
    "Syslog",
    "System logging",
    "A standard way for devices to send event messages to a log collector.",
  ],
  "Where copies of data live": [
    "Data residency",
    "Location of stored data",
    "The geographic location where records, replicas and backup copies are kept.",
  ],
  "Reading administrative and link state": [
    "Admin state",
    "Administrative state",
    "The configured setting that permits or disables use of an interface.",
  ],
  "Counting links in a mesh": [
    "Full mesh",
    "All-to-all topology",
    "Every pair of sites has a direct link.",
  ],
  "Planning a safe restoration": [
    "Backout plan",
    "Rollback procedure",
    "Documents how to reverse a change and confirm that service has recovered.",
  ],
  "Tracing a mystery cable": [
    "Toner",
    "Tone generator",
    "Places a signal on a compatible cable so a probe can identify its other end.",
  ],
  "Using a failed test": [
    "Escalation",
    "Referral for additional support",
    "Hands the problem and collected evidence to someone with the required access or expertise.",
  ],
};
const relatedCodes = {
  "Finding hardware in a rack": ["U"],
  "What a flow record leaves out": ["IPFIX"],
  "How ready is the recovery site?": ["DR"],
  "Separating management traffic": ["OOB"],
  "Sizing access to the task": ["PoLP"],
  "What happens when a queue fills": ["QoS"],
  "Who receives a multicast stream?": ["IGMP"],
  "When support runs out": ["EOS"],
  "How a mirror port sees other traffic": ["SPAN"],
  "Recognizing electrical interference": ["EMI"],
  "Following light in a fiber pair": ["Tx", "Rx"],
  "Reading a gap in traceroute": ["ICMP", "TTL"],
  "Spotting configuration drift": ["IaC"],
  "Managing permissions by role": ["RBAC"],
};
