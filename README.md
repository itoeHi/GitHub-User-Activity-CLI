# GitHub-User-Activity-CLI

## Intro

This is backend pratice project. Detail Please visit Roadmap.
https://roadmap.sh/projects/github-user-activity

## Menu structure

- [Intro](#Intro)
- [Setup](#Setup)
- [Project](#Project)
- [Usage](#Usage)
- [Contribute](#Contribute)
- [Lisence](#Lisence)

## Setup
https://nodejs.org/zh-cn/download
Use cmd command to check if Node.js is installed:
node --version 

## Project

Build a simple command line interface (CLI) to fetch the recent activity of a GitHub user and display(max 30 events of input user activities recently) it in the terminal.

### Requirements
The application should run from the command line, accept the GitHub username as an argument, fetch the user's recent activity using the GitHub API, and display it in the terminal. The user should be able to:
+ Provide the GitHub username as an argument when running the CLI.
```bash
node github-activity <username>
```
+ Fetch the recent activity of the specified GitHub user using the GitHub API. You can use the following endpoint to fetch the user's activity:
```javascript
# https://api.github.com/users/<username>/events
# Example: https://api.github.com/users/kamranahmedse/events
```
+ Display the fetched activity in the terminal.
```javascript
Output:
- Pushed 3 commits to kamranahmedse/developer-roadmap
- Opened a new issue in kamranahmedse/developer-roadmap
- Starred kamranahmedse/developer-roadmap
- ...
```
+ Learn more about the [GitHub API](https://docs.github.com/en/rest/activity/events?apiVersion=2022-11-28) here.

## Usage
Terminal Example: (if use node directly, add "node" at front)
```
node github-activity.js kamranahmedse
```

## Contribute
yilinDai (GitHub name: itoeHi, email:daiyilin1425251132@qq.com)

## Lisence
MIT lisence
