// Menu and search content. To add a case study, see docs/adding-a-case-study.md.
// Labs: file name: [title, description, [sections], [notes]]
const LABS = {
 "networking": [
  "Networking",
  "Order firewall rules, plan Wi-Fi channels and prove what’s wrong with a teacher’s PC.",
  [
   [
    "Put the firewall rules in order",
    "networking.html#put-the-firewall-rules-in-order"
   ],
   [
    "Tune the Wi-Fi",
    "networking.html#tune-the-wi-fi"
   ],
   [
    "Close the ticket",
    "networking.html#close-the-ticket"
   ]
  ],
  [
   [
    "Start with a VLAN plan",
    "networking.html#start-with-a-vlan-plan"
   ],
   [
    "Size the subnets for a full school day",
    "networking.html#size-the-subnets-for-a-full-school-day"
   ],
   [
    "Two Wi-Fi names don’t mean two networks",
    "networking.html#two-wi-fi-names-dont-mean-two-networks"
   ],
   [
    "Access ports and trunks",
    "networking.html#access-ports-and-trunks"
   ],
   [
    "Test from the bottom up",
    "networking.html#test-from-the-bottom-up"
   ],
   [
    "Casting across VLANs",
    "networking.html#casting-across-vlans"
   ]
  ]
 ],
 "active-directory": [
  "Active Directory",
  "Move users, link Group Policy and see which settings win.",
  [
   [
    "Manage users and trace policy",
    "active-directory.html#manage-users-and-trace-policy"
   ]
  ],
  [
   [
    "How Group Policy decides",
    "active-directory.html#how-group-policy-decides"
   ],
   [
    "Find out what really applied",
    "active-directory.html#find-out-what-really-applied"
   ],
   [
    "An OU is for policy, a group is for access",
    "active-directory.html#an-ou-is-for-policy-a-group-is-for-access"
   ],
   [
    "When someone leaves",
    "active-directory.html#when-someone-leaves"
   ],
   [
    "Lockouts",
    "active-directory.html#lockouts"
   ],
   [
    "The real scripts",
    "active-directory.html#the-real-scripts"
   ]
  ]
 ],
 "google-admin": [
  "Google Admin",
  "Move a student to a new grade and watch their Chromebook change.",
  [
   [
    "Manage a school’s Google accounts",
    "google-admin.html#manage-a-schools-google-accounts"
   ]
  ],
  [
   [
    "Settings flow down until something overrides them",
    "google-admin.html#settings-flow-down-until-something-overrides-them"
   ],
   [
    "User settings and device settings are separate",
    "google-admin.html#user-settings-and-device-settings-are-separate"
   ],
   [
    "Units for policy, groups for exceptions",
    "google-admin.html#units-for-policy-groups-for-exceptions"
   ],
   [
    "Extensions: block all, allow a few",
    "google-admin.html#extensions-block-all-allow-a-few"
   ],
   [
    "Rolling students up each summer",
    "google-admin.html#rolling-students-up-each-summer"
   ],
   [
    "When a student leaves",
    "google-admin.html#when-a-student-leaves"
   ]
  ]
 ],
 "incident-response": [
  "Incident response",
  "Find the attacker’s sign-ins, then contain a simulated Microsoft Entra takeover.",
  [
   [
    "Read the sign-ins",
    "incident-response.html#read-the-sign-ins"
   ],
   [
    "Contain the account",
    "incident-response.html#contain-the-account"
   ]
  ],
  [
   [
    "Why the password reset isn’t enough",
    "incident-response.html#why-the-password-reset-isnt-enough"
   ],
   [
    "Block, revoke, then clean up",
    "incident-response.html#block-revoke-then-clean-up"
   ],
   [
    "What a stolen session looks like",
    "incident-response.html#what-a-stolen-session-looks-like"
   ],
   [
    "Save the evidence before you clean",
    "incident-response.html#save-the-evidence-before-you-clean"
   ],
   [
    "Find out what was exposed",
    "incident-response.html#find-out-what-was-exposed"
   ],
   [
    "Make it harder next time",
    "incident-response.html#make-it-harder-next-time"
   ]
  ]
 ],
 "mdm": [
  "Device management",
  "Push apps and wallpaper to a cart of iPads, and find out why some don’t get them.",
  [
   [
    "Manage the fleet",
    "mdm.html#manage-the-fleet"
   ]
  ],
  [
   [
    "Supervision decides what you can do",
    "mdm.html#supervision-decides-what-you-can-do"
   ],
   [
    "“Sent” doesn’t mean “done”",
    "mdm.html#sent-doesnt-mean-done"
   ],
   [
    "Scope to groups, not devices",
    "mdm.html#scope-to-groups-not-devices"
   ],
   [
    "Two things that expire",
    "mdm.html#two-things-that-expire"
   ],
   [
    "Rolling out a change",
    "mdm.html#rolling-out-a-change"
   ],
   [
    "Mosyle or Intune",
    "mdm.html#mosyle-or-intune"
   ]
  ]
 ],
 "servers": [
  "Servers and cloud",
  "Fail a host, see what doesn’t come back, and lock down a cloud server.",
  [
   [
    "Test capacity after a host failure",
    "servers.html#test-capacity-after-a-host-failure"
   ],
   [
    "Secure a cloud server",
    "servers.html#secure-a-cloud-server"
   ]
  ],
  [
   [
    "Can one host carry the load?",
    "servers.html#can-one-host-carry-the-load"
   ],
   [
    "A checkpoint is not a backup",
    "servers.html#a-checkpoint-is-not-a-backup"
   ],
   [
    "Be careful with domain controllers",
    "servers.html#be-careful-with-domain-controllers"
   ],
   [
    "Stopped isn’t always free",
    "servers.html#stopped-isnt-always-free"
   ],
   [
    "Never leave remote desktop open to the internet",
    "servers.html#never-leave-remote-desktop-open-to-the-internet"
   ],
   [
    "What belongs where",
    "servers.html#what-belongs-where"
   ]
  ]
 ],
 "web-filtering": [
  "Web filtering",
  "Set the rules, open sites as a student and see how each decision was made.",
  [
   [
    "Set the rules, then test them",
    "web-filtering.html#set-the-rules-then-test-them"
   ]
  ],
  [
   [
    "What the law asks for",
    "web-filtering.html#what-the-law-asks-for"
   ],
   [
    "Order matters",
    "web-filtering.html#order-matters"
   ],
   [
    "What each kind of filter can see",
    "web-filtering.html#what-each-kind-of-filter-can-see"
   ],
   [
    "School Chromebooks go home",
    "web-filtering.html#school-chromebooks-go-home"
   ],
   [
    "Handling a request to unblock",
    "web-filtering.html#handling-a-request-to-unblock"
   ],
   [
    "Alerts need a person",
    "web-filtering.html#alerts-need-a-person"
   ]
  ]
 ]
};

// Case studies, in reading order: [file, title, status, areas, extra search words]
// Search and the previous/next links come from this list.
const STUDIES = [
 ["chromebook-cleanup.html", "Reconciling Chromebook inventory across Google Admin and UniFi", "Production work \u00b7 Inventory reconciliation", "endpoints networking", "Chromebook asset cleanup duplicate IDs Google Admin GAM UniFi MAC address Ethernet Wi-Fi adapter CSV organizational units inventory reconciliation"],
 ["student-wifi-migration.html", "Moving student Wi-Fi behind an inline filter", "Wi-Fi migrated \u00b7 Isolation tests pending", "networking", "UniFi wireless segmentation rollback filtering baseline bridge VLAN DHCP DNS winter break"],
 ["provisioning.html", "Hybrid identity provisioning", "Production", "identity automation", "account provisioning Active Directory AD Google Workspace PowerShell GAM GAM7 script 90 seconds accounts groups licenses journal recovery onboarding"],
 ["print-monitoring.html", "Zabbix print monitoring", "Production", "servers automation", "Zabbix SNMP Python Ubuntu Linux VMware ESXi MySQL copier printer toner levels page counts weekday email report PaperCut ICMP ping servers monitoring"],
 ["domain-controller-migration.html", "Windows Server 2022 domain controller migration", "Production", "servers identity", "Active Directory AD DS FSMO roles PowerShell domain controller promotion replication repadmin KCC DNS"],
 ["entra-writeback.html", "Microsoft Entra password writeback", "Pilot", "identity", "Entra Connect Sync Azure AD Active Directory hybrid identity cloud SSPR self-service password reset remote board members Microsoft 365 A3 security group SMS Authenticator"],
 ["phone-inventory.html", "VoIP inventory and targeted PoE recovery", "Production", "networking", "UniFi VoIP desk phones MAC address switch port PoE VLAN power cycle restart outage"],
 ["printer-deployment.html", "Printer deployment with Group Policy", "Pilot", "endpoints automation", "PowerShell GPO startup script logon script driver queue port PrintUI default printer"],
 ["group-policy-review.html", "Reviewing Group Policy for reuse", "Configuration review", "endpoints servers", "Active Directory GPO Backup-GPO gpresult policy baseline"],
 ["shared-ipad-review.html", "Shared iPad configuration review", "Configuration review", "endpoints", "MDM Mosyle Microsoft Intune Apple School Manager enrollment profiles app licenses"],
 ["student-vlan-design.html", "Student network segmentation", "Architecture design", "networking", "UniFi VLANs DHCP DNS SSID web filtering Chromebook iPad proposed pilot"]
];

// Search: [title, text to search, link, kind]
const SEARCH = [
 ["Matching Chromebooks to UniFi clients", "Chromebook reconciliation GAM Google Admin UniFi MAC address inventory duplicate asset ID CSV offline PowerShell", "chromeos-inventory.html", "Project"],
 ["Case studies", "production work projects infrastructure problems outcomes portfolio", "case-studies.html", "Work"],
 ["Hybrid user provisioning template", "PowerShell GAM Active Directory Google Workspace script recovery guide GitHub repository", "index.html#provisioning-template", "Project"],
 ["Group Policy baseline", "GPO examples pilot procedure Windows security baseline GitHub repository", "index.html#windows-security-baseline", "Project"],
 ["Group Policy printer deployment template", "PowerShell startup script logon script Ricoh GitHub repository", "index.html#printer-deployment", "Project"],
 ["UniFi network reference", "network assessment VLAN SSID firewall change worksheet GitHub repository", "index.html#network-assessment", "Project"],
 ["Mosyle iPad baseline", "shared iPad MDM audit checklist GitHub repository", "index.html#shared-ipad-baseline", "Project"],
 ["Résumé", "resume cv download pdf experience", "Jacob-Engel-Resume.pdf", "Work"],
 ["Email Jacob", "contact hire message jacobengel320@gmail.com", "mailto:jacobengel320@gmail.com", "Work"],
 ["Experience", "IT field technician at a managed IT provider, systems and network administration for K-12 charter schools", "index.html#experience", "Work"],
 ["Certifications", "CompTIA A+ Network+ Security+ AWS Certified Cloud Practitioner AZ-104 Azure", "index.html#certifications", "Work"],
 ["Interactive switch", "24 port switch, VLANs, trunks, uplink, shutdown, Cisco IOS", "index.html#switch-lab", "Lab: Networking"],
 ["Networking", "Order firewall rules, plan Wi-Fi channels and prove what’s wrong with a teacher’s PC.", "networking.html", "Lab"],
 ["Put the firewall rules in order", "This simulated firewall checks its rules from the top, applies the first match and blocks everything else. Right now the cameras can reach the internet, even though there is a rule to stop them. Move one rule to fix it.", "networking.html#put-the-firewall-rules-in-order", "Lab: Networking"],
 ["Tune the Wi-Fi", "A channel-reuse puzzle: six classrooms, six access points, and three 20 MHz channels that don’t overlap on 2.4 GHz in the US. Get to zero clashes without dropping to low power. It uses distance only, so a real design still needs a survey.", "networking.html#tune-the-wi-fi", "Lab: Networking"],
 ["Close the ticket", "A teacher can’t work. Gather enough evidence to prove the fault, then name it. A lucky guess doesn’t count.", "networking.html#close-the-ticket", "Lab: Networking"],
 ["Start with a VLAN plan", "Group devices by who they trust, not by which room they’re in. A small school rarely needs more than this. VLAN Who Subnet Can reach 10 Staff 10.10.0.0/23 Servers, displays, printers, internet 20 Students 10.20.0.0/21 Filtered internet 30 Guest 10.30.0.0/22 Internet only 40 Cameras 10.40.0.0/24 Nothing; the recorder connects to them 50 Servers 10.50.0.0/24 What each service needs 60 Displays 10.60.0.0/24 Internet, plus casting from staff 99 Management 10.99.0.0/24 Switches and access points, reached only by IT", "networking.html#start-with-a-vlan-plan", "Notes: Networking"],
 ["Size the subnets for a full school day", "A /24 gives 254 usable addresses. With one Chromebook per student plus phones, a student network can run out by second period. A /21 gives 2,046. On guest Wi-Fi, a short DHCP lease such as two hours helps free up addresses after an event, once devices leave and stop renewing.", "networking.html#size-the-subnets-for-a-full-school-day", "Notes: Networking"],
 ["Two Wi-Fi names don’t mean two networks", "Staff and student names can both land on the same VLAN. Trace it: Wi-Fi name, then VLAN, then subnet, then firewall zone. If two groups end up on the same subnet, traffic between them may never cross the firewall, so no rule there can separate them.", "networking.html#two-wi-fi-names-dont-mean-two-networks", "Notes: Networking"],
 ["Access ports and trunks", "An access port usually carries one VLAN to one device; a desk phone can add a second for voice. A trunk carries several, tagged, to a switch or access point. It can also carry one untagged, called the native VLAN, which has to match at both ends. Ports for classroom devices should also be edge ports with BPDU guard, so a looped cable shuts one port instead of the building. interface gi1/0/7 description Room 104 teacher PC switchport mode access switchport access vlan 10 spanning-tree portfast spanning-tree bpduguard enable interface gi1/0/24 description Uplink to core switchport mode trunk switchport trunk native vlan 99 switchport trunk allowed vlan 10,20,30,40,50,60,99", "networking.html#access-ports-and-trunks", "Notes: Networking"],
 ["Test from the bottom up", "Link: is the light on, and is the port up? Address: is the IP from the right subnet? 169.254 means it never got a usable DHCP reply. Gateway: does it reply? Outside by number: does 8.8.8.8 reply? Names: does DNS resolve? Application: is it only this one site or server? Each result narrows where the fault can be. It doesn’t clear everything below it: a link can pass a ping and still drop packets. Confirm the cause with one more test before you change anything.", "networking.html#test-from-the-bottom-up", "Notes: Networking"],
 ["Casting across VLANs", "AirPlay and Chromecast find displays with multicast discovery, which doesn’t cross VLANs without help. Moving displays to their own network usually needs an mDNS reflector, plus firewall rules for the ports that product uses. Other casting systems work differently, so check the vendor’s list. Move one spare display first and test it from both staff and student Wi-Fi.", "networking.html#casting-across-vlans", "Notes: Networking"],
 ["Wi-Fi: more access points, less power", "Turning every access point to high makes them talk over each other. Suitable power reduces the overlap, but the device decides when to roam, so measure it with real clients. On 2.4 GHz use only channels 1, 6 and 11, and push capable devices to 5 or 6 GHz.", "networking.html#wi-fi-more-access-points-less-power", "Notes: Networking"],
 ["What to write down before a change", "What works now, and how you tested it The exact change, one at a time What to test afterward, and from which network How to undo it, and who decides See the full network review on GitHub", "networking.html#what-to-write-down-before-a-change", "Notes: Networking"],
 ["Active Directory", "Move users, link Group Policy and see which settings win.", "active-directory.html", "Lab"],
 ["Manage users and trace policy", "Try this: select the Office OU, then choose Block inheritance. The staff drive and printer policies stop applying to the office manager. Now go to Staff and enforce the drive policy, and it comes back.", "active-directory.html#manage-users-and-trace-policy", "Lab: Active Directory"],
 ["How Group Policy decides", "Policies apply in order: local, site, domain, then each OU from the top down. When two set the same thing, the last one applied wins, so the OU closest to the user usually has the final say. Two switches change that. Block inheritance stops ordinary links from above. Enforced links still get through, and win over anything lower down.", "active-directory.html#how-group-policy-decides", "Notes: Active Directory"],
 ["Find out what really applied", "Save what the computer is doing now before you refresh it, because a refresh can change the evidence. gpresult shows what applied, Get-GPInheritance shows what’s linked, and gpupdate applies policy again. gpresult /h before.html Get-GPInheritance -Target \"OU=Office,OU=Staff,DC=school,DC=example\" gpupdate /force gpresult /h after.html", "active-directory.html#find-out-what-really-applied", "Notes: Active Directory"],
 ["An OU is for policy, a group is for access", "A user sits in exactly one OU, and that decides which policies and delegated admins they get. Groups decide what they can open, and a user can be in many. Building OUs around file permissions leads to a mess. Groups can also narrow who a policy applies to, through security filtering.", "active-directory.html#an-ou-is-for-policy-a-group-is-for-access", "Notes: Active Directory"],
 ["When someone leaves", "Disable the account and reset the password End cloud sessions in Microsoft 365 and Google, which outlive the AD account Remove group memberships, after recording them Move it to a Disabled Users OU Transfer files and mail, once the right person approves Remove licenses and any app access that doesn’t follow AD Delete after the agreed wait, not the same day With the AD Recycle Bin on, a deleted user can come back with their groups. Turn it on before you need it.", "active-directory.html#when-someone-leaves", "Notes: Active Directory"],
 ["Lockouts", "A repeat lockout is usually an old password saved somewhere: a phone, a mapped drive or a scheduled task. Event ID 4740 on the domain controller that holds the PDC emulator role is a good place to start, because it often names the computer. If that field is blank or points to a server, follow the failed sign-ins (4625, 4771 and 4776) back to the source. Fix that before you unlock the account again.", "active-directory.html#lockouts", "Notes: Active Directory"],
 ["The real scripts", "The same ideas, applied to creating accounts in Active Directory and Google together, and to a set of 16 documented policies. See the provisioning script See the Group Policy baseline", "active-directory.html#the-real-scripts", "Notes: Active Directory"],
 ["Google Admin", "Move a student to a new grade and watch their Chromebook change.", "google-admin.html", "Lab"],
 ["Manage a school’s Google accounts", "Try this: Mia has moved up to grade 8. Change her organizational unit and see what opens up. Then move the test Chromebook to Unassigned and compare guest access and sign-in.", "google-admin.html#manage-a-schools-google-accounts", "Lab: Google Admin"],
 ["Settings flow down until something overrides them", "A child organizational unit takes its parent’s setting until you override it there. An override then stays put, even when the parent changes later. That’s why a change made at the top can miss one grade: someone set that grade by hand years ago.", "google-admin.html#settings-flow-down-until-something-overrides-them", "Notes: Google Admin"],
 ["User settings and device settings are separate", "User policies apply when the student signs in to a Chromebook or a managed Chrome profile. Signing in to a Google website isn’t enough. Device policies follow the enrolled Chromebook, whoever is using it. A student and their Chromebook can sit in different units, so check both when a setting looks wrong.", "google-admin.html#user-settings-and-device-settings-are-separate", "Notes: Google Admin"],
 ["Units for policy, groups for exceptions", "Put students in units by grade band, because that’s how most policies differ. For one club or class that needs an extra app, turn it on with an access group instead of building a unit for eight students. This works for turning services on. Not every Chrome setting can be set by group, so check first.", "google-admin.html#units-for-policy-groups-for-exceptions", "Notes: Google Admin"],
 ["Extensions: block all, allow a few", "For students, block everything and keep an allowlist. An extension that can read every page can also read grades and messages. Force-install the ones the school depends on, so they can’t be removed.", "google-admin.html#extensions-block-all-allow-a-few", "Notes: Google Admin"],
 ["Rolling students up each summer", "Treat it as one planned change. Check the export for students who are repeating a grade or leaving, and run a few accounts first. Keep the file, because it records where everyone was. gam print users query \"orgUnitPath='/Students/Grade 7'\" primaryemail ou > before.csv # Copy before.csv to approved.csv and take out anyone who isn’t moving gam csv approved.csv gam update user \"~primaryEmail\" ou \"/Students/Grade 8\" # To undo it (check the column names in your file first) gam csv approved.csv gam update user \"~primaryEmail\" ou \"~orgUnitPath\" Move the oldest grade first, or two grades end up mixed together. Then count the accounts in each unit and compare with the export.", "google-admin.html#rolling-students-up-each-summer", "Notes: Google Admin"],
 ["When a student leaves", "Suspend before you delete. Suspending stops sign-in and keeps the mail and Drive files. Transfer anything shared with a class, then delete on the school’s retention schedule. A deleted user can be restored for up to 20 days.", "google-admin.html#when-a-student-leaves", "Notes: Google Admin"],
 ["Incident response", "Find the attacker’s sign-ins, then contain a simulated Microsoft Entra takeover.", "incident-response.html", "Lab"],
 ["Read the sign-ins", "Dana works in the front office. Staff are getting strange emails from her account. Mark every sign-in that looks suspicious, then check your answer.", "incident-response.html#read-the-sign-ins", "Lab: Incident response"],
 ["Contain the account", "Every step takes time, and phishing keeps going out until their session ends. Contain first, then collect evidence, and check that it worked before you return the account. In a real incident, several people would work in parallel.", "incident-response.html#contain-the-account", "Lab: Incident response"],
 ["Why the password reset isn’t enough", "Modern phishing often steals the signed-in session, not only the password. The attacker is already past multifactor authentication. While they’re in, they set up ways to return: their own authenticator app, a consented application or a mail rule. So close the session, the password and everything they added.", "incident-response.html#why-the-password-reset-isnt-enough", "Notes: Incident response"],
 ["Block, revoke, then clean up", "Blocking sign-in stops new sessions. Revoking ends refresh tokens. An access token that’s already issued can keep working until it expires, usually 60 to 90 minutes. Apps that support continuous access evaluation, such as Exchange Online, can cut it off much sooner. Either way, check that the activity really stopped. $u = \"dana@school.example\" Update-MgUser -UserId $u -AccountEnabled:$false Revoke-MgUserSignInSession -UserId $u Get-MgUserAuthenticationMethod -UserId $u Get-InboxRule -Mailbox $u -IncludeHidden If the account syncs from Active Directory, disable it and reset the password there too, or the next sync can undo your work.", "incident-response.html#block-revoke-then-clean-up", "Notes: Incident response"],
 ["What a stolen session looks like", "Each of these is a reason to look closer, not proof: A new country or hosting provider, minutes after a normal sign-in Multifactor shown as satisfied by a claim in the token, with no prompt A security method added right after A rule that moves mail to an unused folder, such as RSS Feeds A new city by itself proves little. Phone traffic often appears to come from wherever the carrier hands it off.", "incident-response.html#what-a-stolen-session-looks-like", "Notes: Incident response"],
 ["Save the evidence before you clean", "Contain first, but copy the mail rules and app consents before you remove them. Then export the logs. Entra keeps sign-in logs for 7 days on the free tier and 30 days with P1 or P2. Purview audit logs have their own, longer limits. Once you delete a mail rule, its settings are gone unless you wrote them down.", "incident-response.html#save-the-evidence-before-you-clean", "Notes: Incident response"],
 ["Find out what was exposed", "Check what the account could open, what was opened, and who received the phishing. If student records were involved, school leadership, the insurer and legal counsel need to know early. Whether to notify families is their decision, not IT’s.", "incident-response.html#find-out-what-was-exposed", "Notes: Incident response"],
 ["Make it harder next time", "Phishing-resistant sign-in, such as passkeys, for staff who handle records Conditional Access that requires a managed device No user consent for unverified apps External auto-forwarding turned off An alert on new inbox rules", "incident-response.html#make-it-harder-next-time", "Notes: Incident response"],
 ["Device management", "Push apps and wallpaper to a cart of iPads, and find out why some don’t get them.", "mdm.html", "Lab"],
 ["Manage the fleet", "Pick a group, then send something to it. Two iPads are off the network and one was never supervised, so watch the results list.", "mdm.html#manage-the-fleet", "Lab: Device management"],
 ["Supervision decides what you can do", "Supervision unlocks controls meant for devices the school owns: setting the wallpaper, installing apps silently, blocking the camera, Lost Mode and locking to one app. Without it those fail, or wait for the person to tap Install. Keeping someone from removing management also depends on how the iPad was enrolled. The clean way is Automated Device Enrollment through Apple School Manager. Supervising an iPad that’s already in use means erasing it.", "mdm.html#supervision-decides-what-you-can-do", "Notes: Device management"],
 ["“Sent” doesn’t mean “done”", "The server doesn’t reach into the iPad. It asks Apple’s push service to wake it, and the iPad checks in and collects its commands. If it’s off, flat or not on Wi-Fi, the command waits. A locked iPad on Wi-Fi can still check in. When half a cart looks wrong, check the last check-in time before you change the profile.", "mdm.html#sent-doesnt-mean-done", "Notes: Device management"],
 ["Scope to groups, not devices", "Assign apps and profiles to a group such as a grade or cart. A replaced iPad then picks up everything when it joins, and nobody has to remember what the old one had.", "mdm.html#scope-to-groups-not-devices", "Notes: Device management"],
 ["Two things that expire", "The Apple push certificate lasts one year. Renew the existing one with the same Apple account. Creating a new one instead can mean enrolling every device again. If nobody can get into that account, contact Apple before you plan any wipes. The Apple School Manager and app license tokens also need a yearly renewal. Put all of them on a shared calendar.", "mdm.html#two-things-that-expire", "Notes: Device management"],
 ["Rolling out a change", "Test on one iPad you can hold Then one cart, for a day Compare installed profiles with what you assigned Then everyone, outside class time See the Mosyle iPad baseline on GitHub", "mdm.html#rolling-out-a-change", "Notes: Device management"],
 ["Mosyle or Intune", "Both use the same Apple management commands, so the ideas carry over. Mosyle handles Apple devices only and has classroom tools. Intune also covers Windows and Android and connects to Conditional Access, which matters when staff devices need to prove they’re compliant.", "mdm.html#mosyle-or-intune", "Notes: Device management"],
 ["Servers and cloud", "Fail a host, see what doesn’t come back, and lock down a cloud server.", "servers.html", "Lab"],
 ["Test capacity after a host failure", "Each host has 64 GB of memory and keeps 4 GB for itself. This is a failover cluster on shared storage, so machines can restart on the other host. Fail host A and see what doesn’t fit, then work out what to change. Required machines restart first, in an agreed order. The model checks memory only.", "servers.html#test-capacity-after-a-host-failure", "Lab: Servers and cloud"],
 ["Secure a cloud server", "This one starts out exposed and running all night. Set up a private way in, prove it works, then schedule the server for school hours.", "servers.html#secure-a-cloud-server", "Lab: Servers and cloud"],
 ["Can one host carry the load?", "Two hosts protect you only if either one can run everything that matters. Add up the memory of the machines you can’t live without, and keep that below what one host can give after its own reserve. Then check processor load, storage, licensing and cluster quorum too. Restarting on another host only works if it can reach the same disks, through shared storage or replication. Agree the restart order with the school ahead of time. Start with whatever other services depend on, which is usually sign-in and DNS.", "servers.html#can-one-host-carry-the-load", "Notes: Servers and cloud"],
 ["A checkpoint is not a backup", "A checkpoint depends on the machine’s own disk files, so it’s no help if those are lost. Take one before a risky change, then remove it within a day or two. Left alone, it keeps growing and can slow the disk. For a real backup keep three copies, on two kinds of storage, with one offsite and one that can’t be altered. Test a restore on a schedule.", "servers.html#a-checkpoint-is-not-a-backup", "Notes: Servers and cloud"],
 ["Be careful with domain controllers", "Run at least two, on different hosts. Current Windows Server versions can detect a rollback on supported hypervisors, but reverting a domain controller is still the wrong way to undo a change. Use the AD Recycle Bin or a proper restore.", "servers.html#be-careful-with-domain-controllers", "Notes: Servers and cloud"],
 ["Stopped isn’t always free", "If you shut an Azure machine down from inside Windows, it’s “Stopped” and still billed for compute. Stop it from the portal, or with az vm deallocate , and it becomes “Stopped (deallocated)”. The similar az vm stop does not deallocate it. You then pay for the disk and any other resources, but not the compute. az vm deallocate --resource-group rg-lab --name vm-app01 az vm auto-shutdown --resource-group rg-lab --name vm-app01 --time 0000 # daily, in UTC", "servers.html#stopped-isnt-always-free", "Notes: Servers and cloud"],
 ["Never leave remote desktop open to the internet", "Automated scanners look for open port 3389 all day. Azure Bastion or a VPN takes away the public door. Just-in-time access keeps the door but opens it only to an approved address for a set time.", "servers.html#never-leave-remote-desktop-open-to-the-internet", "Notes: Servers and cloud"],
 ["What belongs where", "Printing, DHCP and anything that must work when the internet is down usually stay in the building. Public websites, backups and test servers suit the cloud. For file shares, look at Google Drive or SharePoint before moving a file server as it is.", "servers.html#what-belongs-where", "Notes: Servers and cloud"],
 ["Web filtering", "Set the rules, open sites as a student and see how each decision was made.", "web-filtering.html", "Lab"],
 ["Set the rules, then test them", "Click a cell to change it: allow, lunch only or block. Then open the frog dissection video as Nora, and switch the filter type to see which kinds can allow one video on a blocked site.", "web-filtering.html#set-the-rules-then-test-them", "Lab: Web filtering"],
 ["What the law asks for", "Schools that take E-Rate discounts for internet access or internal connections must follow the Children’s Internet Protection Act. In short, it calls for: Blocking images that are obscene, child sexual abuse material or, for minors, harmful to minors An internet safety policy, adopted after public notice and a meeting Monitoring minors’ online activity Teaching students about appropriate online behavior It doesn’t require blocking all social media or games. Those are the school’s choice, so write down who made it. This is a summary, not legal advice. See USAC’s CIPA requirements", "web-filtering.html#what-the-law-asks-for", "Notes: Web filtering"],
 ["Order matters", "Most filters read rules from the top and stop at the first match. Keep the narrow exceptions above the broad blocks: one approved video, then the video category. When a site is blocked and shouldn’t be, look up which rule matched before you add another one.", "web-filtering.html#order-matters", "Notes: Web filtering"],
 ["What each kind of filter can see", "A network filter that can’t open encrypted traffic usually works from the site’s name. It can allow or block all of a video site, but not one video. A managed browser extension can see the full address without decrypting anything on the network. So can a network filter with HTTPS inspection. HTTPS inspection needs a trusted certificate on every device, and some apps refuse to work with it. Leave out banking, health and similar sites.", "web-filtering.html#what-each-kind-of-filter-can-see", "Notes: Web filtering"],
 ["School Chromebooks go home", "A filter in the building stops at the building. An extension or agent on the device can keep checking at home. Decide which rules should still apply there, because a school-day schedule may not make sense at 7 pm. Check that students can’t remove it and can’t sign in with a personal account, or it does nothing.", "web-filtering.html#school-chromebooks-go-home", "Notes: Web filtering"],
 ["Handling a request to unblock", "Get the exact address and who needs it Find the rule that blocked it Open the site yourself and look at the ads and links Allow the smallest thing that works, for the smallest group Set a date to review it", "web-filtering.html#handling-a-request-to-unblock", "Notes: Web filtering"],
 ["Alerts need a person", "A filter can flag repeated attempts to reach a proxy, or something more serious. Decide before launch who gets each kind of alert, including on weekends. IT should make sure alerts arrive. Counselors and administrators should be the ones who act on them.", "web-filtering.html#alerts-need-a-person", "Notes: Web filtering"]
];
STUDIES.forEach(([file, title, status, , words]) => SEARCH.push([title, `${words} ${status} case study`, file, 'Case study']));
