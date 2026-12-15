# Jacob Engel

**Systems Administration | Infrastructure Automation | Identity & Access Management**

I'm an IT professional based in Minnesota working in managed IT services, supporting multiple K–12 organizations across hybrid Microsoft and Google environments.

My work spans infrastructure administration, identity management, endpoint deployment, network administration and security. I develop automation and reusable configuration standards to reduce repetitive work, improve consistency and minimize operational risk across client environments.

The projects below are adapted from real-world administrative challenges, with organization-specific information removed to make them reusable.

## Technical Expertise

| Area | Technologies |
|---|---|
| Identity & Access Management | Active Directory, Microsoft Entra ID, Google Workspace, Hybrid Identity |
| Automation | PowerShell, Bash, GAM, Power Automate |
| Infrastructure | Windows Server, VMware ESXi, Group Policy, DNS, DHCP |
| Endpoint Management | Windows, macOS, ChromeOS, iPadOS, Mosyle |
| Networking | UniFi, VLANs, VPNs, Wireless Infrastructure, Firewall Management |
| Security & Compliance | Windows LAPS, BitLocker, Security Baselines, CIS Controls, NIST CSF |
| Monitoring | Zabbix, SNMP, Infrastructure Monitoring |

## Featured Projects

### [Hybrid Identity Provisioning](https://github.com/jacobe-us/hybrid-school-user-provisioning-template)

PowerShell automation for provisioning staff and student identities across Active Directory and Google Workspace.

**Engineering highlights**

- Staged account creation with verification before activation.
- Role-based organizational unit placement and group membership.
- Persistent recovery journals for interrupted provisioning.
- Simulated failure testing and recovery.
- Configuration-driven architecture for multi-organization deployment.
- Independent account verification and structured logging.

**Technologies** · PowerShell, Active Directory, Google Workspace, GAM7

---

### [Active Directory Group Policy Baseline](https://github.com/jacobe-us/k12-gpo-baseline)

A reusable Group Policy framework developed through the review of an existing production environment.

**Engineering highlights**

- 16 documented Group Policy configurations.
- Administrative privilege separation and Windows LAPS.
- Endpoint hardening, encryption and firewall management.
- Standardized organizational unit design.
- Deployment, verification and rollback procedures.
- PowerShell-based policy reporting.

**Technologies** · Active Directory, Group Policy, PowerShell, Windows Server

---

### [Network Infrastructure & GRC Toolkit](https://github.com/jacobe-us/k12-unifi-network-reference)

A network architecture reference and security assessment framework for educational environments.

**Engineering highlights**

- Network segmentation and VLAN documentation.
- Zone-based firewall configuration.
- Wireless infrastructure and VPN documentation.
- Security gap assessments and prioritized remediation.
- Governance and compliance framework mapping.
- Fictional worked example for implementation guidance.

**Technologies** · UniFi, Network Security, NIST CSF, CIS Controls

---

### [Automated Network Printer Deployment](https://github.com/jacobe-us/gpo-printer-deploy-template)

Automated deployment of network printers through Active Directory Group Policy.

**Engineering highlights**

- Automated driver installation and TCP/IP port creation.
- Repeatable deployment designed to avoid duplicate configurations.
- Computer-level installation and user-level default printer assignment.
- Hold Print configuration support.
- Deployment logging and troubleshooting documentation.

**Technologies** · PowerShell, Group Policy, Windows Print Management

---

### [Mosyle iPad Security Baseline](https://github.com/jacobe-us/k12-mosyle-ipad-baseline)

A reusable endpoint management and security baseline for institutionally owned iPads.

**Engineering highlights**

- Automated Device Enrollment documentation.
- Student and staff restriction profiles.
- Application management and privacy controls.
- Network filtering requirements.
- Annual compliance and configuration audit checklist.

**Technologies** · Mosyle, Apple School Manager, iPadOS, MDM

## Engineering Principles

I approach infrastructure and automation projects with five priorities.

- **Reliability** — Account for interrupted execution, unexpected system states and recovery.
- **Repeatability** — Build processes that produce consistent results across environments.
- **Security** — Apply least privilege and validate changes before granting access.
- **Observability** — Provide meaningful logs, verification steps and actionable error messages.
- **Maintainability** — Document implementation decisions so another administrator can support the solution.

## Certifications

| Certification | Status |
|---|---|
| CompTIA A+ | Earned |
| CompTIA Network+ | Earned |
| CompTIA Security+ | Earned |
| AWS Certified Cloud Practitioner | Earned |

## Current Development Focus

- Microsoft Azure administration and AZ-104 preparation.
- Hybrid identity and access management.
- Infrastructure automation and automated testing.
- Standardized infrastructure configuration across managed environments.

## About These Repositories

These repositories contain sanitized implementations, reusable templates and reference documentation derived from practical IT administration experience.

All example organizations, identities, network configurations and environment-specific values are intended to be fictional or replaced with placeholders.
