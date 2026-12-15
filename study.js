// Original study notes. The first 168 IDs match the saved question IDs.
// Each reference points to a lesson or an additional technical source.
const studyReferences = {
  wireshark: [
    "Wireshark · Display filters",
    "https://www.wireshark.org/docs/wsug_html_chunked/ChWorkBuildDisplayFilterSection.html",
  ],
  1035: ["RFC 1035", "https://www.rfc-editor.org/rfc/rfc1035.txt"],
  7348: ["RFC 7348", "https://www.rfc-editor.org/rfc/rfc7348.txt"],
  3414: ["RFC 3414", "https://www.rfc-editor.org/rfc/rfc3414.txt"],
  2131: ["RFC 2131", "https://www.rfc-editor.org/rfc/rfc2131.txt"],
  3927: ["RFC 3927", "https://www.rfc-editor.org/rfc/rfc3927.txt"],

  1: [
    "Professor Messer · Understanding the OSI model",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/understanding-the-osi-model-n10-009/",
  ],
  2: [
    "Professor Messer · Networking devices",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/networking-devices-n10-009/",
  ],
  3: [
    "Professor Messer · Networking functions",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/networking-functions-n10-009/",
  ],
  4: [
    "Professor Messer · Designing the cloud",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/designing-the-cloud-n10-009/",
  ],
  5: [
    "Professor Messer · Cloud models",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/cloud-models-n10-009/",
  ],
  7: [
    "Professor Messer · Common ports",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/common-ports-n10-009/",
  ],
  9: [
    "Professor Messer · Network communication",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/network-communication-n10-009/",
  ],
  12: [
    "Professor Messer · Optical fiber",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/optical-fiber-n10-009/",
  ],
  14: [
    "Professor Messer · Network transceivers",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/network-transceivers-n10-009/",
  ],
  15: [
    "Professor Messer · Fiber connectors",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/fiber-connectors-n10-009/",
  ],
  17: [
    "Professor Messer · Network topologies",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/network-topologies-n10-009/",
  ],
  18: [
    "Professor Messer · Network architectures",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/network-architectures-n10-009/",
  ],
  20: [
    "Professor Messer · IPv4 addressing",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/ipv4-addressing-n10-009/",
  ],
  22: [
    "Professor Messer · IPv4 subnet masks",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/ipv4-subnet-masks-n10-009/",
  ],
  23: [
    "Professor Messer · Calculating IPv4 subnets and hosts",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/calculating-ipv4-subnets-and-hosts-n10-009/",
  ],
  24: [
    "Professor Messer · Magic number subnetting",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/magic-number-subnetting-n10-009/",
  ],
  26: [
    "Professor Messer · Software defined networking",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/software-defined-networking-n10-009/",
  ],
  27: [
    "Professor Messer · Virtual extensible lan",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/virtual-extensible-lan-n10-009/",
  ],
  28: [
    "Professor Messer · Zero trust",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/zero-trust-n10-009/",
  ],
  29: [
    "Professor Messer · Infrastructure as code",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/infrastructure-as-code-n10-009/",
  ],
  30: [
    "Professor Messer · IPv6 addressing",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/ipv6-addressing-n10-009/",
  ],
  32: [
    "Professor Messer · Dynamic routing",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/dynamic-routing-n10-009/",
  ],
  33: [
    "Professor Messer · Routing technologies",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/routing-technologies-n10-009/",
  ],
  34: [
    "Professor Messer · Network address translation",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/network-address-translation-n10-009/",
  ],
  35: [
    "Professor Messer · VLANs and trunking",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/vlans-and-trunking-n10-009/",
  ],
  36: [
    "Professor Messer · Interface configurations",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/interface-configurations-n10-009/",
  ],
  37: [
    "Professor Messer · Spanning tree protocol",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/spanning-tree-protocol-n10-009/",
  ],
  38: [
    "Professor Messer · Wireless technologies",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/wireless-technologies-n10-009/",
  ],
  39: [
    "Professor Messer · Wireless networking",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/wireless-networking-n10-009-2/",
  ],
  41: [
    "Professor Messer · Wireless encryption",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/wireless-encryption-n10-009/",
  ],
  42: [
    "Professor Messer · Installing networks",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/installing-networks-n10-009/",
  ],
  43: [
    "Professor Messer · Power",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/power-n10-009/",
  ],
  45: [
    "Professor Messer · Network documentation",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/network-documentation-n10-009/",
  ],
  46: [
    "Professor Messer · Life cycle management",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/life-cycle-management-n10-009/",
  ],
  47: [
    "Professor Messer · Configuration management",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/configuration-management-n10-009/",
  ],
  48: [
    "Professor Messer · SNMP",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/snmp-n10-009/",
  ],
  49: [
    "Professor Messer · Logs and monitoring",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/logs-and-monitoring-n10-009/",
  ],
  51: [
    "Professor Messer · Disaster recovery",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/disaster-recovery-n10-009/",
  ],
  53: [
    "Professor Messer · DHCP",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/dhcp-n10-009/",
  ],
  54: [
    "Professor Messer · Configuring DHCP",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/configuring-dhcp-n10-009/",
  ],
  55: [
    "Professor Messer · IPv6 and SLAAC",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/ipv6-and-slaac-n10-009/",
  ],
  56: [
    "Professor Messer · An overview of DNS",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/an-overview-of-dns-n10-009/",
  ],
  57: [
    "Professor Messer · DNS records",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/dns-records-n10-009/",
  ],
  58: [
    "Professor Messer · Time protocols",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/time-protocols-n10-009/",
  ],
  59: [
    "Professor Messer · VPNs",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/vpns-n10-009/",
  ],
  60: [
    "Professor Messer · Remote access",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/remote-access-n10-009/",
  ],
  61: [
    "Professor Messer · Security concepts",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/security-concepts-n10-009/",
  ],
  62: [
    "Professor Messer · Authentication",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/authentication-n10-009/",
  ],
  64: [
    "Professor Messer · Regulatory compliance",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/regulatory-compliance-n10-009/",
  ],
  65: [
    "Professor Messer · Segmentation enforcement",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/segmentation-enforcement-n10-009/",
  ],
  70: [
    "Professor Messer · Rogue services",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/rogue-services-n10-009/",
  ],
  71: [
    "Professor Messer · Social engineering",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/social-engineering-n10-009/",
  ],
  73: [
    "Professor Messer · Device security",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/device-security-n10-009/",
  ],
  74: [
    "Professor Messer · Security rules",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/security-rules-n10-009/",
  ],
  75: [
    "Professor Messer · Network troubleshooting methodology",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/network-troubleshooting-methodology-n10-009/",
  ],
  76: [
    "Professor Messer · Cable issues",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/cable-issues-n10-009/",
  ],
  77: [
    "Professor Messer · Interface issues",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/interface-issues-n10-009/",
  ],
  78: [
    "Professor Messer · Hardware issues",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/hardware-issues-n10-009/",
  ],
  79: [
    "Professor Messer · Switching issues",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/switching-issues-n10-009/",
  ],
  80: [
    "Professor Messer · Routing and IP issues",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/routing-and-ip-issues-n10-009/",
  ],
  81: [
    "Professor Messer · Performance issues",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/performance-issues-n10-009/",
  ],
  82: [
    "Professor Messer · Wireless issues",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/wireless-issues-n10-009/",
  ],
  83: [
    "Professor Messer · Software tools",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/software-tools-n10-009/",
  ],
  84: [
    "Professor Messer · Command line tools",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/command-line-tools-n10-009/",
  ],
  85: [
    "Professor Messer · Hardware tools",
    "https://www.professormesser.com/network-plus/n10-009/n10-009-video/hardware-tools-n10-009/",
  ],
  100: [
    "Microsoft · ipconfig",
    "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig",
  ],
  101: [
    "Microsoft · Test-NetConnection",
    "https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection",
  ],
  102: [
    "Microsoft · tracert",
    "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tracert",
  ],
  103: [
    "Microsoft · arp",
    "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/arp",
  ],
  104: [
    "AWS · Target health checks",
    "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html",
  ],
  105: [
    "AWS · NAT gateways",
    "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html",
  ],
  106: [
    "AWS · CloudFront edge locations",
    "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html",
  ],
  108: [
    "Cisco · EtherChannel load balancing",
    "https://www.cisco.com/c/en/us/support/docs/lan-switching/etherchannel/12023-4.html",
  ],
  109: [
    "Cloudflare · CNAME records",
    "https://www.cloudflare.com/learning/dns/dns-records/dns-cname-record/",
  ],
  110: [
    "Cisco · 10 Gigabit optics",
    "https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/data_sheet_c78-455693.html",
  ],
  112: [
    "Cloudflare · Role-based access",
    "https://www.cloudflare.com/learning/access-management/role-based-access-control-rbac/",
  ],
  115: [
    "Cisco · Access lists",
    "https://www.cisco.com/c/en/us/support/docs/ip/access-lists/26448-ACLsamples.html",
  ],
  120: [
    "Cloudflare · MTU",
    "https://www.cloudflare.com/learning/network-layer/what-is-mtu/",
  ],
  121: [
    "Fiber Optic Association · Reading OTDR traces",
    "https://www.thefoa.org/tech/ref/testing/OTDR/OTDR.html",
  ],
  125: [
    "Cisco · WPA3 SAE",
    "https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-9/config-guide/b_wl_17_9_cg/m_wpa3.html",
  ],
  127: [
    "Cloudflare · Authentication factors",
    "https://www.cloudflare.com/learning/access-management/what-is-multi-factor-authentication/",
  ],
  128: [
    "Cloudflare · Single sign-on",
    "https://www.cloudflare.com/learning/access-management/what-is-sso/",
  ],
  130: [
    "Cisco · Switch power budgets",
    "https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9200-series-switches/nb-06-cat9200-ser-data-sheet-cte-en.html",
  ],
  138: [
    "Cisco · Gigabit fiber modules",
    "https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/gigabit-ethernet-gbic-sfp-modules/datasheet-c78-366584.html",
  ],
  144: [
    "Microsoft · DHCP scopes",
    "https://learn.microsoft.com/en-us/windows-server/networking/technologies/dhcp/dhcp-scopes",
  ],
  1034: ["RFC 1034", "https://www.rfc-editor.org/rfc/rfc1034.txt"],
  1812: ["RFC 1812", "https://www.rfc-editor.org/rfc/rfc1812.txt"],
  2680: ["RFC 2680", "https://www.rfc-editor.org/rfc/rfc2680.txt"],
  2863: ["RFC 2863", "https://www.rfc-editor.org/rfc/rfc2863.txt"],
  2866: ["RFC 2866", "https://www.rfc-editor.org/rfc/rfc2866.txt"],
  3393: ["RFC 3393", "https://www.rfc-editor.org/rfc/rfc3393.txt"],
  3416: ["RFC 3416", "https://www.rfc-editor.org/rfc/rfc3416.txt"],
  3596: ["RFC 3596", "https://www.rfc-editor.org/rfc/rfc3596.txt"],
  4251: ["RFC 4251", "https://www.rfc-editor.org/rfc/rfc4251.txt"],
  4632: ["RFC 4632", "https://www.rfc-editor.org/rfc/rfc4632.txt"],
  4861: ["RFC 4861", "https://www.rfc-editor.org/rfc/rfc4861.txt"],
  5426: ["RFC 5426", "https://www.rfc-editor.org/rfc/rfc5426.txt"],
  5798: ["RFC 5798", "https://www.rfc-editor.org/rfc/rfc5798.txt"],
  5905: ["RFC 5905", "https://www.rfc-editor.org/rfc/rfc5905.txt"],
  6598: ["RFC 6598", "https://www.rfc-editor.org/rfc/rfc6598.txt"],
  7011: ["RFC 7011", "https://www.rfc-editor.org/rfc/rfc7011.txt"],
  7766: ["RFC 7766", "https://www.rfc-editor.org/rfc/rfc7766.txt"],
  8915: ["RFC 8915", "https://www.rfc-editor.org/rfc/rfc8915.txt"],
  9293: ["RFC 9293", "https://www.rfc-editor.org/rfc/rfc9293.txt"],
  9525: ["RFC 9525", "https://www.rfc-editor.org/rfc/rfc9525.txt"],
};
const studyNotes = {
  0: {
    title: "How a switch learns",
    info: "A switch records the source MAC and incoming port within a VLAN. It looks up the destination MAC to decide where to send the frame.",
    example:
      "If the destination is unknown, the switch normally floods the frame to other forwarding ports in that VLAN. A reply teaches it the missing port.",
    refs: [1],
  },
  1: {
    title: "How TCP fills a gap",
    info: "TCP numbers bytes so the receiver can put arriving data in order. Acknowledgments tell the sender which bytes have arrived, and missing bytes can be sent again.",
    example:
      "If the receiver has bytes 1 through 99 and then gets 200 through 299, its cumulative acknowledgment still asks for byte 100.",
    refs: [1, 9293],
  },
  2: {
    title: "What a health check sees",
    info: "A load balancer checks each backend separately. Its probe can test whether a port accepts connections or whether an application returns an expected response.",
    example:
      "A server can accept TCP and still return HTTP 500. A probe expecting HTTP 200 catches that failure.",
    refs: [2, 104],
  },
  3: {
    title: "Following a wireless frame",
    info: "An access point connects wireless stations to a distribution network. A controller can manage several APs together while a router moves traffic between subnets.",
    example:
      "Two laptops on the same bridged VLAN can exchange data through an AP and switch without using the default gateway.",
    refs: [2],
  },
  4: {
    title: "Who patches the machine?",
    info: "With infrastructure as a service, the provider maintains the hardware and virtualization layer. The customer controls the guest OS, its updates and the software installed on it.",
    example:
      "If you can choose the OS image and schedule kernel upgrades, look for IaaS. A hosted mailbox gives you far less control.",
    refs: [5],
  },
  5: {
    title: "What a platform manages",
    info: "A managed platform handles the operating system and supported runtime. Your team still owns the code, application settings, dependencies and access to the data.",
    example:
      "Deploying a Python app to a managed runtime fits PaaS. Renting a VM and installing Python yourself fits IaaS.",
    refs: [5],
  },
  6: {
    title: "Why DNS uses two transports",
    info: "A DNS server can set the TC flag when a reply exceeds the available UDP response size. The resolver can ask again over TCP, which delivers a stream of bytes.",
    example:
      "Small lookups may succeed while large replies fail. Check that the resolver can reach the DNS server on both TCP and UDP port 53.",
    refs: [7, 7766],
  },
  7: {
    title: "Before a client has an IP",
    info: "A new DHCPv4 client can send a broadcast from 0.0.0.0 to 255.255.255.255. UDP lets the client do that before it has a lease or an established connection.",
    example:
      "In a client capture, look for source port 68 and destination port 67. Replies back to the client use destination 68.",
    refs: [53],
  },
  8: {
    title: "Matching optics to distance",
    info: "A fiber link needs compatible optics, fiber type, speed and signal levels at both ends. Standard 10GBASE-LR optics support up to 10 km over suitable single-mode fiber.",
    example:
      "For a 2 km link, check the LR specification and account for connector and splice losses. A compatible plug alone tells you little about reach.",
    refs: [12, 110],
  },
  9: {
    title: "Counting the entire cable path",
    info: "A copper channel includes the permanent run and the patch cables at both ends. A common structured cabling design allows 90 m for permanent wiring and 10 m total for patch leads.",
    example:
      "An 88 m run plus two 7 m leads totals 102 m. Shortening both leads to 5 m brings the channel to 98 m.",
    refs: [76],
  },
  10: {
    title: "Tracing a leaf-to-leaf path",
    info: "Servers connect to leaves. Each leaf uplinks to every spine, so a path between different leaves normally crosses just one spine. Several spines provide alternative paths.",
    example:
      "With four leaves and two spines, count four times two, or eight fabric links. No leaf-to-leaf links are needed.",
    refs: [17],
  },
  11: {
    title: "Finding the common failure point",
    info: "In a star, the center sits on every path between spokes. A broken spoke usually isolates one device, while a failed center separates all of them.",
    example:
      "If one desk loses access, start with its cable and port. If every desk on one switch drops together, check the switch and its power.",
    refs: [17],
  },
  12: {
    title: "Private IPv4 boundaries",
    info: "The private blocks start at 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. Only the first twelve bits are fixed in the middle block.",
    example:
      "172.20.1.1 falls inside that block. 172.40.1.1 falls outside it. The first octet alone can’t settle the question.",
    refs: [20, 6598],
  },
  13: {
    title: "Reading a subnet mask",
    info: "Each full 255 contributes eight network bits. In the first partial octet, add the leading ones until the first zero. The remaining bits identify hosts.",
    example:
      "240 equals 11110000 in binary. A mask ending in .240 after three 255s gives /28, leaving four host bits and 16 addresses.",
    refs: [22],
  },
  14: {
    title: "What VXLAN wraps",
    info: "A VXLAN tunnel endpoint wraps an Ethernet frame in UDP and IP for transport across a routed network. At the far end another endpoint removes the wrapper and uses the VNI to select the segment.",
    example:
      "Tenant A and tenant B can both use local VLAN 20. Mapping them to different VNIs keeps their traffic in separate overlays.",
    refs: [27],
  },
  15: {
    title: "Which IP version gets used?",
    info: "A dual-stack device has separate IPv4 and IPv6 addresses and routing information. A name can return both A and AAAA records, giving the client a choice of paths.",
    example:
      "If a site works over IPv4 only, check the IPv6 address, default route and AAAA response separately.",
    refs: [30],
  },
  16: {
    title: "Choosing among matching routes",
    info: "First eliminate prefixes that don’t contain the destination. Among the installed routes that remain, more matching network bits mean a smaller, more specific destination range.",
    example:
      "For 10.8.4.7, a route to 10.8.4.0/24 beats 10.8.0.0/16. For 10.8.5.7, that same /24 drops out.",
    refs: [33, 1812],
  },
  17: {
    title: "How replies find the right host",
    info: "Port address translation records a mapping between a private endpoint and a public address and port. The gateway consults that state when the reply arrives.",
    example:
      "Two clients can both use source port 51000. The gateway might map them to public ports 51000 and 51001 so their replies stay separate.",
    refs: [34],
  },
  18: {
    title: "How OSPF builds a route",
    info: "Routers share link-state information within an area. Each router builds a map and calculates paths from its own position using the sum of interface costs.",
    example:
      "A two-link path with costs 5 and 5 beats a one-link path costing 30. Counting hops alone would give the wrong result.",
    refs: [32],
  },
  19: {
    title: "Keeping a gateway reachable",
    info: "A group of routers presents a shared virtual gateway to hosts. In VRRP, one router normally forwards for that virtual address while a backup watches for advertisements.",
    example:
      "When the active router fails, a backup can take over. Clients keep the same configured default gateway.",
    refs: [33, 5798],
  },
  20: {
    title: "Following a VLAN across a trunk",
    info: "A VLAN must exist where needed and be allowed across each trunk in its path. A link can be up and carrying other VLANs while filtering just one.",
    example:
      "If VLAN 40 stops at the second switch, compare the two ends of that link. After a change, retest the VLANs that already worked.",
    refs: [35],
  },
  21: {
    title: "Why redundant paths can loop",
    info: "Ethernet frames have no IP-style hop limit at Layer 2. Broadcast copies can circulate through redundant links. Spanning tree selects a root and keeps a loop-free set of forwarding paths.",
    example:
      "A blocked redundant path can be healthy. If a forwarding link fails, spanning tree may activate an alternate path.",
    refs: [37],
  },
  22: {
    title: "What a VLAN tag carries",
    info: "An 802.1Q tag identifies the VLAN of a frame crossing a shared Ethernet link. The receiving switch uses that information to keep traffic in the correct broadcast domain.",
    example:
      "A workstation can send untagged traffic on an access port. The switch adds the VLAN tag for the trunk and removes it on the far access port.",
    refs: [35],
  },
  23: {
    title: "How a link bundle works",
    info: "LACP exchanges information between neighboring devices so compatible ports can join a logical link. A traffic distribution algorithm then selects a member for each flow.",
    example:
      "If one member drops, traffic can move to the remaining members. Check aggregate capacity again because the bundle now has fewer active links.",
    refs: [36, 108],
  },
  24: {
    title: "Why channel numbers can mislead",
    info: "In the 2.4 GHz band, most adjacent channel centers are only 5 MHz apart. A 20 MHz transmission therefore overlaps several nearby channel numbers.",
    example:
      "Channels 1 and 3 are only 10 MHz apart. Channels 1 and 6 are 25 MHz apart. Check allowed channels and nearby APs before assigning them.",
    refs: [38],
  },
  25: {
    title: "Reading a Wi-Fi scan",
    info: "The SSID is the name users join. The BSSID identifies one basic service set, often associated with a particular AP radio. One radio can advertise multiple BSSIDs.",
    example:
      "If a laptop roams between APs, its network name may stay the same while the BSSID changes. Use the BSSID to identify the current connection.",
    refs: [39],
  },
  26: {
    title: "How WPA3-Personal starts a session",
    info: "Simultaneous Authentication of Equals lets both sides establish shared key material using a password. The connection then uses session keys to protect data.",
    example:
      "A network asking for a shared passphrase can use WPA3-Personal. A network requiring individual enterprise credentials typically uses 802.1X.",
    refs: [41, 125],
  },
  27: {
    title: "Aiming wireless coverage",
    info: "Antenna gain describes how strongly an antenna concentrates energy in a direction. A narrow beam helps a point-to-point link but covers less space off to the sides.",
    example:
      "To connect two fixed buildings, align directional antennas. To cover desks around a central AP, consider a wider radiation pattern.",
    refs: [39],
  },
  28: {
    title: "Checking a PoE budget",
    info: "Start with the power the switch reserves per device. Multiply by the number of devices and compare the sum with the available switch budget. Each port has its own limit too.",
    example:
      "A 150 W supply can reserve 15 W for ten cameras. An eleventh camera needs another 15 W even if several Ethernet ports are empty.",
    refs: [78, 130],
  },
  29: {
    title: "Where the permanent cable ends",
    info: "A patch panel gives each fixed cable run a labeled termination. A short, replaceable cord connects that termination to the selected switch port.",
    example:
      "To move a desk from port 7 to port 12, move the patch cord at the rack and update the port map. The wall cable stays put.",
    refs: [42],
  },
  30: {
    title: "How long backup power lasts",
    info: "A UPS supplies stored energy during a power outage. Runtime depends on load, battery condition and conversion losses. A rack PDU can distribute the UPS output to several devices.",
    example:
      "For a closet with phones powered over Ethernet, include the phones in the switch load when estimating battery runtime.",
    refs: [43],
  },
  31: {
    title: "Following the heat",
    info: "A cold aisle feeds equipment intakes. Exhaust faces a separate hot aisle so warm air can return to cooling equipment without mixing into the supply.",
    example:
      "If a replacement switch blows toward the cold aisle, check its fan direction. One reversed device can heat the air entering a neighboring rack.",
    refs: [42],
  },
  32: {
    title: "When to undo a change",
    info: "Before a change, capture the working configuration, decide what failure triggers a rollback and reserve enough time to restore and test the old state.",
    example:
      "For a gateway replacement, agree on a cutoff time. If branch connectivity still fails at that time, restore the prior gateway and test a remote application.",
    refs: [47],
  },
  33: {
    title: "Tracking address ownership",
    info: "IP address management connects subnet plans, assigned addresses and available space. Lease data can help track dynamic clients, while static assignments need their own records.",
    example:
      "If a printer already uses .30 manually, an empty DHCP lease list may be misleading. Check the static inventory before assigning .30 again.",
    refs: [45, 144],
  },
  34: {
    title: "Finding hardware in a rack",
    info: "A rack elevation records the vertical position and size of equipment in rack units. Port maps and network diagrams answer different questions about cabling and logical connections.",
    example:
      "A ticket that names rack B and units 15 through 16 identifies where to look. Use the port map next to find the connected wall jack.",
    refs: [45],
  },
  35: {
    title: "What SNMPv3 protects",
    info: "SNMPv3 can provide message authentication, integrity and privacy. The security level determines which protections apply. With authNoPriv, someone observing traffic can still read its contents.",
    example:
      "If policy requires confidential counters, confirm that both the manager and agent use authPriv rather than relying on the version number alone.",
    refs: [48],
  },
  36: {
    title: "What a flow record leaves out",
    info: "A flow exporter groups packets using fields such as addresses, protocol and ports. It can report totals and timing without retaining the full application conversation.",
    example:
      "To find the largest sender, rank flows by byte count. To inspect a particular application message, you may need a packet capture instead.",
    refs: [49, 7011],
  },
  37: {
    title: "Building a useful baseline",
    info: "Normal traffic changes by hour, weekday and season. A baseline collects comparable measurements so a new observation has context.",
    example:
      "If Mondays usually reach 70%, a 65% sample may be ordinary. If Mondays usually reach 15%, check which flows account for the increase.",
    refs: [49],
  },
  38: {
    title: "Two clocks in disaster recovery",
    info: "RPO looks backward from the incident to the newest usable data. RTO looks forward from disruption to the deadline for restoring service.",
    example:
      "An outage at noon with a 30-minute RPO requires recoverable data from 11:30 or later. A two-hour RTO puts the restoration deadline at 14:00.",
    refs: [51],
  },
  39: {
    title: "How ready is the recovery site?",
    info: "Recovery sites trade operating cost for startup time. A cold site needs equipment and setup, a warm site has some resources ready, and a hot site keeps systems running with current data.",
    example:
      "Even a hot site needs periodic failover tests. A working server is little help if clients can’t reach it after the switch.",
    refs: [51],
  },
  40: {
    title: "Measuring repair time",
    info: "Mean time to repair divides total repair time by the number of repairs. Mean time between failures measures operating time between incidents. One describes recovery speed and the other describes reliability.",
    example:
      "Repairs taking 15, 30 and 45 minutes average 30 minutes. If the target is 20 minutes, review where the extra time went.",
    refs: [51],
  },
  41: {
    title: "Reading the DHCP exchange",
    info: "During initial address selection, a client can receive multiple offers. Its request identifies the chosen server so the other servers can release their tentative offers.",
    example:
      "A capture with DISCOVER and OFFER but no REQUEST points you toward the client or the path back to it. Check whether the offer reached the client.",
    refs: [53],
  },
  42: {
    title: "Finding an IPv6 destination",
    info: "A DNS name can have an A record for IPv4 and an AAAA record for a 128-bit IPv6 address. The protocol used to reach the DNS server can differ from the address family requested.",
    example:
      "A client can ask an IPv4 DNS server for an AAAA record. Receiving an answer still leaves IPv6 routing to be checked.",
    refs: [57, 3596],
  },
  43: {
    title: "Following the mail route",
    info: "A mail exchanger record points to a server name. The sender resolves that name to an address and prefers the available exchanger with the lowest numeric preference.",
    example:
      "With MX values 10 and 30, try 10 first. The 30 entry gives the sender another destination if the preferred exchanger is unavailable.",
    refs: [57],
  },
  44: {
    title: "Why clock agreement matters",
    info: "NTP exchanges timestamps to estimate clock offset and network delay. A server’s stratum describes its position relative to a reference clock. It doesn’t guarantee accuracy by itself.",
    example:
      "If a switch logs a disconnect a minute before the client logs a successful login, check both clocks before reconstructing the event order.",
    refs: [58, 5905],
  },
  45: {
    title: "What SSH verifies",
    info: "SSH uses the server’s host key to establish its identity and encrypts the session. User authentication is a separate step. Connecting to the expected port alone cannot prove who answered.",
    example:
      "After a router replacement, a host key warning may be legitimate. Verify the new fingerprint through a trusted channel before accepting it.",
    refs: [60, 4251],
  },
  46: {
    title: "Separating management traffic",
    info: "An out-of-band path gives administrators a way to reach equipment even when ordinary forwarding fails. A console server can provide that path through a separate management connection.",
    example:
      "Trace the route to the console server. If it depends on the same failed uplink, the recovery plan still has a shared point of failure.",
    refs: [60],
  },
  47: {
    title: "Where VPN traffic goes",
    info: "A VPN client uses routing policy to decide which destinations enter the tunnel. Split tunneling sends selected networks through the VPN while other destinations use a local route.",
    example:
      "If 10.20.0.0/16 goes through the VPN, a company file share at 10.20.1.8 can take a different path from a public video stream.",
    refs: [59],
  },
  48: {
    title: "Counting authentication factors",
    info: "Group the evidence into something you know, have or are. Two prompts can still test just one category. A separate device or biometric can supply a different factor.",
    example:
      "A PIN and a password both depend on memory. Pairing the PIN with a physical security key adds proof of possession.",
    refs: [62, 127],
  },
  49: {
    title: "Following an AAA session",
    info: "Authentication establishes identity. Authorization sets the permitted actions. Accounting records usage such as session start, stop and duration so administrators can reconstruct activity.",
    example:
      "To find who stayed connected for two hours, look for accounting records. To change who may connect, review the access policy.",
    refs: [62, 2866],
  },
  50: {
    title: "Sizing access to the task",
    info: "Start with the actions required for a job, then grant the narrowest role that supports them. Review the role again when responsibilities change.",
    example:
      "A monitoring service may need to read interface counters. Giving it permission to rewrite switch settings adds risk without helping that task.",
    refs: [61],
  },
  51: {
    title: "Who talks to the RADIUS server?",
    info: "In enterprise Wi-Fi, the station requests access through an AP or controller. That network device acts as a RADIUS client and forwards authentication information to the server.",
    example:
      "If every device on one AP fails authentication, check whether that AP or controller reaches the RADIUS server before resetting individual accounts.",
    refs: [62],
  },
  52: {
    title: "What a DNS signature proves",
    info: "A validating resolver checks signatures on DNS data through a chain of trust. This lets it detect altered signed records. Protecting the query from observers requires a separate encrypted transport.",
    example:
      "A signed answer can travel over ordinary DNS. If the requirement is confidentiality between client and resolver, consider DNS over TLS or HTTPS.",
    refs: [56],
  },
  53: {
    title: "Comparing DHCP offers",
    info: "A client may hear from several servers. Each offer can include a server identifier, address, gateway and DNS settings. Compare these fields against the approved scope before deciding what’s wrong.",
    example:
      "Two approved servers can be normal. An unfamiliar gateway in just one offer gives you a reason to trace that offer to its source.",
    refs: [70],
  },
  54: {
    title: "Who owns the access point?",
    info: "An unauthorized AP can create an unmanaged path into a wired network. A device can be rogue even when its owner meant to improve coverage and chose a completely different name.",
    example:
      "Compare the observed radio and switch-port records with the approved AP inventory. A copied trusted name adds a separate impersonation concern.",
    refs: [70],
  },
  55: {
    title: "Recognizing a deceptive request",
    info: "Phishing relies on a message that borrows a trusted identity to persuade the recipient to disclose information or take an action. Familiar branding alone offers little evidence of origin.",
    example:
      "If payroll asks for a password by email, use a known internal directory or bookmarked portal to verify the request independently.",
    refs: [71],
  },
  56: {
    title: "Checking individual access",
    info: "Physical access controls work best when each person presents their own credential. A single valid badge event may correspond to several people entering together.",
    example:
      "If a visitor lacks a badge, follow the site’s visitor check-in process so staff can verify authorization and record the visit.",
    refs: [71],
  },
  57: {
    title: "What crosses a VLAN boundary?",
    info: "VLANs contain Layer 2 broadcasts. Once a router connects the networks, its forwarding and access policies determine which IP traffic can cross between them.",
    example:
      "Test a permitted public site and a restricted staff address from a guest client. A successful public connection alone says nothing about isolation.",
    refs: [74, 115],
  },
  58: {
    title: "The three roles in 802.1X",
    info: "The supplicant requests access. The switch or AP acts as authenticator and exchanges authentication information with a server, commonly through RADIUS. Policy controls the access granted afterward.",
    example:
      "A connected cable can show a physical link while normal traffic remains restricted. Check the authentication result before replacing the cable.",
    refs: [73],
  },
  59: {
    title: "Hardening a new device",
    info: "Factory credentials are often shared across a product line. A provisioning checklist should replace them, limit administrative access and record who manages the device before deployment.",
    example:
      "After onboarding a switch, verify that the approved administrator can still sign in and the original factory credential no longer works.",
    refs: [73],
  },
  60: {
    title: "Why public services get a separate subnet",
    info: "A screened subnet places a policy boundary on each side of a public service. Rules can allow specific inbound requests while restricting what the service can reach internally.",
    example:
      "A public web server might accept HTTPS and reach one database port. Office workstations should remain outside that permitted path.",
    refs: [74],
  },
  61: {
    title: "What a MAC limit counts",
    info: "Switch port security can limit how many source MAC addresses a port learns. A phone and a computer connected through that phone may appear as two sources on one physical port.",
    example:
      "If a legitimate PC loses access after a phone is installed, compare the learned MAC count with the configured limit.",
    refs: [73],
  },
  62: {
    title: "Narrowing the scope first",
    info: "Ask who is affected, when the fault started, what changed and whether it repeats. A shared symptom can reveal a common dependency before you change any equipment.",
    example:
      "If everyone on one floor loses Wi-Fi while wired clients work, start with the wireless infrastructure serving that floor.",
    refs: [75],
  },
  63: {
    title: "Testing one variable",
    info: "A useful test makes a prediction and changes one suspected cause. Keep the rest of the path stable so you can tell whether the result supports the theory.",
    example:
      "Move a known-good lead to the same ports and repeat the same test. If the fault remains, keep that result and investigate the next component.",
    refs: [75],
  },
  64: {
    title: "What belongs in an incident record?",
    info: "A useful record connects the symptom to the evidence, the change and the verification. Document failed tests too so the next technician knows what has already been ruled out.",
    example:
      "“Changed cable” leaves questions. Include the affected port, original error count, test result and whether errors continued afterward.",
    refs: [75],
  },
  65: {
    title: "Reading a wire map",
    info: "A basic tester checks which pin at one end connects to each pin at the other. A missing connection suggests an open. An unexpected pin pairing suggests a termination error.",
    example:
      "A wire map can pass even when a cable performs poorly at speed. Use a suitable qualification or certification test for performance questions.",
    refs: [85],
  },
  66: {
    title: "Finding a fault along a fiber",
    info: "An OTDR sends light pulses into fiber and measures returning light over time. It estimates distance to events such as connectors, splices and breaks from the round-trip delay.",
    example:
      "An optical power meter can show that too little light arrives. An OTDR trace can help locate where along the run the loss occurs.",
    refs: [85, 121],
  },
  67: {
    title: "Reading frame errors",
    info: "The receiving interface calculates a check value for each Ethernet frame. If that value differs from the transmitted frame check sequence, the frame is corrupt. Rising counts matter more than old totals.",
    example:
      "Record the counter, exchange a suspect patch lead, then watch for new errors under similar traffic. Old errors may remain displayed.",
    refs: [77],
  },
  68: {
    title: "What a link-local address tells you",
    info: "When normal configuration is unavailable, a host may select a 169.254/16 address and check for conflicts. That address can support communication with peers on the same link.",
    example:
      "If only one laptop is affected, compare its VLAN and DHCP exchange with a working neighbor. A whole subnet failing would point toward a shared dependency.",
    refs: [80],
  },
  69: {
    title: "How a host reaches another subnet",
    info: "A host compares the destination with its connected networks and routing table. On-link traffic can go directly to a neighbor. Off-link traffic usually needs an accessible next hop.",
    example:
      "A PC at 192.0.2.10/24 can reach .20 locally without a gateway. Reaching 198.51.100.20 requires a matching route.",
    refs: [80],
  },
  70: {
    title: "Separating name lookup from connectivity",
    info: "An application usually resolves a name before opening a connection. Testing the destination by IP skips that lookup, while querying a specific resolver isolates the name service.",
    example:
      "A timeout suggests the resolver or path needs attention. An NXDOMAIN reply means a resolver answered and reported that the queried name doesn’t exist.",
    refs: [56],
  },
  71: {
    title: "Why voice breaks up",
    info: "A playback buffer holds packets briefly so they can play at a steady pace. When delay varies too much, a late packet may miss its playback window even though it eventually arrives.",
    example:
      "Two calls can average 50 ms. Delays of 49 and 51 ms are easier to absorb than delays of 5 and 95 ms.",
    refs: [81, 3393],
  },
  72: {
    title: "What happens when a queue fills",
    info: "A switch can buffer a brief burst when packets arrive faster than an output link can send them. Sustained demand fills the queue, adds delay and eventually causes drops.",
    example:
      "Compare output drops with utilization at the same time. A quiet daily average can hide a ten-minute lunchtime spike.",
    refs: [81],
  },
  73: {
    title: "Capacity, throughput and useful data",
    info: "Link speed gives an upper bound. Measured traffic can include headers and retransmissions. Goodput counts the useful application data delivered over the measurement interval.",
    example:
      "A 100 MB file delivered in 10 seconds gives 10 MB/s, or 80 Mbps of useful data. Extra transmitted bytes don’t make the file larger.",
    refs: [81],
  },
  74: {
    title: "Reading Windows adapter details",
    info: "ipconfig /all lists settings per adapter. Look for the active interface first, then check its address, mask, gateway, DNS servers, DHCP status and lease times together.",
    example:
      "A laptop may show wired, wireless and VPN adapters. An expired lease on a disconnected interface may be unrelated to the active connection.",
    refs: [84, 100],
  },
  75: {
    title: "Asking a specific resolver",
    info: "A DNS query can specify the server, name and record type. Keeping the name and type fixed while changing the resolver helps isolate a stale cache or server-specific issue.",
    example:
      "Use dig @192.0.2.53 app.example A as a lab example. Compare the status, answer and remaining TTL against a second resolver.",
    refs: [84],
  },
  76: {
    title: "Filtering a conversation",
    info: "A Wireshark display filter selects packets already in the capture. The ip.addr field can match either endpoint. A direction-specific filter narrows the view to traffic going one way.",
    example:
      "Start with ip.addr == 192.0.2.8 to see both directions. Change it to ip.src == 192.0.2.8 to see only packets sent by that host.",
    refs: [83],
  },
  77: {
    title: "Where bits become signals",
    info: "The physical layer represents bits using electrical, optical or radio signals. The data link layer groups those bits into frames and checks them for corruption.",
    example:
      "No optical signal calls for a physical check. A working link that carries the wrong VLAN shifts attention toward Layer 2.",
    refs: [1],
  },
  78: {
    title: "How an edge cache helps",
    info: "A content delivery network directs requests toward nearby edge locations. If the requested object is cached and fresh, the edge can answer without another trip to the origin.",
    example:
      "The first request for an image may fetch it from the origin. Later visitors using that edge can receive the cached copy faster.",
    refs: [3, 106],
  },
  79: {
    title: "What a cloud network contains",
    info: "A virtual private cloud defines an isolated address space. Subnets divide that space, route tables select paths, and security rules control which connections are permitted.",
    example:
      "A public-facing service and an internal database can share a VPC while using different subnets, routes and access policies.",
    refs: [4],
  },
  80: {
    title: "Who receives a multicast stream?",
    info: "A sender targets a multicast group address. Interested receivers join the group, and multicast-capable network devices can replicate traffic where paths to receivers diverge.",
    example:
      "A live class with many viewers can use a group stream on a supporting network. Unicast would require a separate stream to each viewer.",
    refs: [9],
  },
  81: {
    title: "What a missing log means",
    info: "Traditional syslog over UDP sends messages without a delivery acknowledgment. Busy links or an overloaded receiver can leave gaps in the collector even when the device generated an event.",
    example:
      "Compare local logs with collector timestamps before concluding that the event never occurred. Confirm the configured transport and destination port.",
    refs: [7, 5426],
  },
  82: {
    title: "Matching a fiber connector",
    info: "Connector shape, fiber type and optical standard are separate decisions. LC is smaller than SC and is common on dense equipment. Matching connectors alone cannot establish optical compatibility.",
    example:
      "An LC-to-SC patch lead can join different connector shapes if the fiber type and optical interfaces also match.",
    refs: [15],
  },
  83: {
    title: "Counting campus tiers",
    info: "Access switches connect endpoints. Distribution aggregates access links and can apply policy. The core carries traffic between distribution blocks. Smaller networks may combine the last two roles.",
    example:
      "A switch pair that aggregates floor switches and routes between buildings can serve as a collapsed core even though two physical switches are present.",
    refs: [18],
  },
  84: {
    title: "Tracking intended configuration",
    info: "Infrastructure as code stores desired settings in reusable templates. Version history shows what changed, while a comparison against running configurations can reveal manual edits.",
    example:
      "If ten branches should have identical DNS settings, compare each live value with the approved template rather than relying on the last deployment report.",
    refs: [29],
  },
  85: {
    title: "Routing by application needs",
    info: "SD-WAN applies centralized policy across multiple underlying transports. An edge can choose a path for an application using measurements such as latency, loss and delay variation.",
    example:
      "A branch might prefer a low-jitter circuit for voice while bulk backups use a higher-capacity broadband connection.",
    refs: [26],
  },
  86: {
    title: "Where SASE applies policy",
    info: "Secure Access Service Edge combines WAN connectivity with security services delivered through distributed cloud locations. Policies can follow user identity and device context across locations.",
    example:
      "A remote worker and a branch employee can reach the same cloud app through nearby service points that enforce a common access policy.",
    refs: [28],
  },
  87: {
    title: "What BGP advertises",
    info: "An autonomous system groups networks under a common routing policy. BGP exchanges reachable prefixes and path attributes, including which autonomous systems a route traverses.",
    example:
      "An organization connected to two providers can prefer one provider by policy. The chosen path need not have the lowest measured latency.",
    refs: [32],
  },
  88: {
    title: "One jack, two traffic types",
    info: "A phone with a downstream PC port can carry the computer’s untagged traffic alongside tagged voice traffic. The access switch associates each stream with its own VLAN.",
    example:
      "If the phone registers but the PC cannot get a lease, check the access data VLAN separately from the phone’s voice VLAN.",
    refs: [35],
  },
  89: {
    title: "Why one Wi-Fi name can cover a building",
    info: "Several access points can advertise the same SSID so clients see one familiar network name. Individual basic service sets still have distinct identifiers.",
    example:
      "When troubleshooting one room, record the BSSID and channel too. The SSID alone may identify dozens of possible radios.",
    refs: [39],
  },
  90: {
    title: "What a controller centralizes",
    info: "A wireless LAN controller can distribute network names, security policies and radio settings to managed access points. The APs still provide the radio links used by clients.",
    example:
      "If a new SSID appears everywhere except one floor, check which controller group or policy profile those APs received.",
    refs: [2],
  },
  91: {
    title: "Distributing rack power",
    info: "A rack PDU takes power from an upstream supply and presents multiple outlets. Some models meter usage or switch outlets remotely. The circuit and PDU ratings still limit total load.",
    example:
      "Four free outlets do not guarantee capacity for four servers. Compare existing demand with the available circuit and PDU ratings.",
    refs: [43],
  },
  92: {
    title: "Finding the building uplink",
    info: "A main distribution frame is a central connection point. An intermediate distribution frame aggregates local runs closer to endpoints, often on a separate floor, with a backbone link toward the main frame.",
    example:
      "If one floor loses upstream access while local devices still communicate, inspect the path from that floor’s IDF toward the MDF.",
    refs: [42],
  },
  93: {
    title: "Reading an uptime commitment",
    info: "An SLA should define the measurement period, service boundary and excluded events. Convert the permitted downtime percentage into time before comparing it with incident records.",
    example:
      "In a 30-day month, 0.1% of 43,200 minutes is 43.2 minutes. That is the downtime allowance at 99.9% availability before exclusions.",
    refs: [45],
  },
  94: {
    title: "When support runs out",
    info: "A vendor may stop selling a model before it stops issuing fixes. Track both dates in the inventory so replacement planning can begin while security support is still available.",
    example:
      "If sales ended in March but patches continue until December, December is the critical deadline for a plan that depends on vendor fixes.",
    refs: [46],
  },
  95: {
    title: "How a mirror port sees other traffic",
    info: "A switch normally sends a known unicast frame only toward its destination. Port mirroring copies selected incoming or outgoing traffic to a monitoring port for analysis.",
    example:
      "If the analyzer sees requests but no replies, check whether the mirror session copies both directions before blaming the application.",
    refs: [49],
  },
  96: {
    title: "Putting events in order",
    info: "A central collector receives event messages from many systems. Source identifiers, timestamps and severity help connect events that look unrelated in separate local logs.",
    example:
      "A link-down event followed by routing changes on several devices may have one cause. Confirm clock synchronization before deciding which happened first.",
    refs: [49],
  },
  97: {
    title: "How an IPv6 host builds an address",
    info: "A router advertisement can announce a prefix suitable for autonomous configuration. The host combines it with an interface identifier and checks that the resulting address is unique.",
    example:
      "A host can have a link-local IPv6 address before it learns a global prefix. If global addresses are missing, inspect router advertisements on that link.",
    refs: [55, 4861],
  },
  98: {
    title: "Looking up an address in reverse",
    info: "Forward DNS starts with a name. For an IPv4 reverse query, reverse the octets and append in-addr.arpa. The resolver looks for a PTR record at that name.",
    example:
      "The reverse lookup for 192.0.2.8 asks for 8.2.0.192.in-addr.arpa. A working A record does not guarantee a matching PTR.",
    refs: [57],
  },
  99: {
    title: "How NTS protects time",
    info: "Network Time Security first establishes keys using TLS. The client and server can then authenticate NTP exchanges so the client can detect altered or forged replies.",
    example:
      "A device may reach UDP 123 yet fail secure time synchronization if its NTS key exchange cannot complete.",
    refs: [58, 8915],
  },
  100: {
    title: "Keeping a DHCP address predictable",
    info: "A reservation associates an address with a client identifier, often based on a MAC address. An exclusion removes an address from ordinary allocation without telling a client to use it.",
    example:
      "A printer with a replacement network card may present a new identifier. Compare it with the reservation if the printer suddenly receives another address.",
    refs: [54, 144],
  },
  101: {
    title: "Recognizing payment card scope",
    info: "PCI DSS concerns environments that store, process or transmit payment card data. To identify affected systems, trace where card data travels and which systems can affect its security.",
    example:
      "A store’s checkout terminal and a guest tablet may share a building. Follow their data paths and verified isolation before assuming they share the same compliance scope.",
    refs: [64],
  },
  102: {
    title: "Where copies of data live",
    info: "Data residency concerns where information is stored. A localization requirement can mandate that certain data remain in a jurisdiction. Backups, replicas and exports may create additional copies.",
    example:
      "A primary database in an approved region can still create a compliance issue if its nightly backups go to an unapproved region.",
    refs: [64],
  },
  103: {
    title: "Why one login can cover several apps",
    info: "A trusted identity provider authenticates the user. Participating applications accept evidence of that login, such as a signed assertion, then apply their own permissions.",
    example:
      "A user may open email and payroll without signing in twice but still lack payroll administrator privileges. Authentication and application permissions are separate decisions.",
    refs: [62, 128],
  },
  104: {
    title: "Limiting an IoT device’s reach",
    info: "Devices with limited update support can be placed in their own network segment. Rules at the boundary should allow required destinations and restrict unnecessary paths.",
    example:
      "A camera might need its recorder, a time service and approved updates. Test those connections and check that it cannot initiate traffic to staff laptops.",
    refs: [65],
  },
  105: {
    title: "Separating device administration",
    info: "A management network carries administrative traffic separately from ordinary client traffic. Access rules limit which administrator systems can reach management interfaces.",
    example:
      "Try the management address from an approved admin workstation and from a normal user network. Only the intended source should get a management connection.",
    refs: [73],
  },
  106: {
    title: "Choosing a remote shell",
    info: "A remote shell sends credentials, commands and output over the network. SSH authenticates the server and protects the session with encryption. Traditional Telnet exposes plaintext traffic.",
    example:
      "After enabling SSH, verify trusted host identity and administrative access before retiring the old plaintext service.",
    refs: [73],
  },
  107: {
    title: "Reading administrative and link state",
    info: "Administrative state records whether a port is enabled by configuration. Operational state reflects whether it can actually carry traffic. A configured shutdown can keep a healthy cable offline.",
    example:
      "If the port is intentionally disabled, confirm why before changing it. If it is enabled but still down, investigate cabling, power and the other endpoint.",
    refs: [77],
  },
  108: {
    title: "Recognizing electrical interference",
    info: "Copper carries electrical signals. Nearby equipment can introduce noise that corrupts frames. Twisted pairs help reject interference, and optical fiber avoids electrical coupling along the signal path.",
    example:
      "Compare error counters during motor startup and while the motor is idle. A timing match helps distinguish noise from an addressing problem.",
    refs: [76],
  },
  109: {
    title: "Accounting for optical loss",
    info: "Signal strength falls along the fiber and at connectors and splices. Compare the expected receive power with the optical receiver’s supported range. More negative dBm values mean weaker signals.",
    example:
      "A transmitter at −3 dBm with 8 dB of path loss delivers about −11 dBm. A receiver requiring at least −10 dBm would see too little light.",
    refs: [76, 121],
  },
  110: {
    title: "Why a duplicate IP looks intermittent",
    info: "ARP caches associate a local IPv4 address with a MAC address. If two devices claim the same address, different peers may send frames to different devices as their caches change.",
    example:
      "If the same IP appears with two unexpected MAC addresses over time, compare the devices’ static settings with the DHCP allocations.",
    refs: [80],
  },
  111: {
    title: "Mapping weak wireless coverage",
    info: "A coverage problem follows a location. Building materials, distance and antenna placement affect signal strength. Interference can reduce performance even where the signal appears strong.",
    example:
      "Compare signal strength and noise along the same route on two devices. If both drop sharply at one wall, investigate AP placement and obstructions.",
    refs: [82],
  },
  112: {
    title: "What the ARP cache can show",
    info: "An IPv4 host needs the MAC address of the local next hop to send an Ethernet frame. For an off-subnet destination, that next hop is usually the gateway.",
    example:
      "After contacting a remote website, expect to find the gateway’s MAC in arp -a. The remote web server’s MAC stays on its own local network.",
    refs: [84, 103],
  },
  113: {
    title: "Reading a Wi-Fi survey",
    info: "A Wi-Fi analyzer shows nearby networks, channels and received signal levels. Compare measurements at the problem location with a known-good location. A spectrum analyzer can also reveal non-Wi-Fi energy.",
    example:
      "If signal is strong but several busy cells share the same channel, examine airtime contention before increasing transmit power.",
    refs: [85],
  },
  114: {
    title: "Following the packet through a router",
    info: "A router removes the incoming link-layer frame, looks up the destination IP and creates a new frame for the next link. It also decrements the IPv4 TTL.",
    example:
      "On a remote web request, the first Ethernet destination is the local gateway. The destination IP still identifies the web server unless translation changes it.",
    refs: [1, 1812],
  },
  115: {
    title: "Diagnosing large DNS failures",
    info: "A truncated UDP response tells the resolver it needs another exchange for the complete answer. A TCP retry to the same DNS server can fail independently of the original UDP request.",
    example:
      "If a capture shows a UDP response with TC set followed by unanswered TCP connection attempts, investigate the TCP path and server listener.",
    refs: [7, 7766],
  },
  116: {
    title: "Counting links in a mesh",
    info: "Every pair needs one bidirectional link. Multiplying the number of sites by the number of peers counts each connection twice, so divide by two.",
    example:
      "Four sites need 4 × 3 ÷ 2 = 6 links. Adding a fifth site creates four new connections, bringing the total to ten.",
    refs: [17],
  },
  117: {
    title: "Spotting a broadcast address",
    info: "A conventional subnet reserves its first address for the network and its last for broadcast. Set every host bit to one to find the broadcast, even when the last octet is below 255.",
    example:
      "A /27 advances by 32. The block starting at .96 ends at .127, so .126 is its final usable host.",
    refs: [23],
  },
  118: {
    title: "Allowing room for encapsulation",
    info: "Tunnels add headers around the original data. The smallest MTU along the path limits how much the resulting packet can carry without fragmentation. Small probes may still pass.",
    example:
      "If a path allows 1500 bytes and a tunnel adds 50 bytes at that boundary, the original unit can occupy at most 1450 bytes there.",
    refs: [27, 120],
  },
  119: {
    title: "Separating cloud models",
    info: "Deployment models describe where resources run and how environments connect. Service models describe which parts of the stack a provider manages. A deployment can have both labels.",
    example:
      "A business can combine a private cloud with rented public VMs. Hybrid describes the deployment, while IaaS describes those rented VMs.",
    refs: [5],
  },
  120: {
    title: "Testing the service users need",
    info: "A TCP handshake proves a listener accepted a connection. An HTTP probe goes further by requesting a path and checking the response against a configured success range.",
    example:
      "If a site returns HTTP 500 on every request, a TCP probe can keep reporting success. A health endpoint that checks the failing dependency can expose the fault.",
    refs: [2, 104],
  },
  121: {
    title: "Separating route selection from forwarding",
    info: "Administrative distance can help a router choose which source to trust for the same prefix. Forwarding then compares installed routes against the destination and uses the longest matching prefix.",
    example:
      "A packet for 10.1.2.9 follows an installed 10.1.2.0/24 over 10.1.0.0/16. The /16 still covers addresses outside that /24.",
    refs: [33, 1812],
  },
  122: {
    title: "Where untagged traffic lands",
    info: "On a typical 802.1Q trunk, the receiving switch assigns an untagged frame to its configured native VLAN. Tagged traffic already carries its VLAN identifier.",
    example:
      "With native VLAN 7 on one end and 9 on the other, an untagged frame can leave one VLAN and enter another. Check both ends of the trunk.",
    refs: [35],
  },
  123: {
    title: "Sharing airtime between cells",
    info: "Nearby radios using the same channel can hear each other and take turns transmitting. More devices competing for the same airtime can slow service even with strong signals.",
    example:
      "Use a channel map to find adjacent cells on the same channel. Reuse that channel farther away where the cells overlap less.",
    refs: [38],
  },
  124: {
    title: "Converting stored energy into runtime",
    info: "Watts measure power draw. Watt-hours measure energy. Divide usable watt-hours by the steady load in watts to estimate hours, then multiply by 60 for minutes.",
    example:
      "A usable 300 Wh supply at 200 W gives 1.5 hours. At 400 W the ideal estimate falls to 45 minutes. Actual UPS runtime varies with load and battery condition.",
    refs: [43],
  },
  125: {
    title: "Why one transfer hits a ceiling",
    info: "A switch commonly hashes selected address or port fields to choose a member link. Keeping a flow on the same member helps preserve packet order. Several flows may share a member too.",
    example:
      "A four-link bundle can carry traffic over all four links while one file transfer stays on one link. Check member counters during several independent transfers.",
    refs: [36, 108],
  },
  126: {
    title: "How a default route matches",
    info: "A prefix length of zero fixes no destination bits. Every IPv4 address therefore matches the default, but any other matching route has a longer prefix and wins.",
    example:
      "A branch might keep 10.1.0.0/16 local and send everything else to its provider. The default handles 192.0.2.10 while 10.1.4.9 stays local.",
    refs: [80, 1812],
  },
  127: {
    title: "Measuring an RTO breach",
    info: "Convert the recovery target into a deadline by adding it to the outage start. Compare the time users regained service with that deadline. A server boot alone may fall short of full recovery.",
    example:
      "A 45-minute target starting at 09:20 gives a 10:05 deadline. Restoration at 10:17 misses the target by 12 minutes.",
    refs: [51],
  },
  128: {
    title: "Turning counters into a rate",
    info: "An interface octet counter accumulates bytes. Subtract the earlier reading from the later one, multiply by eight and divide by elapsed seconds. Check for a restart or wrap if a counter decreases.",
    example:
      "A rise of 12 million bytes in 30 seconds gives 96 million bits over 30 seconds, or 3.2 Mbps.",
    refs: [49, 2863],
  },
  129: {
    title: "How DHCP crosses a router",
    info: "A client’s initial broadcast stays on its local subnet. A relay receives it and forwards the request to a configured server. The relay address helps the server choose the proper address pool.",
    example:
      "If leases work on the server’s own VLAN only, check the relay on the remote client VLAN and confirm the server has a matching scope.",
    refs: [53],
  },
  130: {
    title: "Why a DNS change takes time",
    info: "A resolver can cache an answer for its time to live. Updating an authoritative record doesn’t push a replacement into every existing cache. Lowering TTL works best ahead of a planned migration.",
    example:
      "If a resolver cached an address at 10:00 with a 600-second TTL, it may keep using it until 10:10 even after a 10:02 update.",
    refs: [56, 1034],
  },
  131: {
    title: "Planning a safe restoration",
    info: "A configuration backup preserves data. A rollback procedure explains how to use it, which software version it belongs with and how to verify service afterward.",
    example:
      "For a failed firmware upgrade, confirm the prior image and configuration are compatible. Check routing and client connectivity again after restoring them.",
    refs: [47],
  },
  132: {
    title: "Choosing VPN endpoints",
    info: "In a site-to-site VPN, gateways handle tunnel protection on behalf of the networks behind them. Routes and traffic policies determine which subnets can communicate through the tunnel.",
    example:
      "If the tunnel is up but one branch subnet fails, compare the subnet definitions and return routes on both gateways.",
    refs: [59],
  },
  133: {
    title: "Separating login from permissions",
    info: "Authentication answers who signed in. Authorization determines which operations that identity can perform. A valid session can still be limited to read-only commands.",
    example:
      "If a technician can view routes but cannot edit them, check role membership and command permissions before resetting the password.",
    refs: [62],
  },
  134: {
    title: "Reading an ordered access list",
    info: "In a first-match list, processing stops at the first applicable rule. A broad deny above a narrow exception prevents traffic from ever reaching the exception.",
    example:
      "Allow the guest subnet to use the designated resolver over UDP and TCP 53, then deny other internal access. Test both the exception and the restriction.",
    refs: [74, 115],
  },
  135: {
    title: "Recognizing a copied wireless identity",
    info: "A wireless network name is publicly visible and can be duplicated. An unexpected sign-in page or certificate warning deserves investigation. Multiple legitimate APs may also share a name.",
    example:
      "If the normal enterprise login changes unexpectedly, disconnect and verify the network details through a trusted IT contact before entering credentials.",
    refs: [70],
  },
  136: {
    title: "Checking a certificate name",
    info: "A TLS client checks the certificate’s validity period, its chain of trust and the identity of the requested service. DNS names belong in the subject alternative name extension.",
    example:
      "A trusted certificate for files.example.com cannot identify mail.example.com unless the latter is also covered by a valid name entry.",
    refs: [61, 9525],
  },
  137: {
    title: "Closing an unused network path",
    info: "Disabling an unused access port removes that physical attachment point from service. Changing DHCP settings alone leaves the link available to a device using static addressing.",
    example:
      "During decommissioning, match the wall jack to its switch port, confirm no active dependency, disable the port and update the inventory.",
    refs: [73],
  },
  138: {
    title: "Finding a full DHCP scope",
    info: "A server can keep renewing active leases while having no free addresses for new clients. Exclusions, reservations and active leases affect which addresses are available.",
    example:
      "A range of .50 through .99 contains 50 addresses. With five exclusions and 45 distinct active leases from the rest, no ordinary addresses remain.",
    refs: [80, 144],
  },
  139: {
    title: "Following light in a fiber pair",
    info: "A typical duplex fiber pair carries each direction on a separate strand. Each transmitter must reach the remote receiver. Matching speed and cable type cannot compensate for swapped paths.",
    example:
      "A link can have working optics at both ends but no received signal. Verify strand mapping with suitable test equipment and check receive power.",
    refs: [76],
  },
  140: {
    title: "Reading a gap in traceroute",
    info: "Traceroute sends probes with increasing hop limits. A router can forward normal traffic while limiting or omitting the diagnostic reply generated when a probe expires.",
    example:
      "If hop four shows stars and hops five through eight answer, forwarding continued beyond hop four. Check end-to-end loss before blaming that router.",
    refs: [84, 102],
  },
  141: {
    title: "Checking a specific TCP service",
    info: "A name lookup, an ICMP echo and a TCP connection test answer different questions. Specifying a port tests whether a TCP handshake can complete to that destination.",
    example:
      "If TcpTestSucceeded is true for port 443 but a browser reports a certificate error, investigate TLS identity and trust next.",
    refs: [84, 101],
  },
  142: {
    title: "Verifying every affected path",
    info: "A local connection may bypass the VPN, WAN route or access policy used by remote clients. Reproduce the original workflow from each affected location before closing a ticket.",
    example:
      "For a file service, verify that a branch user can open an authorized file as well as confirming that the local server responds.",
    refs: [75],
  },
  143: {
    title: "Checking whether a gateway is nearby",
    info: "A host normally needs to reach its next-hop router directly on the local link. Calculate the host’s network and broadcast addresses first, then look for a router address strictly between them.",
    example:
      "For 192.0.2.140/26, the block spans .128 through .191. A router at .129 is on-link. One at .65 belongs to the previous block.",
    refs: [80],
  },
  144: {
    title: "Locating a missing DHCP message",
    info: "Capture the same transaction at two points. Compare its transaction ID and message type. When a relay is involved, expect the outer addresses to change between the client and server sides.",
    example:
      "If the server receives DISCOVER and sends OFFER but the client sees no reply, work back along the return path rather than replacing the client immediately.",
    refs: [83],
  },
  145: {
    title: "Sizing a conventional IPv4 subnet",
    info: "Choose the smallest power of two that accommodates the hosts plus network and broadcast addresses. The exponent gives the host bits. Subtract it from 32 to find the prefix.",
    example:
      "For 28 hosts, 32 total addresses leave 30 usable. Five host bits give /27. A requirement of 31 hosts forces the next size up.",
    refs: [23],
  },
  146: {
    title: "Routing to a shared service address",
    info: "With anycast, multiple sites advertise reachability to the same address. Routing policy selects a path toward one instance. Geographic distance alone does not decide the winner.",
    example:
      "Two users can query one DNS service IP and reach different sites. If a site withdraws its route, a later request may reach another instance.",
    refs: [9],
  },
  147: {
    title: "Checking both ends of an optical link",
    info: "A transceiver converts between electrical data and optical signals at a particular rate and wavelength. Both ports need compatible signaling, optics and fiber specifications.",
    example:
      "An LX module and an LR module can both use single-mode cable while operating at different speeds. Compare rate and standard before investigating IP settings.",
    refs: [14, 110],
  },
  148: {
    title: "Spotting configuration drift",
    info: "An approved template describes intended settings. Drift appears when live state diverges from that baseline. Compare the difference with change records before deciding which version to keep.",
    example:
      "If a branch has an extra route, determine whether it was an emergency fix. Either document and approve it in the template or restore the intended state.",
    refs: [29],
  },
  149: {
    title: "How a private subnet reaches the internet",
    info: "A public NAT gateway can translate outbound traffic so private instances can reach external services without individual public IPv4 addresses. Return traffic follows the translation state.",
    example:
      "In an AWS VPC, check the private subnet’s route to the NAT gateway and the public subnet’s route to the internet gateway.",
    refs: [34, 105],
  },
  150: {
    title: "Borrowing bits for equal subnets",
    info: "Each bit added to a prefix doubles the number of equal subnets and halves the address count per subnet. The total address space stays the same.",
    example:
      "Splitting a /24 into eight equal parts takes three extra bits. A /27 contains 32 addresses, so the blocks begin at .0, .32, .64 and so on.",
    refs: [23],
  },
  151: {
    title: "Trading channel count for width",
    info: "Channel bonding combines adjacent spectrum into a wider channel. A wider channel can improve peak rates for a client while leaving fewer independent channels for surrounding APs.",
    example:
      "Within a simplified 160 MHz allocation, four 40 MHz channels fit where only two 80 MHz channels fit. Check local regulations and interference before choosing.",
    refs: [38],
  },
  152: {
    title: "Calculating power headroom",
    info: "Apply the site’s permitted utilization percentage to the rated current first. Subtract the existing draw from that permitted amount. The remaining budget is smaller than the gap to the nameplate rating.",
    example:
      "If site policy allows 75% of 16 A, the working limit is 12 A. A current load of 9 A leaves 3 A within policy.",
    refs: [43],
  },
  153: {
    title: "How spanning tree elects a root",
    info: "The switch with the lowest bridge identifier wins the root election. Within one VLAN, compare effective priority first. If those values tie, compare the bridge MAC addresses numerically.",
    example:
      "A priority of 4096 beats 8192 regardless of MAC. Link speed affects path cost once switches choose a path toward the root.",
    refs: [79],
  },
  154: {
    title: "Sharing a limited public address pool",
    info: "A fixed one-to-one translation consumes a public mapping per private address. Port translation also tracks transport endpoints, letting several private clients use the same public address at once.",
    example:
      "A gateway can map one client to public port 41000 and another to 41001. The destination port on each reply tells the gateway which mapping to consult.",
    refs: [34],
  },
  155: {
    title: "Why one client sees an old address",
    info: "A local hosts file can provide a name-to-address mapping before an application consults DNS. A tool that queries a DNS server directly can therefore disagree with normal application resolution.",
    example:
      "If a direct query returns the new IP while only one workstation connects to the old one, check local overrides and cached answers before editing the zone.",
    refs: [56],
  },
  156: {
    title: "How a DNS alias follows a move",
    info: "A CNAME gives an alias a canonical target name. The resolver follows that name to obtain address records. Updating the target can move several aliases together as cached records expire.",
    example:
      "If shop.example points to web.example, change the address on web.example when the server moves. The alias can keep pointing at the same name.",
    refs: [57, 109],
  },
  157: {
    title: "Measuring actual data loss",
    info: "Find the timestamp of the newest recoverable data before the incident. Subtract it from the failure time. A planned backup interval alone cannot prove that a usable backup exists.",
    example:
      "A failure at 16:10 with a last usable copy at 14:40 leaves a 90-minute gap. Compare that gap with the stated RPO.",
    refs: [51],
  },
  158: {
    title: "Polling versus event notification",
    info: "Polling asks an agent for current values on a schedule. A trap lets the agent report an event between polls. A standard SNMP trap does not require a delivery acknowledgment.",
    example:
      "A link can drop and recover between hourly polls. A delivered trap or a timestamped event log may capture what the next status poll misses.",
    refs: [48, 3416],
  },
  159: {
    title: "Managing permissions by role",
    info: "Role-based access control groups permissions around job functions. Administrators assign users to roles and review memberships as responsibilities change.",
    example:
      "When a finance analyst transfers to support, remove the old finance role as well as adding the new support role. Otherwise old access can accumulate.",
    refs: [62, 112],
  },
  160: {
    title: "Giving a device a way to recover",
    info: "Network access control can place a device with missing updates into a restricted segment. A limited policy can allow the services needed to restore compliance while keeping production systems isolated.",
    example:
      "A remediation VLAN might allow DNS and an update server. After the device passes its checks, reassess access before moving it to production.",
    refs: [74],
  },
  161: {
    title: "Choosing protection for stored data",
    info: "Disk encryption protects stored data when a device is powered off and a usable decryption key is unavailable. TLS and VPNs protect data while it travels between endpoints.",
    example:
      "A lost laptop can contain files that arrived over an encrypted VPN. Once saved locally, those files still need protection on disk.",
    refs: [61],
  },
  162: {
    title: "Reducing unnecessary services",
    info: "Each enabled management service exposes a listener that must be protected, updated and monitored. Removing unused services reduces the set of paths into the device.",
    example:
      "After confirming SSH administration works, retire unused Telnet access and verify that the approved management path still functions.",
    refs: [73],
  },
  163: {
    title: "Why a desk move changes the subnet",
    info: "An ordinary access port assigns incoming untagged frames to its configured VLAN. Moving a client to another jack can change which DHCP scope receives its request even if the client settings stay identical.",
    example:
      "If the same laptop gets a staff address at one desk and a guest address at another, compare both switch ports and the intended access policy.",
    refs: [79],
  },
  164: {
    title: "Separating port limits from switch limits",
    info: "A switch has a total power budget and a limit for each port. Original 802.3af PoE supplies up to 15.4 W at the source. PoE+ can supply 30 W at the source with less available after cable loss.",
    example:
      "A device needing 22 W at its input can fit within the usual 25.5 W PoE+ device allowance. Verify support at both ends.",
    refs: [78, 130],
  },
  165: {
    title: "Finding the slowest part of a path",
    info: "Each link has a rate limit. A sustained transfer cannot exceed the slowest link on its path, and protocol overhead or competing traffic can reduce the usable rate further.",
    example:
      "A 200 Mbps bottleneck caps a transfer at 25 MB/s before overhead. Divide bits per second by eight when comparing with a file copy display.",
    refs: [81],
  },
  166: {
    title: "Tracing a mystery cable",
    info: "A tone generator places a recognizable signal on a suitable cable. A probe helps identify the matching end in a bundle. A separate continuity test checks whether the conductors are correctly terminated.",
    example:
      "After tracing an unlabeled wall jack to a patch panel, verify the match and label both ends. Use a wire map if the link still fails.",
    refs: [85],
  },
  167: {
    title: "Using a failed test",
    info: "A failed prediction narrows the possibilities when the test was valid and controlled. Record what changed and what stayed the same, then choose a different cause that fits the evidence.",
    example:
      "If a known-good patch lead produces the same fault, investigate the port or permanent run. Escalate with the test results if further checks require different access.",
    refs: [75],
  },
  168: {
    title: "Finding an IPv4 block",
    info: "Count the host bits by subtracting the prefix length from 32. Two raised to that power gives the block size. For these masks, round the last octet down to a multiple of that size to find the network.",
    example:
      "For 192.0.2.78/28, four host bits give blocks of 16. The highest multiple of 16 that fits into 78 is 64. This block runs from .64 to .79.",
    refs: [24, 4632],
  },
  169: {
    title: "Working back from the next network",
    info: "The next block starts one full block size after the network address. Subtract one for the broadcast and another one for the final usable host on a conventional subnet.",
    example:
      "For 192.0.2.173/27, the block size is 32. The next network begins at .192, so .191 is the broadcast and .190 is the last usable host.",
    refs: [23, 4632],
  },
  170: {
    title: "Calculating a loss rate",
    info: "Use the number sent as the denominator. If you only know how many arrived, subtract that number from the sent count first. Divide losses by the total sent, then multiply by 100.",
    example:
      "If 485 of 500 packets arrive, 15 are missing. 15 ÷ 500 × 100 gives 3% loss. Repeat the measurement to see whether the problem persists.",
    refs: [81, 2680],
  },
  171: {
    title: "Counting a DHCP range",
    info: "A scope includes both endpoints. Subtract the first address number from the last and add one. Then remove unavailable addresses, taking care to count each occupied or excluded address just once.",
    example:
      "A pool from .40 through .69 contains 30 addresses. If 18 are leased and another two are excluded, 10 remain available.",
    refs: [54, 144],
  },
  172: {
    title: "Choosing media between buildings",
    info: "Plan for the full path length, nearby electrical equipment and the optical modules at both ends. Optical fiber avoids electrical interference along the cable, and single-mode fiber supports long links with compatible optics.",
    example:
      "A 600 m span exceeds the standard 100 m copper Ethernet channel. Look up the single-mode reach of the selected LX optics and check the optical loss budget before installation.",
    refs: [12, 138],
  },
  173: {
    title: "Finding the usable host range",
    info: "Start with the number of host bits. The block size is two raised to that power. On a conventional subnet the first and last addresses identify the network and broadcast, leaving the addresses between them for hosts.",
    example:
      "For 192.0.2.83/27, the block size is 32. The block begins at .64 and ends at .95. Usable hosts run from .65 through .94.",
    refs: [23, 24],
  },
  174: {
    title: "From login to encrypted shell",
    info: "SSH normally listens on TCP 22. The client checks a server host key during connection setup. After the encrypted channel is established, the user can authenticate and run commands privately.",
    example:
      "If a new switch answers on port 22 but presents an unfamiliar key, verify the fingerprint with an administrator before trusting the session.",
    refs: [60, 4251],
  },
};
// Use a second set of numbers so the player can practice the same method.
function studyFor(i, q) {
  if (!q.generated) return studyNotes[i];
  const { variant: j, bits } = q;
  if (q.o === "1.7") {
    const size = 2 ** bits;
    const prefix = 32 - bits;
    const low = ((j + 1) % (256 / size)) * size;
    const high = low + size - 1;
    const address =
      "10.9." + j + "." + (low + 1 + ((j * 3) % (size - 2))) + "/" + prefix;
    const broadcast = q.q.includes("broadcast");
    const example = broadcast
      ? `For ${address}, the block starts at .${low} and holds ${size} addresses. Add ${size - 1} to get the broadcast at .${high}. The last usable host is .${high - 1}.`
      : `For ${address}, 32 − ${prefix} leaves ${bits} host bits. Blocks of ${size} put this host in .${low} through .${high}. The network is 10.9.${j}.${low}.`;
    return { ...studyNotes[broadcast ? 169 : 168], example };
  }
  switch (q.o) {
    case "2.4":
      return {
        ...studyNotes[28],
        example: `If ${j + 3} cameras each reserve 12 W, they need ${(j + 3) * 12} W in total. A switch with 200 W available would have ${200 - (j + 3) * 12} W left. Check each port’s limit before adding another camera.`,
      };
    case "2.1":
      return {
        ...studyNotes[16],
        example: `Suppose 10.9.0.0/16 and 10.9.${j}.0/24 are installed. Traffic for 10.9.${j}.12 uses the /24. Change the destination to 10.9.${j + 1}.12 and only the /16 matches.`,
      };
    case "3.3":
      return {
        ...studyNotes[127],
        example: `An outage starts at 09:00. A 40-minute target sets a 09:40 deadline. Service returns at 09:${40 + j}, so recovery took ${40 + j} minutes and missed the target by ${j} ${j === 1 ? "minute" : "minutes"}.`,
      };
    case "3.2":
      return {
        ...studyNotes[128],
        example: `If a counter rises by ${j * 3} million bytes in 30 seconds, multiply by eight to get ${j * 24} million bits. Divide by 30 to get ${(j * 24) / 30} Mbps. The lowercase b in Mbps means bits.`,
      };
    case "5.4":
      return {
        ...studyNotes[170],
        example: `If ${500 - j * 3} of 500 packets arrive, ${j * 3} are missing. Divide ${j * 3} by 500 and multiply by 100 to get ${(j * 3) / 5}% loss. Compare another interval to see whether the loss persists.`,
      };
    case "5.3":
      return {
        ...studyNotes[171],
        example: `A pool from .40 through .${59 + j} contains ${20 + j} addresses. If 12 are leased and two more are excluded, ${6 + j} remain available. Only count the exclusions if they fall within the scope.`,
      };
  }
}
