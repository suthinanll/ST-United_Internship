# Scrum Summary

> Week 1 – Agile/Scrum & Git
> ST United IT Internship (CWIE × FPT Global Internship Program)
> Source: DevPlus Learn – Agile Scrum course (GI1126)

---

## 1. What is Scrum?

**Scrum** is a lightweight **Agile framework**. Teams use it to deliver value in short, fixed-length cycles called **Sprints**. It is based on **empiricism**: decisions come from what is observed and experienced, not from assumptions.

**Quick structure: 3 – 5 – 3**

- **3** Accountabilities (roles)
- **5** Events
- **3** Artifacts

Scrum also has **3 Pillars** and **5 Values**.

---

## 2. Scrum Team: 3 Accountabilities

The team is small (typically **10 people or fewer**), **self-managing**, and **cross-functional**: it has every skill needed to create value each Sprint.

| Role | Responsibilities | Focus |
|---|---|---|
| **Product Owner (PO)** | Defines the Product Goal. Creates, orders, and communicates the Product Backlog. One person, accountable for maximising product value. | **What** to build and **why** |
| **Scrum Master (SM)** | A servant-leader who coaches the team, removes impediments, facilitates events, and promotes Scrum and continuous improvement. **Not** a project manager. | **Helping** the team work effectively |
| **Developers** | Plan the Sprint (Sprint Backlog), keep quality to the Definition of Done, adapt the plan daily, and hold each other accountable. Includes everyone who builds the increment: programmers, testers, designers. | **How** to build it |

---

## 3. Scrum Events: 5 Events

| Event | When | Timebox | Purpose |
|---|---|---|---|
| **Sprint** | Container for all other events | **≤ 1 month** (usually 2–4 weeks) | Turn ideas into a usable Increment |
| **Sprint Planning** | Start of the Sprint | ≤ 8 hours for a 1-month Sprint | Answer: **Why** is this Sprint valuable (Sprint Goal)? **What** can be done? **How** will it be done (tasks of 1 day or less)? |
| **Daily Scrum** | Every day, same time and place | **15 minutes** | Developers inspect progress toward the Sprint Goal: What did I do yesterday? What will I do today? Any impediments? |
| **Sprint Review** | End of the Sprint | ≤ 4 hours for a 1-month Sprint | Demo the Increment to stakeholders, collect feedback, and adjust the Product Backlog. A working session, not just a presentation. |
| **Sprint Retrospective** | Concludes the Sprint | ≤ 3 hours for a 1-month Sprint (often ~90 minutes) | Blameless reflection: What went well? What didn't? What will we improve next Sprint? |

> ⚠️ Daily Scrum is **not a status meeting** for a manager. It is a planning meeting for the Developers.

---

## 4. Scrum Artifacts: 3 Artifacts + Commitments

Each artifact has a **commitment** that gives it focus and makes progress measurable.

| Artifact | Description | Owner | Commitment |
|---|---|---|---|
| **Product Backlog** | An ordered list of everything needed to improve the product | Product Owner | **Product Goal**: the long-term objective of the product |
| **Sprint Backlog** | The Sprint Goal, the selected backlog items, and the plan to deliver them | Developers | **Sprint Goal**: the single objective for the Sprint |
| **Increment** | A usable, working step toward the Product Goal | Scrum Team | **Definition of Done (DoD)**: the quality standard that work must meet to be "Done" |

**Example Definition of Done:**

- [ ] Code reviewed and merged
- [ ] All test cases executed and passed
- [ ] No open Critical or High bugs
- [ ] Acceptance criteria met
- [ ] Documentation updated

---

## 5. The 3 Pillars of Empiricism

| Pillar | Meaning |
|---|---|
| **Transparency** | The process and the work are visible to everyone who does the work and everyone who receives it |
| **Inspection** | Artifacts and progress are inspected frequently to find problems early |
| **Adaptation** | When something drifts off course, the process or the product is adjusted as soon as possible |

Transparency enables Inspection. Inspection enables Adaptation. Each Scrum event is an opportunity to **inspect and adapt**.

---

## 6. The 5 Scrum Values

| Value | In practice |
|---|---|
| **Commitment** | Commit to the team's goals and support each other |
| **Focus** | Focus on the work of the Sprint |
| **Openness** | Be open about the work and the challenges |
| **Respect** | Respect each other as capable, independent people |
| **Courage** | Have the courage to do the right thing and work on tough problems |

---

## 7. Scrum Workflow

```
 Product Backlog        PO writes and prioritises User Stories
        │
        ▼
 Release Backlog        Stories grouped for a release
        │
        ▼
 Sprint Planning ──►    Sprint Backlog (stories broken into tasks)
        │
        ▼
 Sprint (2–4 weeks)     Development + Daily Scrum, tracked on a Task Board
        │               (To Do → In Progress → Testing → Done)
        ▼
 Testing & Sprint Review    Demo the Increment, collect feedback
        │
        ▼
 Sprint Retrospective   Improve the process, update Velocity
        │
        └──────────────► Next Sprint 🔁
```

---

## 8. Key Takeaways

- Scrum = **3 roles, 5 events, 3 artifacts**, built on **3 pillars** and **5 values**.
- Work is delivered in short Sprints, and each one produces a **usable Increment**.
- The **Product Owner** decides *what*, the **Developers** decide *how*, and the **Scrum Master** helps everyone work better.
- **Definition of Done** keeps the quality of every Increment consistent.
- Continuous **inspection and adaptation** drives improvement.

---

### References

- DevPlus Learn – Agile Scrum course (GI1126)
- The Scrum Guide (2020) – https://scrumguides.org
- See also: [agile-summary.md](agile-summary.md)
