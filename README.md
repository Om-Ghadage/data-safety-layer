# UDSL — Universal Data Safety Layer

### A Data Protection and Recovery Layer for Modern Infrastructure

UDSL (Universal Data Safety Layer) is a crash-recovery and data persistence engine designed to help applications protect their state, recover after unexpected failures, and maintain a history of data changes.

It uses **Write-Ahead Logging (WAL), Snapshot Storage, Checkpointing, and State Recovery** to restore application data after server restarts and crashes.

Our long-term vision is to build a universal data safety layer that can help protect workloads across servers, cloud infrastructure, and data centers.

---

## The Problem

Modern data centers operate thousands of servers and process enormous amounts of application data.

Unexpected failures can happen because of:

- Server crashes
- Sudden power failures
- Unexpected system shutdowns
- Application failures
- Hardware problems
- Storage failures
- Infrastructure outages

When failures occur, applications may lose unsaved state or require lengthy recovery procedures.

Traditional storage and database systems provide important durability and recovery mechanisms, but application-level state recovery, replication, and disaster recovery still require careful engineering.

**UDSL aims to provide an additional recovery layer to address these challenges.**

---

## Our Solution

UDSL combines several data protection mechanisms:

| Component | Purpose |
|---|---|
| Write-Ahead Log (WAL) | Records changes before applying them to the recovered state |
| Snapshot Storage | Stores previously persisted application state |
| Checkpointing | Tracks persistence progress |
| Recovery Engine | Reconstructs state using snapshots and subsequent events |
| Audit Logging | Maintains a history of recorded changes |

The objective is to reduce recovery work and help applications restore their previous state after unexpected failures.

---

## How UDSL Works

### 1. Normal Operation

When an application sends an update, UDSL records the event in its Write-Ahead Log.

```text
Application
     |
     v
  UDSL SDK
     |
     v
 UDSL Server
     |
     v
 Write-Ahead Log
     |
     v
 Update Application State
```

### 2. Snapshot Creation

UDSL periodically persists application state into snapshots.

```text
Application Updates
        |
        v
    WAL Events
        |
        v
   Checkpoint
        |
        v
  Snapshot Storage
```

### 3. Server Crash

If the server unexpectedly stops, its in-memory state may be lost.

UDSL can reconstruct persisted state using its recovery mechanism.

### 4. Recovery Process

```text
       Server Restart
             |
             v
      Load Snapshot
             |
             v
      Read WAL Events
             |
             v
       Replay Updates
             |
             v
      Reconstruct State
             |
             v
       Application Ready
```

---

## Using UDSL in Data Centers

UDSL is designed to explore an additional layer of protection for applications running on data-center infrastructure.

### 1. Application State Recovery

Applications can use UDSL to persist and recover state such as:

- User sessions
- Transaction workflows
- Application configurations
- Order processing states
- Background job progress
- AI agent execution states

### 2. Server Crash Recovery

When an application server crashes, UDSL can reconstruct its previously persisted state from snapshots and WAL events.

### 3. Audit and Change History

WAL events can provide a record of application changes.

For example:

```text
10:00 - Order Created
10:01 - Payment Processed
10:02 - Order Updated
10:03 - Delivery Initiated
```

This can help developers investigate application failures and understand previous state changes.

### 4. Distributed Infrastructure — Future Direction

Our long-term objective is to extend UDSL beyond a single server.

Proposed architecture:

```text
              APPLICATION
                   |
                   v
                  UDSL
                   |
             WAL + Snapshot
                   |
          Replication Layer
                   |
          +--------+--------+
          |        |        |
          v        v        v
       Server A Server B Server C
          |        |        |
          +--------+--------+
                   |
                   v
           Remote Backup
             Storage
```

If one server becomes unavailable, another server could potentially recover the replicated application state.

**Note:** Distributed replication, automatic failover, and remote disaster recovery are future development goals, not capabilities currently guaranteed by the prototype.

---

## Architecture

```text
             APPLICATION
                  |
                  v
              UDSL SDK
                  |
                  v
             UDSL SERVER
                  |
       +----------+----------+
       |          |          |
       v          v          v
      WAL      Snapshot  Checkpoint
      Log       Store      Store
       |          |          |
       +----------+----------+
                  |
                  v
           RECOVERY ENGINE
                  |
                  v
           RESTORED STATE
```

---

## Technology Stack

- Node.js
- TypeScript
- Docker
- Write-Ahead Logging
- JSON-based Snapshot Storage
- Checkpointing
- npm SDK

---

## Installation

### Prerequisites

- Node.js
- Docker Desktop
- npm

### Step 1: Install the SDK

```bash
npm install udsl-sdk
```

### Step 2: Start the UDSL Server

```bash
npx udsl-sdk start
```

The CLI downloads the published Docker image and starts the UDSL server.

Docker image:

```text
omghadage/udsl-server:latest
```

Server address:

```text
http://localhost:3001
```

### Step 3: Use UDSL in Your Application

```javascript
const { UDSL } = require("udsl-sdk");

UDSL.init({
    baseUrl: "http://localhost:3001",
    apiKey: "YOUR_API_KEY"
});

async function main() {

    await UDSL.save("companyA:user1", {
        name: "Om",
        age: 22
    });

    const result = await UDSL.get("companyA:user1");

    console.log(result);
}

main();
```

---

## Docker Usage

Pull the UDSL server image:

```bash
docker pull omghadage/udsl-server:latest
```

Run the server:

```bash
docker run -d \
  -p 3001:3001 \
  --name udsl-server \
  omghadage/udsl-server:latest
```

Check server logs:

```bash
docker logs -f udsl-server
```

Stop the server:

```bash
docker stop udsl-server
```

Restart the server:

```bash
docker start udsl-server
```

---

## Potential Use Cases

| Industry | Potential Application |
|---|---|
| Cloud Computing | Application state recovery |
| Data Centers | Recovery of persisted application state |
| Banking | Transaction workflow recovery |
| E-commerce | Order and checkout state recovery |
| AI Infrastructure | AI agent execution-state persistence |
| Enterprise Software | Workflow and application recovery |
| SaaS Platforms | User and application state persistence |
| Distributed Systems | Future replicated state recovery |

---

## Important Limitations

UDSL is currently an evolving prototype.

The current implementation should not be treated as a complete replacement for databases, enterprise backup systems, or disaster-recovery infrastructure.

In particular:

- WAL and snapshot persistence currently operate within the server's storage environment.
- Disk or complete machine failure requires independent backups.
- Distributed replication is not yet implemented.
- Automatic cross-server failover is not yet implemented.
- Production durability requires additional testing of disk flushing, atomic writes, corruption handling, and recovery consistency.
- Production deployments require secure API-key management, authentication, authorization, monitoring, and access controls.

For critical workloads, use UDSL alongside a properly configured database, backups, and replication infrastructure.

---

## Future Roadmap

Our goal is to evolve UDSL into a more comprehensive data protection and recovery platform.

### Phase 1 — Core Recovery Engine
- [x] WAL-based event recording
- [x] Snapshot storage
- [x] Checkpoint mechanism
- [x] State recovery engine
- [x] Docker image
- [x] npm SDK

### Phase 2 — Reliability Improvements
- [ ] Atomic snapshot writes
- [ ] WAL corruption detection
- [ ] Recovery consistency verification
- [ ] Configurable checkpoint intervals
- [ ] Automated recovery testing
- [ ] Persistent Docker volumes

### Phase 3 — Distributed Recovery
- [ ] Multi-node replication
- [ ] Remote WAL replication
- [ ] Cross-server snapshot synchronization
- [ ] Automatic failover
- [ ] Distributed recovery coordination

### Phase 4 — Data Center Integration
- [ ] Cloud storage integration
- [ ] Remote disaster recovery
- [ ] Multi-region recovery
- [ ] Infrastructure monitoring
- [ ] Recovery orchestration
- [ ] Enterprise deployment support

---

## Project Vision

We envision UDSL becoming a universal data safety layer that works alongside existing application and storage infrastructure.

Our ambition is to make application recovery more accessible, reliable, and efficient across modern computing environments.

**Write safely. Recover intelligently. Protect application state.**

---

## Author

**Om Ghadage**

Project: Universal Data Safety Layer (UDSL)

Docker Hub: https://hub.docker.com/r/omghadage/udsl-server

npm: https://www.npmjs.com/package/udsl-sdk

## License

MIT License (subject to the project's actual published license).
