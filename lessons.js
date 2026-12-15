// Short readings keyed to CompTIA Network+ N10-009 objectives, version 6.0.
// Each entry contains reference IDs, a principle and a quick reference table.
const readings = {
  1.1: [
    [1, 9293, 1812],
    "Follow a web request down the OSI model. Each layer adds information the receiving side can interpret. A router replaces the local frame at each hop. The destination IP normally stays the same unless a device translates it.",
    `Layer|Job|Example
7 · Application|Service the program requests|HTTP, DNS
6 · Presentation|Represent data|Encoding, compression, encryption
5 · Session|Organize conversations|Dialog, checkpoints
4 · Transport|Address applications|TCP segments, UDP datagrams, ports
3 · Network|Route between networks|IP packets, routers
2 · Data link|Deliver on a local link|Frames, MAC addresses, switches
1 · Physical|Move bits|Light, radio, electrical signals`,
  ],
  1.2: [
    [2, 3, 104, 106],
    "Trace the path from client to service. An access point bridges wireless traffic onto the LAN. A switch forwards frames within a VLAN. A router picks the next network. Several functions can share one box.",
    `Device|What it does
Firewall|Permits or denies traffic by policy
IDS / IPS|An IDS reports suspected threats. An inline IPS can block them.
Proxy|Acts on behalf of a client or service
Load balancer|Spreads requests across healthy servers
CDN|Caches content near users
NAS / SAN|NAS presents files. A SAN provides block storage.
Wireless controller|Coordinates settings across access points
TTL|An IPv4 router decrements time to live on forwarding. A packet that runs out of hops is discarded.
VPN|Create a private logical path over shared infrastructure
QoS|Classifies and schedules traffic during contention`,
  ],
  1.3: [
    [4, 5, 105],
    "Ask who manages the operating system. With infrastructure as a service (IaaS), you patch the guest OS. With platform as a service (PaaS), you deploy your code on a managed runtime. Software as a service (SaaS) delivers a finished application.",
    `Concept|Decision
Public / private / hybrid|Shared provider infrastructure, dedicated cloud, or coordinated use of both
VPC|Define an isolated virtual network with subnets and routes
Internet gateway|Provide an internet path for appropriately addressed resources
NAT gateway|Let private hosts initiate outbound sessions through translation
VPN / private circuit|Encrypted tunnel over another network vs. dedicated connectivity
Security group|Limit traffic to a workload
Scalability / elasticity|Ability to add capacity / adjust capacity up and down with demand
Multitenancy|Customers share underlying resources while their workloads stay logically isolated
Security list|Some providers apply a list of traffic rules across a subnet
NFV|Run a network function such as routing in software`,
  ],
  1.4: [
    [7, 9, 9293, 7766, "iana", 6409, 8314, 9114, 3261, 3417],
    "A port identifies an application endpoint. TCP provides an ordered byte stream with retransmissions. UDP sends independent datagrams. These are common defaults. A service can run on another port. For email, remember relay on 25, submission with STARTTLS on 587 and implicit TLS on 465.",
    `Port|Transport|Service and purpose
20 / 21|TCP|FTP · File Transfer Protocol. Active data normally originates from 20. Control uses 21. Passive data uses a negotiated port.
22|TCP|SSH · Secure Shell and SFTP · SSH File Transfer Protocol
23|TCP|Telnet · plaintext terminal
25|TCP|SMTP · Simple Mail Transfer Protocol, server relay
53|UDP / TCP|DNS · Domain Name System. Queries commonly use UDP. TCP supports large replies and zone transfers.
67 / 68|UDP|DHCP · Dynamic Host Configuration Protocol, IPv4 server 67 and client 68
69|UDP|TFTP · Trivial File Transfer Protocol, initial request
80|TCP|HTTP · Hypertext Transfer Protocol
123|UDP|NTP · Network Time Protocol
161 / 162|UDP|SNMP · Simple Network Management Protocol. Poll agents on 161. Receive notifications on 162.
389|TCP|LDAP · Lightweight Directory Access Protocol
443|TCP / UDP|HTTPS · Secure web traffic. HTTP/3 uses QUIC over UDP.
445|TCP|SMB · Server Message Block, file shares
514|UDP|Syslog · event messages
587 / 465|TCP|SMTP submission · STARTTLS / implicit TLS
636|TCP|LDAPS · LDAP over TLS
1433|TCP|Microsoft SQL Server default instance
3389|TCP / UDP|RDP · Remote Desktop Protocol
5060 / 5061|TCP or UDP / TLS over TCP|SIP · Session Initiation Protocol. Call signaling, with TLS on 5061`,
  ],
  1.5: [
    [12, 14, 15, 76, 110, 138],
    "Match both ends by protocol, speed, wavelength, connector and fiber type. An SFP or QSFP describes the module format. Check whether the port supports Ethernet or Fibre Channel. A connector that fits can still carry the wrong signal.",
    `Medium|What to remember
Cat 5e / Cat 6A|1 Gbps / 10 Gbps respectively over a compliant 100 m channel. Typically 90 m permanent plus 10 m patch.
Cat 6|10 Gbps up to about 55 m under suitable conditions
802.3 / 802.11|Wired Ethernet / wireless LAN standards
Cat 5 / 5e / 6 / 7 / 8|Match channel certification to required speed. Cat 5e improves crosstalk performance over 5. Cat 7 is an ISO shielded system. Cat 8 supports 25 or 40 Gbps over a 30 m channel.
DAC|Twinax direct attach copper for short equipment links
Multimode fiber|Shorter runs, often 850 nm. 10GBASE-SR reaches 300 m on OM3.
Single-mode fiber|Longer runs. 10GBASE-LR reaches 10 km on suitable fiber.
LC / SC / ST / MPO|Small latch / push-pull / twist lock / multi-fiber
RJ11 / RJ45|Telephone / twisted-pair Ethernet
F-type / BNC|Threaded / bayonet coaxial connectors
Plenum|Use rated cable where air-handling space rules require it
Cellular / satellite|Check carrier coverage, line of sight and delay`,
  ],
  1.6: [
    [17, 18],
    "Draw the links that survive a failure. In a star, losing one spoke affects that endpoint. Losing the hub affects every spoke. A full mesh of n nodes needs n × (n − 1) ÷ 2 links because each link joins two ends. Five nodes need ten.",
    `Design|Path
Point to point|One link joins two peers
Hybrid|Mix designs, for example stars joined by a mesh
Three-tier|Access connects hosts, distribution aggregates and applies policy, core carries traffic between blocks
Collapsed core|Combine distribution and core
Spine and leaf|Each leaf reaches each spine. Two leaves typically communicate through one spine.
East-west / north-south|Between internal workloads / entering or leaving the environment`,
  ],
  1.7: [
    [20, 22, 23, 24, 4632, 3021, 1918, 3927, 6598],
    "IPv4 has 32 bits. The slash tells you how many are fixed. Each extra network bit halves the address count. For 50 hosts, a /27 gives 30 usable addresses. A /26 gives 62, so it is the smallest conventional subnet that fits.",
    `Range|Use
10.0.0.0/8|Private · all 10.x.x.x
172.16.0.0/12|Private · 172.16 through 172.31
192.168.0.0/16|Private · all 192.168.x.x
169.254.0.0/16|Link-local · APIPA can indicate a missing DHCP lease
127.0.0.0/8|Loopback · local host
100.64.0.0/10|Provider shared address space
224.0.0.0/4|Multicast
0.0.0.0/0|Default route
Legacy classes|A, B and C used /8, /16 and /24 defaults. D was multicast and E reserved. Use the supplied CIDR prefix today.
VLSM|Allocate different subnet sizes. Place the largest aligned blocks first to avoid fragmentation.`,
  ],
  1.8: [
    [26, 27, 28, 29, 30, 7348, 4291, 4193, 8200],
    "Separate the policy from the path. Software-defined networking (SDN) lets a controller program forwarding behavior. SD-WAN can steer a voice call over the lowest-delay link while a backup uses a cheaper path.",
    `Term|Principle
Zero-touch provisioning|Fetch an approved configuration during initial setup
VXLAN|Carry Layer 2 frames over a routed underlay, including between data centers
Zero trust|Evaluate identity, device and policy for each resource. Grant only needed access.
SSE / SASE|SSE delivers security services. SASE combines them with wide-area connectivity.
IaC|Keep reusable templates in version control, review changes and compare deployed state to detect drift
IPv6|128 bits in eight hexadecimal groups. Drop leading zeros. Replace one run of zero groups with :: once.
IPv6 special addresses|:: is unspecified, ::1 is loopback, fe80::/10 is link-local, fc00::/7 is unique local and ff00::/8 is multicast
IPv6 example|2001:0db8:0000:0000:0000:0000:0000:0001 becomes 2001:db8::1. A /64 leaves 64 interface bits.
Dual stack / tunneling / NAT64|Run both IP versions / wrap one protocol inside another / translate IPv6 traffic for IPv4 destinations`,
  ],
  2.1: [
    [32, 33, 34, 1812, 5798],
    "Separate route installation from forwarding. Among sources for the same prefix, a router can prefer lower administrative distance. A routing protocol uses its own metric to select paths. For a packet, the most specific matching installed prefix wins.",
    `Term|Example
Longest prefix|10.2.3.9 matches /0, 10.0.0.0/8 and 10.2.3.0/24. Use /24.
Static / dynamic|Administrator supplies a route / routers exchange reachability
OSPF|Link state, compares path cost
EIGRP|Advanced distance vector, normally uses bandwidth and delay
BGP|Path vector, uses attributes and policy between autonomous systems
NAT / PAT|Translate addresses / share an address by tracking ports
FHRP|Routers share a virtual gateway IP for failover
Subinterface|One physical router interface can serve multiple tagged VLANs`,
  ],
  2.2: [
    [35, 36, 37, 79, 108, 120],
    "A VLAN creates a broadcast domain. A laptop reaches a neighbor in the same VLAN through switching. To reach another VLAN it needs a Layer 3 gateway such as a switch virtual interface (SVI).",
    `Feature|Check
Access port|One untagged data VLAN. A phone may also use a tagged voice VLAN.
802.1Q trunk|Carry multiple VLANs. Check allowed lists and matching native VLANs for untagged traffic.
STP|Lowest bridge ID wins root. Other switches choose a root port. Alternate paths can discard traffic to prevent loops.
LACP|Negotiate a logical bundle. One flow may stay on one member.
Speed / duplex|Use compatible negotiation at both ends
MTU|Common Ethernet IP MTU is 1500 bytes. Jumbo frames need support across the path.`,
  ],
  2.3: [
    [38, 39, 41, 125],
    "Start with coverage and airtime. A wider channel can carry more data but leaves fewer independent channels. In a busy office, narrow channels often make reuse easier. Check local rules and client support.",
    `Topic|Remember
2.4 GHz|Often greater reach. Use 1, 6 and 11 for a conventional US 20 MHz plan.
5 GHz|More channel choices. Some channels require radar detection and channel changes.
6 GHz|Wi-Fi 6E and capable newer clients. Check local restrictions.
802.11|b/g use 2.4, a/ac use 5, n supports 2.4 and 5, ax adds 6 with 6E
SSID / BSSID|Network name / identifier of an individual basic service set
ESS / BSS|Multiple basic service sets can form an extended service set for roaming
Autonomous / lightweight AP|Local configuration / centrally managed configuration
802.11h|Dynamic frequency selection and transmit power control in the 5 GHz band
Band steering|Encourage capable clients toward another band
Infrastructure / ad hoc / mesh|Use an AP / communicate as peers / relay across nodes
Directional / omni|Focus on a path / spread around an antenna
WPA2 / WPA3 Personal|Shared secret with PSK / SAE authentication
Enterprise / guest|802.1X per-user access / isolated access, often with a captive portal`,
  ],
  2.4: [
    [42, 43, 78, 130],
    "Follow the cable from the desk to the patch panel, switch and uplink. The main distribution frame (MDF) connects distribution areas. An intermediate distribution frame (IDF) serves a local floor or zone.",
    `Check|Decision
Rack|1U is 1.75 inches. Check depth, weight, airflow and cable clearance.
Power over Ethernet|802.3af / at / bt supply up to 15.4 / 30 / 60 or 90 W at the source. Less reaches the device.
Power budget|12 phones × 10 W = 120 W. Check total switch budget and each port.
UPS / PDU|Battery backup / distribute rack power. Use the UPS runtime chart for the actual load.
Environment|Keep hot exhaust separate from intake. Monitor heat, humidity and water. Follow grounding and fire requirements.`,
  ],
  3.1: [
    [45, 46, 47, 144],
    "Start a change with a known working configuration. Record the owner, impact, approval, maintenance window and rollback trigger. After verification, update the baseline so the next person can distinguish an approved change from drift.",
    `Question|Document
Where is it mounted?|Rack elevation
Which wall jack?|Cable and port map
Which networks connect?|Logical diagram and VLAN plan
Who owns this address?|IP address management (IPAM)
What equipment is covered?|Asset inventory, warranty and support dates
What uptime is promised?|Service level agreement (SLA)
Can we recover?|Versioned configuration backup and tested restore
Golden configuration|Approved baseline. Compare it with the running configuration before replacing a device.
Heat map|Locate weak coverage using measured wireless signal levels on a floor plan
Decommissioning|Export required records, remove credentials, sanitize storage and retire the asset record
EOL / EOS|Check vendor lifecycle dates for sales, patches and support separately`,
  ],
  3.2: [
    [48, 49, 7011, 2863, 3416],
    "Compare the same metric over similar periods. A counter accumulates. Subtract the earlier reading from the later one before dividing by time. If a counter falls, check for a reset or wrap first.",
    `Need|Choose
Trends|Poll SNMP counters identified by object IDs (OIDs) in a MIB
Urgent event|SNMP trap or acknowledged inform
SNMPv2c|Community strings provide basic access control without encryption
Discovery|Compare scheduled inventory with a one-time check after a change
SIEM|Correlate events from several systems and alert on unusual patterns
Protected management|SNMPv3 authPriv for authentication and privacy
Event timeline|Central syslog with synchronized clocks
Talkers and volume|Flow records such as IPFIX
Packet contents|Mirror a port or use a network tap. Encryption can hide payloads.
Service health|Test a real transaction against a baseline`,
  ],
  3.3: [
    [51],
    "At 10:00 a service fails. The last usable backup is from 09:45. Restoration finishes at 10:40. You lost 15 minutes of changes and experienced 40 minutes of downtime. Compare each number with its own target.",
    `Metric|Meaning
RPO|Recovery point objective. Maximum tolerable data loss measured in time.
RTO|Recovery time objective. Target time to restore service.
MTTR|Mean time to repair. Total repair time ÷ repairs.
MTBF|Mean time between failures. Operating time ÷ failures.
Hot / warm / cold|Ready to take over / partly equipped / facilities requiring setup
Active-active / active-passive|Both serve requests / one waits on standby
Tabletop / validation|Discuss the plan / prove it works in a controlled test`,
  ],
  3.4: [
    [53, 54, 55, 56, 57, 58, 1035, 3596, 2782, 4862, 8915],
    "A new IPv4 client typically uses DHCP Discover, Offer, Request and Acknowledge (DORA). A relay forwards requests to a server on another network. The lease can include a mask, default gateway and DNS servers.",
    `Service|Purpose
Scope / exclusion / reservation|Pool for a subnet / withheld address / consistent lease for one client
SLAAC|IPv6 hosts use router advertisements to form addresses. Routers advertise the default route.
A / AAAA|Name to IPv4 / IPv6
PTR|Reverse lookup from address to name
CNAME|Alias to another name
MX|Mail exchanger. Lower preference wins.
TXT / SRV|Text such as mail policy / service target and port
NS / SOA|Authoritative name servers / zone metadata and serial
Hosts file|A local mapping can override DNS depending on lookup order
Recursive / authoritative|Find and cache an answer / serve a zone from its records
Primary / secondary|Maintain zone data / transfer a copy
DNSSEC / DoH / DoT|Authenticate DNS data / encrypt DNS over HTTPS / encrypt DNS over TLS
NTP / PTP / NTS|Synchronize clocks / high precision timing / secure NTP exchanges`,
  ],
  3.5: [
    [59, 60, 4251],
    "Choose a management path that survives the likely failure. In-band access shares production infrastructure. A separately connected console server can provide out-of-band access during a routing outage.",
    `Method|Use
Site-to-site VPN|Join networks through gateways
Clientless VPN|Reach selected applications through a browser portal
Client VPN|Connect one remote endpoint
Full / split tunnel|Send all traffic through the VPN / only selected routes
SSH|Encrypted command line. Validate the host key.
GUI / API|Interactive administration / scripted, repeatable changes
Jump host|Central checkpoint for administrative access
Console|Direct management when IP connectivity fails`,
  ],
  4.1: [
    [61, 62, 64, 65, 127, 128],
    "Confidentiality limits who can read data. Integrity protects against unauthorized changes. Availability keeps services usable. A threat may exploit a vulnerability. Assess risk by weighing likelihood and impact.",
    `Control|Distinction
AAA|Authentication proves identity, authorization grants actions, accounting records use
MFA|Combine different factors such as a password and a physical token
SSO / SAML|One sign-in across applications / signed identity assertions
RADIUS / TACACS+|Common network admission / device administration with granular authorization
LDAP / RBAC|Directory access / permission by role
PKI|Check trust chain, validity and name. Self-signed certificates require separately established trust.
Encryption|TLS protects data in transit. Disk encryption protects stored data.
Segmentation|Separate guests, personal devices, IoT and industrial control networks by required access
PCI DSS / GDPR|Payment card security / personal data protection under applicable EU law
Geofencing / time restrictions|Limit access by reported location or approved hours
Honeypot / honeynet|An isolated decoy resource or collection of decoys used to observe suspicious activity
GDPR and locality|Identify what personal data is processed, where it is stored and which transfer requirements apply
Physical security|Locks limit entry. Cameras support review. Check data location requirements separately.`,
  ],
  4.2: [
    [61, 70, 71],
    "Identify what users lost and verify the evidence. A familiar Wi-Fi name alone cannot prove who operates the access point. Compare the access point with inventory and report suspicious changes.",
    `Threat|Potential impact
DoS / DDoS|Service exhaustion from one or many sources
Rogue DHCP|Clients receive unintended gateway or DNS settings
Rogue AP / evil twin|Unauthorized access point / imitation of a trusted network
ARP spoofing / DNS poisoning|False local address mapping / incorrect cached name resolution
On-path interception|Traffic can be observed or altered in transit
VLAN hopping / MAC flooding|Compromised segmentation / unexpected frame flooding
Phishing / shoulder surfing|Deceptive requests / observation of sensitive information
Tailgating / dumpster diving|Unauthorized entry / exposure of discarded information
Malware|Disruption, unauthorized access or data loss`,
  ],
  4.3: [
    [73, 74, 115, 65],
    "Write the access requirement in plain language first. A guest needs internet service and approved DNS, while staff file shares should remain private. Test both the permitted and denied paths after a change.",
    `Control|Role
Hardening|Replace default credentials, patch software and disable unused services
NAC|Evaluate identity or device posture before granting access
802.1X|Supplicant requests access, authenticator controls the port, authentication server decides
Port security|Limit learned MAC addresses. MAC filtering alone gives weak identity assurance.
ACL|Match source, destination, protocol and direction. Check rule order and default action.
Screened subnet|Isolate public services from internal systems
URL / content filtering|Restrict destinations or categories of content`,
  ],
  5.1: [
    [75],
    "One employee loses access after moving desks. Before changing a shared switch, check whether other users are affected. A problem isolated to one jack calls for a different first test than a building-wide outage.",
    `Step|Action
1 · Identify|Collect symptoms, scope and recent changes
2 · Theorize|Start with likely causes. Work up from cabling, down from applications or split the path.
3 · Test|Change one variable. If disproved, reconsider or escalate.
4 · Plan|Assess impact, approval and rollback
5 · Implement|Apply the fix or escalate with evidence
6 · Verify|Confirm full service with users and prevent recurrence
7 · Document|Record findings, actions and outcomes`,
  ],
  5.2: [
    [76, 77, 78, 85, 121],
    "A link light establishes only part of the story. Compare both interfaces, then substitute a known-good patch lead. Watch whether errors continue to rise after the change.",
    `Symptom|Check
No carrier|Power, administrative state, correct port and cable continuity
Open / short / split pair|Broken conductor / unintended contact / incorrect pair grouping
Attenuation / crosstalk|Signal weakens over distance / nearby pairs interfere. Shielded twisted pair (STP) adds shielding compared with UTP.
Administrative down / error disabled|Intentionally shut down / automatically disabled after a fault. Investigate the recorded cause first.
Suspended member|Check compatibility with its link aggregation group
Drops|Compare congestion, buffer use and policy counters with physical errors
CRC errors|Corruption from noise, damaged media or a duplex issue
Runts / giants|Frames below the minimum / above the accepted size
Late collisions|Duplex mismatch or excessive segment length
Optical link down|Cleanliness, matched modules, transmit-to-receive polarity and optical budget
AP reboots|PoE class, switch power budget and cable loss`,
  ],
  5.3: [
    [79, 80, 54, 56],
    "Work outward from the host. Verify its address and mask, test a local peer, then the gateway, a remote IP and finally a name. A blocked test can mimic an outage, so confirm with a second observation.",
    `Symptom|Likely next check
169.254.x.x|Lease availability, VLAN, relay and DHCP service
Local only|Gateway address, mask and routing
One VLAN missing|Access assignment, allowed trunk list and SVI status
IP works, name fails|Resolver configuration, record and cache
Intermittent address conflict|Duplicate static address or overlapping DHCP range
Widespread broadcast traffic|Layer 2 loop, spanning tree root and port states
One application denied|Service status, ACL direction and rule order`,
  ],
  5.4: [
    [81, 82, 2680, 3393],
    "Bandwidth is capacity. Throughput is the measured delivery rate. Goodput counts useful application data. A fast link can still give poor calls when delays vary or queues drop packets.",
    `Metric|Interpretation
Latency|Time spent in transit. Round-trip measurements include the return path.
Jitter|Variation in packet delay. Voice can break up even with low average delay.
Loss|Missing ÷ sent × 100. If 490 of 500 arrive, 10 ÷ 500 × 100 = 2%.
Congestion|Offered load exceeds capacity. Look for queue growth and drops.
Contention|Devices compete for shared airtime
Roaming|Check coverage overlap, interference, authentication delays and client behavior
Bottleneck|A 100 Mbps uplink can constrain many gigabit access ports`,
  ],
  5.5: [
    [83, 84, 85, 100, 102, 103, "wireshark"],
    "Pick the tool that answers the smallest useful question. If a name fails, inspect the configured resolver and compare its reply with the expected record. A successful ping alone cannot confirm a working web application.",
    `Tool|Question
ipconfig / ip / ifconfig|What address and interface state does the host have?
ping|Does the target reply to echo requests?
tracert / traceroute|Which hops respond? A silent hop can still forward traffic.
nslookup / dig|What did the resolver return?
arp / ip neigh|Which local link address corresponds to a neighbor?
netstat / ss|Which sockets are listening or connected?
Wireshark / tcpdump|Which packets crossed this capture point?
LLDP / CDP|What device advertises itself on this link?
Switch tables|Compare MAC-to-port, IP-to-MAC, route, interface counters and running configuration
Network tap|Provide a copy of link traffic to an analyzer
Visual fault locator|Identify a fiber strand or visible light leak using appropriate optical safety procedures
Toner / wire mapper|Identify a cable / check conductor positions
TDR / OTDR|Estimate distance to a copper / fiber fault
Wi-Fi analyzer|Check signal, competing networks and channels`,
  ],
};
