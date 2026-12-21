# NetScope

**GitHub Repository:** [`kassiis/netscope`](https://github.com/kassiis/netscope)  
**Source code:** [Public repository](https://github.com/kassiis/netscope)  
**Project Category:** Networking & Cybersecurity  
**Development Status:** Active / Tested CLI Utility  

---

## 1. Overview

**NetScope** is a lightweight, concurrent network discovery and TCP port scanning utility written in Go. It uses a bounded worker-pool architecture with `context.Context` cancellation, non-privileged TCP reachability probing, service identification, safe banner collection, and structured reporting in JSON, CSV, and TXT formats.

---

## 2. Key Capabilities

- **Concurrent TCP Port Scanning:** Bounded worker-pool execution with configurable concurrency and per-connection timeouts.
- **Scan Profiles:**
  - `quick`: Probes high-priority infrastructure ports (SSH, HTTP, HTTPS, SMB, RDP, MySQL, PostgreSQL, Redis, etc.).
  - `full`: Comprehensive scan across TCP ports `1-1024`.
  - `custom`: Flexible port specification supporting lists and ranges (e.g., `22,80,443,8000-8080`).
- **Host Discovery:**
  - Supports single IPv4 addresses, CIDR subnets (e.g., `192.168.1.0/24`), and IP ranges (e.g., `192.168.1.1-192.168.1.50`).
  - Non-privileged TCP reachability probing, reverse DNS resolution, and local ARP cache MAC lookup.
- **Service Identification & Safe Banner Collection:** Maps well-known TCP ports to service names/descriptions and performs non-intrusive banner grabbing with sanitization.
- **Structured Reporting:** Exports scan and discovery reports to **JSON**, **CSV**, or **TXT**.
- **Graceful Cancellation:** Full `context.Context` propagation and OS signal handling (`SIGINT`, `SIGTERM`).

---

## 3. Technologies Used

- **Language:** Go (1.22+, built and tested with Go 1.26)
- **Architecture:** Modular `cmd/netscope` entrypoint and `internal/` packages (`cli`, `config`, `discovery`, `reporting`, `scanner`, `services`)
- **Testing & CI:** Unit and integration tests (`go test -v ./...`), static analysis (`go vet ./...`), and GitHub Actions CI workflow

---

[← Return to Project Portfolio](../README.md)
