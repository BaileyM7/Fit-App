# Contributing to Fit-App

## Getting Started

1. Make sure you've been added as a collaborator on the repository
2. Clone the repo:
   ```bash
   git clone https://github.com/BaileyM7/Fit-App.git
   cd Fit-App
   ```
3. Switch to the `develop` branch:
   ```bash
   git checkout develop
   ```

## Branch Naming

All feature branches should follow this format:

```
feature/<issue-number>-short-description
```

Examples:
- `feature/FIT-1-user-authentication`
- `feature/FIT-23-workout-logging`
- `bugfix/FIT-45-fix-login-crash`

## Development Workflow

### 1. Start a New Feature

Always branch off the latest `develop`:

```bash
git checkout develop
git pull origin develop
git checkout -b feature/FIT-123-short-description
```

### 2. Make Your Changes

Work on your feature, committing as you go:

```bash
git add .
git commit -m "FIT-123 describe what you changed"
```

### 3. Push and Open a PR

When your work is ready for review:

```bash
git push -u origin feature/FIT-123-short-description
```

GitHub will output a link in the terminal to create a pull request. Click it to open your PR targeting `develop`.

### 4. Code Review

- All PRs must target the `develop` branch
- At least **1 approving review** is required before merging
- This applies to everyone, including repo admins

### 5. After Merge

Once your PR is merged, clean up your local branch:

```bash
git checkout develop
git pull origin develop
git branch -d feature/FIT-123-short-description
```

## Rules

- **Never push directly to `develop` or `main`** — always use a PR
- **Keep PRs focused** — one feature or fix per PR
- **Write clear commit messages** — prefix with the issue number (e.g., `FIT-123 add login form`)
