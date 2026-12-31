---
title: "A practical guide to self-hosting"
date: 2026-12-27
description: "Running your own server, explained as running a castle: workers, intel, gates and roads."
topics: [software]
---

These notes explain self-hosting, and infrastructure engineering more broadly, as running a castle. Your computer is the castle, apps are its workers, data is its intel, and the network is the roads leading to it. The two security parts go deepest.

The simplest setup that lasts is one small computer running Debian and Docker, reached through a private VPN, with automatic backups you have tested. Start with one app, live with it for a week, then add the next.

## The castle model

The job in one line: keep workers replaceable, intel recoverable, roads private and intruders contained, and know quickly when any of that fails.

![A server drawn as a castle. Your devices reach it through one gate: VPN, firewall and logins. Inside, the photo worker and media worker have separate rooms, beside the intel vault. Outside are a watchtower for logs and alerts, and a distant vault for off-site backup.](/images/self-hosting/castle.png)

| In the castle | In infrastructure | What you worry about | Part |
| --- | --- | --- | --- |
| Workers | Compute and apps | Performance, uptime, surviving failure | 1 |
| Intel | Storage and data | Persistence, integrity, secrecy, availability | 2 |
| Gate | Firewall, VPN, authentication | Keeping attackers out | 3 |
| Rooms, locks and guards | Isolation, permissions, detection | Limiting an attacker who gets in | 4 |
| Roads | The network | Reachability, privacy, quality | 5 |
| Allied castles | Distributed systems | Agreement, delay, partial failure | 6 |
| Watchtowers, blueprints, drills | Operations | Knowing, rebuilding, practising | 7 |

**Three places the picture can mislead**

- **A strong gate is not enough.** Attackers arrive with stolen keys or hide inside deliveries, such as a compromised update. Plan for someone getting in.
- **Workers and intel need opposite treatment.** A worker can be dismissed and replaced from its blueprint. Lost intel is gone unless you have a copy.
- **More castles are not automatically safer.** Each one adds roads, gates and disagreements. Stay with one until you have a clear reason for more.

## Is it worth it?

Self-hosting means running the services you use, such as photos, files or passwords, on a machine you control. You gain ownership and privacy, and you become the support team.

**Good reasons**

- You want your photos and documents on hardware you own.
- You are tired of price rises, storage caps or products being shut down.
- You enjoy learning Linux, networking and containers.

**Poor reasons**

- Saving money quickly. Hardware is expensive in late 2026, and replacing one or two cheap subscriptions may take years to pay off.
- Avoiding responsibility. If a disk dies and there is no backup, the data is gone.

Expect a weekend to get going, then roughly an hour or two a month on updates and checks.

**Leave these to a provider, at least at first:** your main email, because delivery and spam reputation are hard to maintain, and anything other people need around the clock.

## Part 1. Workers: compute and apps

Treat every worker as replaceable. If you can delete an app and recreate it in minutes from its Compose file and data folder, most compute failures become minor.

| Concern | What it means | At home | At larger scale |
| --- | --- | --- | --- |
| Performance | Enough CPU, memory and disk speed | Find the bottleneck with `htop` and `docker stats` before buying anything | Profiling, caching, autoscaling |
| Uptime | The app is there when needed | Restart policies, a UPS | Several copies behind a load balancer |
| Failure tolerance | One failure does not stop everything | Memory limits, health checks | Spare machines in separate locations |
| Isolation | Workers do not trip over each other | One container per job | Virtual machines, Kubernetes |

Two ideas carry most of the weight:

- **Stateless or stateful:** a stateless app keeps nothing of its own, so you can run ten copies or none. A stateful app, such as a database, owns intel and needs far more care.
- **Scale up or out:** a bigger machine is simpler; more machines survive failures but bring the problems in Part 6. Scale up first.

### Several castles on one plot: virtual machines

One PC can hold several separate computers. The PC is the plot of land, and each virtual machine (VM) is a castle you can build, copy or demolish without touching the others. This is how you make a machine general purpose.

| Way to run things | In the castle | Best for | Limits |
| --- | --- | --- | --- |
| Directly on Windows | Working in the main hall | File sharing, a media server | Most self-hosted apps expect Linux |
| Docker container | A room | One app each | Shares the kernel of the system it runs on |
| WSL 2 | A workshop inside the Windows castle | Learning commands, scripts, trying Docker | Tied to Windows; not built to run as a server |
| VM | Its own castle on the same plot | A real server beside Windows | Reserves memory while running |
| Proxmox | An empty plot, ready for castles | A dedicated server PC | Erases the disk and replaces Windows |

**Which one to choose**

- **You need to keep Windows,** for example for games: run a Linux VM inside Windows.
- **The PC is free to dedicate:** install Proxmox, and keep apps inside VMs rather than on Proxmox itself. It [needs 2 GB of memory for itself](https://www.proxmox.com/en/proxmox-virtual-environment/requirements), plus what your VMs use.
- **You only want to share files or stream films:** use Windows as it is.

Dual booting suits a server badly, because the server is offline whenever Windows is running.

#### What a VM takes from the PC

A VM needs no partition, and most of what it uses returns when it shuts down.

| Resource | While it runs | When it is off |
| --- | --- | --- |
| Processor | Shared; Windows uses whatever the VM is not using | Free |
| Memory | Mostly reserved for the VM | Free |
| Disk | A file that grows as it fills, if you choose a dynamic disk | The file stays, because it holds the server |

Memory is the one that affects games. On a 32 GB PC, 8 GB for the VM is a comfortable start; on 16 GB, try 4 GB.

#### How WSL differs from a full Linux VM

Inside the terminal they are nearly identical: WSL 2 runs a real Linux kernel with the usual commands and packages. The differences are around it.

|  | WSL 2 | Full VM |
| --- | --- | --- |
| Running time | Windows starts it on demand and can stop it when idle | Starts with the PC and stays on |
| Network | [Not reachable from other devices by default](https://learn.microsoft.com/en-us/windows/wsl/networking) | Can have its own address |
| Separation | Can read your Windows files and run Windows programs | Sees only what you share |
| Kernel and boot | Supplied and managed by Windows | Its own, so you can learn them |
| Snapshots | None built in | Save a state and roll back |

WSL has a “mirrored” network mode on Windows 11 22H2 and later that allows direct connections, with a firewall rule. It narrows the gap but does not turn WSL into a server.

### Choose where it runs

Use a computer you already own if you can. An old laptop or desktop with 8 GB of RAM is enough to learn on, and memory prices make this a poor time to buy more than you need.

| Option | Typical cost (US$ unless noted) | Best for | Watch out for |
| --- | --- | --- | --- |
| Old laptop or desktop | Free | Learning, light apps | Higher power use; swollen laptop batteries |
| Used business mini PC, 16 GB | [About $270 to $430](https://www.starryhope.com/minipcs/dram-price-spike-mini-pc-raspberry-pi-2026/) refurbished | Most people | Usually room for only one or two drives |
| New Intel N150 mini PC, 16 GB | [Median $349](https://computingforgeeks.com/mini-pc-prices/) | Low power, media streaming | Limited room for growth |
| Raspberry Pi 5, 2 GB | [$77.50, board only](https://www.starryhope.com/minipcs/dram-price-spike-mini-pc-raspberry-pi-2026/) | One or two tiny services | The 16 GB board is $385, so a mini PC wins there |
| NAS (Synology, QNAP, DIY) | Varies widely | Many terabytes of files | Drives cost extra; some models are slow for apps |
| Rented server (VPS) | From [€5.49 a month](https://northflank.com/blog/hetzner-cloud-server-price-increases) at Hetzner, before tax | Public websites, unreliable home internet | Storage is costly; small plans can be sold out |

**What to look for**

- **Memory:** 8 GB for a few light apps, 16 GB if you want photos and media too.
- **Storage:** an SSD for the system and databases, and a large hard drive for photos and video.
- **Network:** a cable to the router, not Wi-Fi.
- **Power:** each 10 watts running all year uses about 88 kWh. Multiply by your local rate.
- **Outages:** a small battery backup (UPS) protects against corrupted data where power is unreliable.

### Set up the system

Install Debian 13 without a desktop, then run every app in Docker. Docker keeps each app separate and describes it in one text file, so you can rebuild or move it easily.

If you would rather avoid the command line, CasaOS and Umbrel offer an app-store interface. If the machine will run several virtual machines, install Proxmox first and put Debian inside it.

1. Back up anything on the machine. Installing Debian erases the disk.
2. Install Debian from a USB stick. In the software list, untick the desktop and tick **SSH server**. Leave the root password blank so your own account gets `sudo`.
3. In your router, reserve a fixed local address for the server, such as `192.168.1.50`.
4. Connect from your computer with `ssh yourname@192.168.1.50`.
5. Update the system and turn on automatic security updates:

```bash
sudo apt update && sudo apt full-upgrade -y
sudo apt install -y unattended-upgrades curl ca-certificates
sudo dpkg-reconfigure -plow unattended-upgrades
```

6. Add Docker’s repository and install it, following [Docker’s Debian instructions](https://docs.docker.com/engine/install/debian/):

```bash
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/debian/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc

sudo tee /etc/apt/sources.list.d/docker.sources <<EOF
Types: deb
URIs: https://download.docker.com/linux/debian
Suites: $(. /etc/os-release && echo "$VERSION_CODENAME")
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
EOF

sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo docker run hello-world
```

The commands below use `sudo docker`. Adding yourself to the `docker` group saves typing, but it gives your account the equivalent of full administrator access.

### Run your first app

Start with Uptime Kuma, which checks that your other services are running. It is small, useful and harmless to break, so it is a good place to learn the pattern every later app follows.

1. Make a folder for the app:

```bash
sudo mkdir -p /srv/uptime-kuma
cd /srv/uptime-kuma
sudo nano compose.yaml
```

2. Paste this in, then save:

```yaml
services:
  uptime-kuma:
    image: louislam/uptime-kuma:2
    restart: unless-stopped
    ports:
      - "3001:3001"
    volumes:
      - ./data:/app/data
```

3. Start it with `sudo docker compose up -d`.
4. Open `http://192.168.1.50:3001` on your home network and create the admin account.

These settings mean the same thing in almost every app:

- **image:** which app to run, and which version. The `:2` stays on version 2.
- **ports:** the number on the left is the one you type into a browser.
- **volumes:** where the data lives on your disk. This folder is what you back up.
- **restart:** brings the app back after a reboot.

Keep the data folder on a local disk, because [Uptime Kuma does not support network file systems](https://github.com/louislam/uptime-kuma) such as NFS.

**Commands you will use most,** run from the app’s folder:

| Task | Command |
| --- | --- |
| See what is running | `sudo docker compose ps` |
| Read the logs | `sudo docker compose logs --tail 100` |
| Update the app | `sudo docker compose pull && sudo docker compose up -d` |
| Stop and remove the containers | `sudo docker compose down` |

Avoid `docker compose down -v`. The `-v` deletes Docker-managed volumes, which can include an app’s data.

### Pick your apps

Add one app at a time, starting with the one that solves a problem you have today. Difficulty here means the effort to run it safely over time, not only to install it.

| Need | App | Replaces | Difficulty | Good to know |
| --- | --- | --- | --- | --- |
| Photos | Immich | Google Photos, iCloud Photos | Medium | [Needs 6 GB of RAM, 8 GB recommended](https://docs.immich.app/docs/installation/requirements) |
| Films and TV | Jellyfin | Plex | Easy | Free, including hardware transcoding |
| File sync only | Syncthing | Dropbox | Easy | No central server needed |
| Files, calendar, contacts | Nextcloud | Google Drive, Calendar | Medium | Does a lot, so it needs more upkeep |
| Scanned documents | Paperless-ngx | Filing cabinet | Medium | Makes paperwork searchable |
| Passwords | Vaultwarden | 1Password, LastPass | Medium | Needs HTTPS and excellent backups |
| Smart home | Home Assistant | Vendor apps | Medium | Works best on its own device or virtual machine |
| Ad blocking | Pi-hole or AdGuard Home | Browser blockers | Easy | If it stops, web browsing at home can stop too |
| Budgeting | Actual Budget | YNAB | Easy | Small and light |
| Notifications | ntfy | Pushover | Easy | Lets other apps alert your phone |
| Local AI | Ollama with Open WebUI | Paid chatbots | Medium | Needs a lot of memory or a good graphics card |

**Jellyfin or Plex?** Choose Jellyfin unless you already own a Plex lifetime pass. A new one [costs $749.99](https://www.wundertech.net/what-are-the-best-plex-alternatives/), and watching remotely on Plex needs a paid pass. Plex’s apps are more polished.

**Passwords last.** Move them only after you have restored a backup successfully, and keep an exported copy somewhere safe.

**Before installing anything,** check that the project had a release in the past few months, has an official Compose file and explains how to back up.

## Part 2. Intel: storage and data

Keeping data available and keeping it safe are separate problems. RAID keeps files online when a disk dies, but it copies a mistaken deletion instantly. Only a backup lets you go back in time.

| Goal | The threat | The defence |
| --- | --- | --- |
| Persistence | Disk failure, deletion, fire | Backups in more than one place |
| Integrity | Silent corruption, half-finished writes | Checksums (ZFS, Btrfs), clean database backups, a UPS |
| Secrecy | Theft of a disk or backup | Disk encryption (LUKS), encrypted backups |
| Availability | A dead disk stops everything | RAID or replication |

Two numbers turn “good backups” into a decision:

- **How much can you lose?** With nightly backups, up to a day of changes. Engineers call this the recovery point objective (RPO).
- **How long can you be down?** This is the recovery time objective (RTO), and only a practice restore tells you the real figure.

Disk encryption protects a machine that is switched off. Once the server is running and unlocked, an intruder sees files normally, which is why Part 4 matters.

### Vaults inside a file: virtual disks

A VM or WSL system keeps its whole disk in one large file on Windows, usually ending in `.vhdx`. Delete that file and the entire Linux system goes with it.

- **It grows but does not shrink by itself.** Files deleted inside Linux leave the Windows file the same size.
- **Leave room on the Windows drive.** If it fills up, the VM can stop or its data can be damaged.
- **Copying the file while the VM runs is not a safe backup.** Back up from inside Linux, or shut the VM down first.

#### Freeing space in WSL

Delete files from inside Linux, never by editing the `.vhdx`. Microsoft [warns that touching WSL’s files in `AppData`](https://learn.microsoft.com/en-us/windows/wsl/disk-space) with Windows tools can corrupt it. Browsing through `\\wsl$\` in File Explorer is safe.

1. See what is large: `sudo du -xh / --max-depth=2 2>/dev/null | sort -h | tail -20`
2. Clear package leftovers: `sudo apt clean && sudo apt autoremove`
3. If you use Docker, check `docker system df`.
4. Delete your own unwanted files.

To give the space back to Windows, the file must also be compacted. Microsoft’s disk space page does not document this step, so make a backup first with `wsl --export <name> backup.tar`. Then run `wsl --shutdown` and use `compact vdisk` in `diskpart`.

`wsl --unregister <name>` removes a Linux system completely and cannot be undone.

### Back it up

Follow the 3-2-1 rule: three copies of your data, on two kinds of storage, with one somewhere else. RAID and file sync are not backups, because deletions and corruption are copied too.

Restic is a good free tool for this. It encrypts backups and stores only what changed. These steps assume every app lives in its own folder under `/srv` with a file named `compose.yaml`, and that an external drive is mounted at `/mnt/backup`.

1. Install Restic with `sudo apt install -y restic`.
2. Choose a long password and save it in `/root/.restic-password`, readable only by root. Keep another copy away from the server. **Without it, the backups cannot be opened.**
3. Create the backup store:

```bash
sudo restic -r /mnt/backup/restic --password-file /root/.restic-password init
```

4. Save this script as `/usr/local/sbin/backup-apps`:

```bash
#!/bin/bash
set -euo pipefail
export RESTIC_REPOSITORY=/mnt/backup/restic
export RESTIC_PASSWORD_FILE=/root/.restic-password

# Stop here if the external drive is not connected
mountpoint -q /mnt/backup

start_all() {
  for f in /srv/*/compose.yaml; do
    docker compose -f "$f" start || true
  done
}
trap start_all EXIT

# Stop apps so their databases are copied cleanly
for f in /srv/*/compose.yaml; do
  docker compose -f "$f" stop
done

restic backup /srv
restic forget --keep-daily 7 --keep-weekly 4 --keep-monthly 6 --prune
```

5. Make it runnable with `sudo chmod 700 /usr/local/sbin/backup-apps`, then run it once by hand.
6. Schedule it for 3 a.m. by running `sudo crontab -e` and adding `0 3 * * * /usr/local/sbin/backup-apps`.
7. Send a second copy off-site. Restic can write to Backblaze B2, S3-compatible storage or a friend’s server over SFTP.

The script stops every app in `/srv` for a few minutes, including any you had stopped on purpose, and starts them all afterwards. Data stored outside `/srv` must be added to the `restic backup` line.

### Test a restore

A backup is unproven until you have restored from it. Do this now, then every three months:

```bash
sudo restic -r /mnt/backup/restic --password-file /root/.restic-password \
  restore latest --target /tmp/restore-test
```

Open a few restored files, then delete the test folder. For photos, make sure the test disk has enough free space.

## Part 3. The gate: outside security

WireGuard with no other open ports is a strong gate for a home server. The protocol is the part least likely to fail. Stolen devices, hijacked accounts, old software and forgotten side doors are far likelier.

### How far can you trust modern protocols?

| Protocol | What it does | What it does not do |
| --- | --- | --- |
| WireGuard | Encrypts traffic between devices that hold known keys | Check who is holding the device |
| Tailscale | Runs WireGuard and manages the keys through your login | Protect you if that login is stolen |
| TLS (HTTPS) | Proves the site’s identity and seals the traffic | Fix a weak password or a flaw in the app |
| SSH with keys | Strong login to a server | Limit what that user does afterwards |

WireGuard’s design has unusually good evidence behind it. Researchers have [formally verified](https://www.wireguard.com/formal-verification/) properties including secrecy, mutual authentication and forward secrecy. Forward secrecy means a key stolen today does not unlock traffic recorded earlier.

It also [aims to stay silent](https://www.wireguard.com/papers/wireguard-formal-verification.pdf) when it receives unauthenticated packets, so casual scanners get no reply. That is a design goal, not one of the proven properties.

**Where the proof stops**

- It covers the protocol, not every program that implements it. Install updates.
- It assumes private keys stay private. Anyone who copies a device’s key can pose as that device.
- Its key exchange is not designed to resist future quantum computers. For most homes this is not a present concern; an optional pre-shared key adds protection.

### Is keeping your passwords safe enough?

No, because WireGuard uses keys stored on devices, not passwords. The promise you need to keep is wider:

1. **Protect the devices.** Use a screen lock and disk encryption. Remove a lost device from the VPN immediately.
2. **Protect the accounts.** Put a passkey or two-factor login on Tailscale, your email and your domain registrar. Email matters most, because it can reset the others.
3. **Keep software updated.** This includes the router.
4. **Make sure there is only one gate.** Look for old port forwards, UPnP and ports opened by Docker.
5. **Watch what you invite in.** A VPN does nothing about a malicious app or update that you install yourself.

To find side doors, list what the server is listening on, then scan your public address from outside your network, such as over mobile data:

```bash
sudo ss -tulpn
```

Anything on `0.0.0.0` or `[::]` accepts connections from every network the server is on. Anything on `127.0.0.1` is reachable only from the server itself.

### Reach it from anywhere

Use a private VPN such as Tailscale. Your own devices can connect from anywhere, and nothing is visible to the public internet.

![Your devices connect through a private VPN, with no open ports, to a home server running Debian 13, Docker and the apps. Nightly backups go from the server to an external drive and an off-site copy.](/images/self-hosting/home-setup.png)

1. Create a Tailscale account. The free Personal plan [covers up to 6 users](https://tailscale.com/docs/account/manage-plans/free-plans-discounts).
2. On the server, run the installer and follow the sign-in link:

```bash
curl -fsSL https://tailscale.com/install.sh | sh
sudo tailscale up
```

3. Install the Tailscale app on your phone and laptop, and sign in to the same account.
4. Open `http://<server's Tailscale address>:3001`. The address is shown by `tailscale ip -4`.

### Other ways in

| Method | Use it when | Trade-off |
| --- | --- | --- |
| Tailscale | Only you and your family need access | Each device needs the app |
| WireGuard on your router | You want no third party involved | You manage keys and one open port |
| Cloudflare Tunnel | Other people need a normal web address | Cloudflare can see the traffic; check its terms before streaming video |
| Pangolin on a VPS | You want public addresses without Cloudflare | You maintain and pay for the VPS |
| Open ports 80 and 443 | You are confident securing a public server | Your home address is exposed to constant scanning |

Many mobile, satellite and some fibre connections share one public address between customers (CGNAT). Opening ports will not work there, but Tailscale and tunnels usually do.

### Domains and HTTPS

You need HTTPS for some apps even at home. Vaultwarden’s web vault, for example, will not work properly without it.

- **Private access:** run `sudo tailscale serve --bg 3001` to give an app an HTTPS address that only your Tailscale devices can open. You may be asked to enable HTTPS for your account first.
- **Public access:** buy a domain, point it at your server and put Caddy in front. Caddy gets and renews certificates by itself. With Caddy installed on the server, the configuration is this short:

```text
status.example.com {
    reverse_proxy 127.0.0.1:3001
}
```

### Docker ignores your firewall

Ports published by Docker [bypass ufw rules](https://docs.docker.com/engine/network/packet-filtering-firewalls/), so an app can be public even when ufw says the port is blocked. This matters most on a VPS, which has no home router in front of it.

Publish the port only to the server itself, then reach it through Caddy or `tailscale serve`:

```yaml
    ports:
      - "127.0.0.1:3001:3001"
```

On a VPS, use the provider’s own firewall as well.

### Gate checklist

- [ ] No ports are forwarded on the router, and UPnP is off.
- [ ] Tailscale, email and domain accounts have two-factor login or a passkey.
- [ ] SSH accepts keys only. Test your key in a second window before setting `PasswordAuthentication no`.
- [ ] Every app has its own strong password, even behind the VPN.
- [ ] Security updates install automatically, and apps are updated monthly.
- [ ] You know how to remove a lost phone from the VPN.

**If something must be public,** expose only the reverse proxy, add a login layer such as Authelia, Authentik or Pocket ID, and block repeated attempts with CrowdSec or Fail2ban.

## Part 4. Inside the walls: inside security

Inside security assumes one worker has already been taken over and asks how little that can cost you. The aim is to shrink the **blast radius**: what a captured app can read, reach and delete.

Antivirus is a small part of this. It looks for known bad files, while most of the protection comes from walls, keys and guards you set up beforehand.

### How an intruder gets in and moves

1. **Entry:** a flaw in an app, a stolen password, or a poisoned update.
2. **Look around:** read files, settings and passwords within reach.
3. **Move sideways:** use those to enter other apps, the server itself or your laptop.
4. **Act:** steal data, encrypt it for ransom, or use your machine to attack others.

Each layer below interrupts one or more of those steps.

### Layer 1: least privilege

Give each worker only the keys its job needs. The [OWASP Docker guide](https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html) recommends the following:

- Run as an ordinary user, not root.
- Drop all Linux capabilities, then add back only what the app needs.
- Set `no-new-privileges` so a process cannot gain extra powers.
- Make the container’s own files read-only where the app allows it.
- Never use `privileged: true`.
- Never share `/var/run/docker.sock`. It gives control of the whole server, even when mounted read-only.

Also mount only the folders an app needs, and add `:ro` when it only has to read them. Jellyfin, for example, can usually play films without permission to delete them.

### Layer 2: separate rooms

Containers can talk only when they [share a Docker network](https://docs.docker.com/compose/how-tos/networking/). Give each app its own, and its database a second one that only the app can enter.

Separate the wider home too:

- Put smart home gadgets and guests on their own Wi-Fi or VLAN.
- Limit what each VPN device can reach. Tailscale’s [default policy lets every device reach every other](https://tailscale.com/docs/reference/examples/acls).

This Tailscale policy gives you full access and everyone else only HTTPS on the server. The server must carry the tag `tag:server`:

```json
{
  "tagOwners": { "tag:server": ["you@example.com"] },
  "acls": [
    { "action": "accept", "src": ["you@example.com"], "dst": ["*:*"] },
    { "action": "accept", "src": ["autogroup:member"], "dst": ["tag:server:443"] }
  ]
}
```

The server itself appears in no `src`, so a captured server cannot start connections to your laptop over Tailscale. It may still reach devices on the same home network.

#### How thick is each wall?

Where an app runs decides how far an intruder can get after taking it over.

| The app runs in | What stands between it and your personal files |
| --- | --- |
| Windows, under your account | Nothing: it has the same access you do |
| WSL | Very little: your `C:` drive is open to it by default |
| A container | The container’s settings, and a kernel it shares with other apps |
| A VM | A separate system; only shared folders and the network connect them |
| A separate computer | The network alone |

The walls work in one direction. If Windows itself is infected, the attacker can reach every VM on it, so keep one backup that Windows cannot delete.

### Layer 3: separate secrets

Use a different password for every app and database, so one leak opens one door. Keep secrets in files readable only by their owner (`chmod 600`), and never put them in a public Git repository. When a secret may have leaked, replace it rather than hoping.

### Layer 4: control what leaves

Intruders need to send data out or call home. A Docker network marked `internal: true` has [no route to the outside](https://docs.docker.com/compose/how-tos/networking/), which suits databases. An app that is also on a normal network keeps its internet access.

### Layers 1 to 4 in one file

```yaml
services:
  app:
    image: example/app:1.4          # fixed version, not latest
    restart: unless-stopped
    user: "1000:1000"               # not root
    read_only: true                 # cannot alter its own files
    tmpfs:
      - /tmp
    cap_drop:
      - ALL
    security_opt:
      - no-new-privileges:true
    mem_limit: 1g                   # cannot starve other apps
    pids_limit: 200
    ports:
      - "127.0.0.1:8080:8080"       # reachable only through the gate
    volumes:
      - ./data:/data                # its own folder only
    networks:
      - front
      - back

  db:
    image: postgres:17
    restart: unless-stopped
    environment:
      POSTGRES_PASSWORD_FILE: /run/secrets/db_password
    secrets:
      - db_password
    volumes:
      - ./db:/var/lib/postgresql/data
    networks:
      - back                        # no internet, no other apps

networks:
  front:
  back:
    internal: true

secrets:
  db_password:
    file: ./db_password.txt
```

This is a pattern, not a drop-in file: `example/app` is a placeholder. Many apps need some settings relaxed, so add restrictions one at a time and check that the app still works.

### Layer 5: guards who notice

Prevention fails quietly, so arrange to be told. Start with a few signals you will actually read:

| Signal | How to see it |
| --- | --- |
| Logins to the server | `last` and `sudo journalctl -u ssh --since yesterday` |
| A new device on the VPN | Tailscale admin console; turn on device approval |
| A new listening port | Compare `sudo ss -tulpn` with last month’s output |
| A container you do not recognise | `sudo docker ps` |
| Unusual load or outbound traffic | Beszel, Netdata or Grafana |
| A backup that failed or suddenly grew | An alert from your backup script |

Send important logs to a second machine once you have one. An intruder with full control can erase the local copy.

### Layer 6: a vault the server cannot empty

Anyone controlling the server can also delete an attached backup drive. Keep one copy that the server can add to but not erase.

Restic’s companion, rest-server, has an [append-only mode](https://github.com/restic/rest-server) for this. Run it on another machine, and do the clean-up of old backups there. Cloud storage with object lock, or a drive you unplug, achieves the same goal.

### Exercise: measure the blast radius

Pick one app and ask: **if this were taken over right now, what could it read, reach and delete?** Here is a photo app before and after:

| Question | Careless setup | After the layers |
| --- | --- | --- |
| What can it read? | Every folder on the server | Photos only |
| What can it reach? | All apps, the home network, the internet | Its database; the internet if it needs it |
| Can it take over the server? | Yes, through the Docker socket | Only through a further, much rarer flaw |
| Can it delete backups? | Yes, on the attached drive | Not the append-only copy |

The photos themselves are still exposed in both columns. Containment limits the damage; it does not undo the break-in.

### If you think someone is inside

1. **Disconnect** the server from the network. Leave it on if you want to investigate.
2. **Use a clean device** to change passwords, starting with email. Revoke VPN keys and sign out other sessions.
3. **Find the entry point,** or the same thing may happen again.
4. **Rebuild** from a fresh Debian install. Do not try to clean a compromised system.
5. **Restore data** from a backup made before the break-in, and issue new secrets.

## Part 5. Roads: networking

Privacy and quality are separate. A VPN is a covered tunnel and TLS is a sealed parcel; neither makes the road faster or more reliable.

| Term | In the castle | What it does |
| --- | --- | --- |
| IP address | The castle’s location | Identifies a machine on a network |
| Port | A numbered door | Leads to one app on that machine |
| DNS | Signposts | Turns a name into an address |
| Router and NAT | The outer checkpoint | Lets many home devices share one public address |
| Firewall | Gate rules | Decides which traffic may pass |
| TCP | Registered post | Checks that everything arrives, in order |
| UDP | Ordinary post | Faster to start, no delivery promise; WireGuard uses it |
| Reverse proxy | The receptionist | Sends each visitor to the right app |

**Road quality has four measures:** latency (delay), bandwidth (width), jitter (uneven delay) and packet loss (parcels that vanish). Video calls suffer from jitter and loss; large backups suffer from low bandwidth, often on upload.

**When a connection fails, work outwards:** is the app running, is it listening on the right port, does the address work, does the name resolve, and does a firewall block it? `curl`, `ss`, `ping`, `dig` and `traceroute` answer those questions.

### How a machine joins the network

On a home network it is almost as simple as plugging it in. Four things must be true before anyone can use it:

1. **A road:** it is powered on and connected by cable or Wi-Fi.
2. **An address:** the router hands it one automatically, using a service called DHCP. Reserve that address so it does not change.
3. **Someone at the door:** a program is listening on a port. SSH uses 22; a web app might use 3001.
4. **Permission:** the machine’s firewall allows the connection, and you can log in.

SSH is not what puts a machine on the network. It is one door among many, used for controlling the machine. A device with nothing listening is still connected and can use the internet; it just offers no service.

| Test from another computer | If it fails |
| --- | --- |
| `ping 192.168.1.50` | Check the cable and address. Some machines, including many Windows PCs, ignore pings |
| `ssh yourname@192.168.1.50` | Check that SSH is running and the firewall allows it |
| `http://192.168.1.50:3001` in a browser | Check that the app is running and the port is published |

A VM joins the same way. With **bridged** networking it has a virtual cable to your router and gets its own address, as if it were another computer in the room.

This makes a machine reachable inside your home only. Reaching it from elsewhere is a separate step, covered in Part 3.

## Part 6. Many castles: distributed systems

The hard part of several castles is agreement. If a messenger does not return, you cannot tell whether the other castle has fallen, the road is blocked, or the reply is late.

While the road is blocked, each castle must choose:

- **Wait for agreement (consistency).** Nobody acts on stale intel, but some requests are refused. Banks often need this.
- **Act anyway (availability).** Work continues, but castles may disagree and must reconcile later. A photo feed can accept this.

This choice during a network split is the core of the **CAP theorem**.

| Idea | In the castle | Why it matters |
| --- | --- | --- |
| Replication | Copies of intel in several castles | Survives losing one, but copies can lag |
| Quorum | A majority must agree | Prevents two castles both claiming command |
| Leader election | Choosing one commander | Keeps orders in a single sequence |
| Load balancing | Sending visitors to a free castle | Spreads work and hides failures |
| Idempotency | Repeating an order does no harm | Messages are often sent twice |
| Sharding | Each castle holds part of the intel | Grows beyond one machine |

Quorum explains why clusters usually have three or five members. With two, neither has a majority once they lose contact.

**Trust between castles:** do not trust a message only because it came from a friendly road. Each service should prove its identity, often with certificates on both sides (mutual TLS). This is the idea behind **zero trust**, and it extends Part 4 to the whole network.

**When to add a second castle:** first for off-site backup, then for learning, and only later for uptime. One well-kept server with tested backups beats a cluster nobody understands.

## Part 7. Running the castle: operations

Operations is what separates a server that works today from one that still works next year.

| In the castle | In infrastructure | Start with | Later |
| --- | --- | --- | --- |
| Watchtowers | Monitoring, logs, alerts | Uptime Kuma, Beszel | Prometheus, Grafana, Loki |
| Blueprints | Infrastructure as code | Compose files in a private Git repository, without secrets | Ansible, OpenTofu |
| Seals and passes | Identity and permissions | A password manager and passkeys | Single sign-on, roles |
| Drills | Restore tests, incident response | A restore every three months | Written runbooks, reviews after incidents |
| Treasury | Cost and capacity | Disk space and power use | Budgets and forecasts |

Alert only on things you would act on. If most alerts are ignored, the important one will be too.

### Look after it

Set aside one short session a month. Read the release notes, take a backup, then update one app at a time so you know what caused any problem.

| How often | What to do |
| --- | --- |
| Weekly | Glance at Uptime Kuma and confirm the last backup ran |
| Monthly | Update apps and Debian, reboot, check free space with `df -h` |
| Every 3 months | Test a restore; remove apps you no longer use |
| Yearly | Check drive health with `smartctl`; review accounts and access |

- **Fix versions for important apps.** Avoid the `latest` tag for photos, files and passwords. Major updates may change the database, and going back then means restoring a backup.
- **Write things down.** Note addresses, folders and how to restore, and keep a copy off the server.
- **Plan for someone else.** If your family relies on it, leave instructions for getting their photos and files out.

### When something breaks

| Symptom | Check first |
| --- | --- |
| Page will not load | Is it running? Use `sudo docker compose ps` |
| App keeps restarting | Read `sudo docker compose logs --tail 100` |
| “Port is already allocated” | Change the left-hand port number |
| “Permission denied” | Who owns the data folder, and which user the app runs as |
| Works at home, not away | Is Tailscale connected on both devices? |
| Everything is failing | Is the disk full? Use `df -h` |
| Broke after an update | Read the release notes, then restore the backup and the earlier version |

## Example: adding a Windows PC to your network

Keep Windows for games and daily use, offer one service from it, then add a Linux VM as a separate server. Each stage is useful by itself, so you can stop at any point.

![A phone and a Windows PC connect to the same router. The PC appears as two computers: Windows at 192.168.1.40 and a Debian VM at 192.168.1.50.](/images/self-hosting/windows-and-vm.png)

### Stage 1: join the network

*Castle parts: roads*

1. Back up anything on the PC you could not replace.
2. Connect the PC to your router with a cable.
3. In Windows network settings, set this connection to **Private**. Use Private only at home.
4. Run `ipconfig` in PowerShell and note the IPv4 address.
5. In your router, reserve that address for the PC.
6. In Windows power settings, turn off sleep while plugged in. The screen can still switch off.

**Done when** the PC keeps the same address after a restart.

### Stage 2: offer one service from Windows

*Castle parts: workers and gate*

Choose one, and get it working from your phone or laptop before adding more.

- **Share files:** right-click a folder, open **Properties**, then **Sharing**. Create a separate Windows account for sharing, and give it access to that folder only.
- **Stream films:** install Jellyfin for Windows and open `http://192.168.1.40:8096` on another device.
- **Control it by command line:** turn on Windows’ own SSH server, as below.

Run these in PowerShell as administrator:

```powershell
Add-WindowsCapability -Online -Name OpenSSH.Server~~~~0.0.1.0
Start-Service sshd
Set-Service -Name sshd -StartupType Automatic
```

Installing it also [opens port 22 in the Windows firewall](https://learn.microsoft.com/windows-server/administration/openssh/openssh_install_firstuse). Skip SSH if you do not need it, because every extra door needs guarding.

**Done when** another device in your home can use the service.

### Stage 3: check your doors

*Castle parts: gate and inside security*

List what Windows is listening on:

```powershell
Get-NetTCPConnection -State Listen |
  Sort-Object LocalPort |
  Select-Object LocalAddress, LocalPort,
    @{n='Program';e={(Get-Process -Id $_.OwningProcess).Name}}
```

Windows opens several ports of its own, so expect some you did not create. Look up anything you do not recognise.

- [ ] No ports are forwarded on the router.
- [ ] Windows Firewall is on, and updates are current.
- [ ] Your Windows account has a strong password.
- [ ] Shared folders are limited to the account you made for them.

### Stage 4: build a Linux castle beside Windows

*Castle parts: workers and intel*

Hyper-V is [available on Windows Pro and Enterprise](https://learn.microsoft.com/en-us/virtualization/hyper-v-on-windows/reference/hyper-v-requirements). On Windows Home, use VirtualBox or VMware Workstation instead; the ideas are the same.

1. Turn on virtualization in the BIOS (Intel VT-x, or AMD-V, sometimes called SVM). Run `systeminfo` to check the Hyper-V requirements.
2. Search for **Turn Windows features on or off**, tick **Hyper-V**, and restart.
3. In Hyper-V Manager, open **Virtual Switch Manager** and create an **External** switch on your cabled network adapter. Leave **Allow management operating system to share this network adapter** ticked, or Windows loses its connection.
4. Expect the network to [drop briefly](https://learn.microsoft.com/en-us/virtualization/hyper-v-on-windows/quick-start/connect-to-network) when you apply it, so do not do this mid-download.
5. Create a Generation 2 VM with 4 to 8 GB of memory, a dynamically expanding disk and the new switch. Put the disk on a second drive if you have one.
6. In the VM’s **Security** settings, change the Secure Boot template to **Microsoft UEFI Certificate Authority**, or Debian may not start.
7. Give it 4 virtual processors. Set it to start automatically, and to shut down the guest system when Windows stops.
8. Attach the Debian installer and follow [Set up the system](#set-up-the-system) from step 2.
9. Reserve the VM’s own address in the router.

**Done when** `ssh yourname@192.168.1.50` works from another computer.

### Stage 5: make it useful and safe

*Castle parts: gate, intel and operations*

1. Install Docker and [run your first app](#run-your-first-app) in the VM.
2. Install Tailscale in the VM to [reach it from anywhere](#reach-it-from-anywhere). Install it on Windows too only if you want to reach Windows services.
3. Set up [backups from inside the VM](#back-it-up). The VM cannot see a USB drive plugged into Windows, so send backups to another machine or off-site storage with Restic. In the backup script, change the repository address and remove the external drive check, or it will stop every time.
4. Do not share Windows folders with the VM unless an app needs them. Each one is a hole in the wall.

**Done when** an app works away from home and you have restored one file from backup.

### Living with it

| Situation | What to do |
| --- | --- |
| A game needs more memory | Shut the VM down properly, play, then start it again |
| Games stutter | Schedule backups and heavy jobs for other hours; reduce the VM’s processors |
| Windows wants to restart | Set active hours; the VM goes offline until Windows is back |
| A game refuses to run | Check its anti-cheat rules; some object to virtualization features |
| You depend on it daily | Move the server to its own mini PC |

**Moving later is straightforward:** stop the apps, copy `/srv` to the new machine with ownership and permissions preserved, then start them there. Keep the old copy until everything works.

**What this setup cannot do:** it remains one PC. A power cut, a failed drive or an infected Windows affects both castles, so the off-site backup matters most.

## Your first month

- [ ] **Week 1:** install Debian and Docker, then run Uptime Kuma.
- [ ] **Week 2:** set up Tailscale and nightly backups, and restore one file.
- [ ] **Week 3:** add the one app you most want. Keep your old service running.
- [ ] **Week 4:** add the off-site backup, then do your first monthly update.

Cancel the service you are replacing only after a month without problems and one successful restore.

## From self-hoster to infrastructure engineer

Each step adds one skill to a server you already understand:

1. **Linux:** users, permissions, processes, systemd, logs and shell scripts.
2. **Networking:** addresses, DNS, routing, firewalls and TLS.
3. **Containers:** images, networks, volumes, and building your own.
4. **Automation:** rebuild your server from a Git repository with Ansible.
5. **Observability:** collect metrics and logs, and write one useful alert.
6. **Security:** run the blast radius exercise on every app.
7. **Cloud:** repeat the setup on a provider using OpenTofu.
8. **Distributed systems:** build a three-node K3s cluster, then unplug a node and watch.

The best proof of progress is a drill: wipe the server and rebuild it from your notes, blueprints and backups. Do it on a spare machine first.

## Sources

Prices were checked in December 2026 and are changing quickly. App difficulty and suggested memory without a link are general guidance.

- [Docker: install on Debian](https://docs.docker.com/engine/install/debian/)
- [Docker: packet filtering and firewalls](https://docs.docker.com/engine/network/packet-filtering-firewalls/)
- [Immich: requirements](https://docs.immich.app/docs/installation/requirements)
- [Uptime Kuma: README](https://github.com/louislam/uptime-kuma)
- [Tailscale: free plans](https://tailscale.com/docs/account/manage-plans/free-plans-discounts)
- [Starry Hope: mini PC and Raspberry Pi prices](https://www.starryhope.com/minipcs/dram-price-spike-mini-pc-raspberry-pi-2026/)
- [ComputingForGeeks: mini PC prices](https://computingforgeeks.com/mini-pc-prices/)
- [Northflank: Hetzner price changes](https://northflank.com/blog/hetzner-cloud-server-price-increases)
- [WunderTech: Plex alternatives](https://www.wundertech.net/what-are-the-best-plex-alternatives/)

**Security and networking**

- [WireGuard: formal verification](https://www.wireguard.com/formal-verification/)
- [WireGuard: verification paper (draft)](https://www.wireguard.com/papers/wireguard-formal-verification.pdf)
- [OWASP: Docker Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html)
- [Docker: networking in Compose](https://docs.docker.com/compose/how-tos/networking/)
- [Tailscale: access policy examples](https://tailscale.com/docs/reference/examples/acls)
- [Restic: rest-server](https://github.com/restic/rest-server)

**Windows and virtual machines**

- [Microsoft: WSL networking](https://learn.microsoft.com/en-us/windows/wsl/networking)
- [Microsoft: WSL disk space](https://learn.microsoft.com/en-us/windows/wsl/disk-space)
- [Microsoft: OpenSSH for Windows](https://learn.microsoft.com/windows-server/administration/openssh/openssh_install_firstuse)
- [Microsoft: Hyper-V requirements](https://learn.microsoft.com/en-us/virtualization/hyper-v-on-windows/reference/hyper-v-requirements)
- [Microsoft: Hyper-V virtual switches](https://learn.microsoft.com/en-us/virtualization/hyper-v-on-windows/quick-start/connect-to-network)
- [Proxmox: requirements](https://www.proxmox.com/en/proxmox-virtual-environment/requirements)
