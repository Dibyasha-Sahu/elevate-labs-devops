\# Task 04: Build a Version-Controlled DevOps Project with Git



\## Objective



Manage a DevOps project using Git best practices, including branching, commits, pull requests, merging, tags, and documentation.



\## Tools \& Technologies



\- Git

\- GitHub

\- Windows CMD

\- Markdown



\## Git Branching Strategy



This task uses three branches to organize development:



| Branch | Purpose |

|---|---|

| `main` | Stable project branch |

| `dev` | Development and integration branch |

| `feature/task-04-git-workflow` | Task 04 implementation branch |



\## Implementation Steps



\### 1. Repository Initialization



Used the existing GitHub repository:



https://github.com/Dibyasha-Sahu/elevate-labs-devops



\### 2. Branch Creation



Created the development branch:



```bash

git checkout -b dev

```



Created the feature branch:



```bash

git checkout -b feature/task-04-git-workflow

```



\### 3. Version Control



Used Git to track project changes, create commits, and maintain separate development branches.



\### 4. Pull Request Workflow



The feature branch will be pushed to GitHub, followed by a pull request into `dev`. After reviewing and merging the development changes, a pull request will be created from `dev` into `main`.



\### 5. Git Tags



A version tag will be created to identify the completed Task 04 milestone.



\### 6. Git Ignore



Used `.gitignore` to prevent unnecessary files, temporary files, and Terraform state files from being included in version control.



\## Key Git Commands



```bash

git status

git branch

git checkout -b branch-name

git add .

git commit -m "commit message"

git push origin branch-name

git merge branch-name

git tag -a v1.0 -m "Task 04 completed"

git stash

git log --oneline

```



\## Learning Outcomes



\- Understanding Git and GitHub workflows.

\- Creating and managing multiple branches.

\- Tracking changes using Git commits.

\- Working with feature branches.

\- Creating and merging pull requests.

\- Understanding merge conflicts and their resolution.

\- Creating and managing Git tags.

\- Using `.gitignore` effectively.

\- Maintaining project documentation using Markdown.



\## Final Outcome



Successfully practised Git branching, version control, repository management, pull request workflows, and project documentation as part of the Elevate Labs DevOps Internship.



\*\*Task Status:\*\* In Progress

