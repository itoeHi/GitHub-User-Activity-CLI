//2026/1/6
// Creater: YiLinDai
// Address: 
// Language: Javascript
// Version: Node.js (v20.12.2)
// GitHub: https://github.com/itoeHi/GitHub-User-Activity-CLI.git
// Notice: ALL this project is one of the practice project from roadmap: https://roadmap.sh/projects/github-user-activity




/**
 * GitHub Activity CLI
 * Fetch and display GitHub user activity for a given username.
 * 
 * Usage: node github-activity.js <username>
 */



/**
 * Fetch GitHub events for a specifiec user
 * @param {string} username - GitHub username
 * @returns {Promise<Array>} - Array of GitHub events
 */
async function fetchGitHubEvents(username) {
    const apiUrl = `https://api.github.com/users/${encodeURIComponent(username)}/events`;

    try {
        const response = await fetch(apiUrl, {
            headers: {
                'Accept': 'application/vnd.github+json',
                'User-Agent': 'GitHub-Activity-CLI'
            }
        });

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error(`User "${username}" not found on GitHub.`);
            } else if (response.status === 403) {
                // Check for rate limit headers
                const rateLimitRemaining = response.headers.get('X-RateLimit-Remaining');
                const rateLimitReset = response.headers.get('X-RateLimit-Reset');

                if (rateLimitRemaining === '0') {
                    const resetTime = new Date(rateLimitReset * 1000);
                    throw new Error(`GitHub API rate limit exceeded. Reset at ${resetTime.toLocaleString()}.`);
                }
                throw new Error(`GitHub API returned status ${response.status}: ${response.statusText}`);  
            } else {
                throw new Error(`GitHub API returned status ${response.status}: ${response.statusText}`);
            }
        }

        const events = await response.json();
        return events;

    } catch (error) {
        if (error.name.includes('fetch')) {
            throw new Error('Network error: Unable to connect to GitHub API. Please check your internet connection.');
        }
        throw error;
    }
}



/**
 * Formats and displays GitHub events in a readable way
 * @param {Array} events - Array of GitHub events
 * @param {string} username - GitHub username
 */
function displayEvents(events, username) {
    if (!events || events.length === 0) {
        console.log(`No recent activity found for user "${username}".`);
        return;
    }

    console.log(`Recent activity for GitHub user "${username}":`);
    console.log('='.repeat(50));

    let displayedCount = 0;
    const maxEventsToShow = 30; // Limit to 10 events for readability

    for (const event of events) {
        if (displayedCount >= maxEventsToShow) break;

        const eventMessage = formatEvent(event);
        if (eventMessage) {
            console.log(`- ${eventMessage}`);
            displayedCount++;
        }
    }

    if (displayedCount === 0) {
        console.log('No displayable events found in the recent activity.');
    }
}



/**
 * Formats a GitHub event into a human-readable string
 * * @param {Object} event - GitHub event object
 * * @returns {string} - Formatted event string or null if event type not handled
 */
function formatEvent(event) {
    const {type, repo, created_at, payload} = event;
    const repoName = repo ? repo.name : 'unknown repository';
    const date = new Date(created_at).toLocaleString();

    switch (type) {
        case 'CommitCommentEvent':
            console.log('Processing CommitCommentEvent');            // Test ---------------------------------------------->!
            return `Commented on a commit in ${repoName} on ${date}`;

        case 'CreateEvent':
            console.log('Processing CreateEvent');            // Test ---------------------------------------------->!
            const refType = payload.ref_type || 'resource';
            const refName = payload.ref || 'unknown';
            const createDescription = refName ?
                `Created ${refType} "${refName}" in ${repoName}` :
                `Created ${refType} in ${repoName}`;
            return `${createDescription} on ${date}`;

        case 'DeleteEvent':
            console.log('Processing DeleteEvent');            // Test ---------------------------------------------->!
            const delRefType = payload.ref_type || 'resource';
            const delRefName = payload.ref || 'unknown';
            return `Deleted ${delRefType} "${delRefName}" in ${repoName} on ${date}`;
    
        case 'DiscussionEvent':
            console.log('Processing DiscussionEvent');            // Test ---------------------------------------------->!
            const discussionAction = payload.action || 'interacted with';
            const discussionNumber = payload.discussion ? payload.discussion.number : 'unknown';
            return `${discussionAction.charAt(0).toUpperCase() + discussionAction.slice(1)} discussion #${discussionNumber} in ${repoName} on ${date}`;    

        case 'ForkEvent':
            console.log('Processing ForkEvent');            // Test ---------------------------------------------->!
            return `Forked ${repoName} on ${date}`;

        case 'GollumEvent':
            console.log('Processing GollumEvent');            // Test ---------------------------------------------->!
            const pageCount = payload.pages ? payload.pages.length : 0;
            const pageWord = pageCount === 1 ? 'wiki page' : 'wiki pages';
            return `Updated ${pageCount} ${pageWord} in ${repoName} on ${date}`;

        case 'IssueCommentEvent':
            console.log('Processing IssueCommentEvent');            // Test ---------------------------------------------->!
            const commentAction = payload.action || 'commented on';
            const issueNum = payload.issue ? payload.issue.number : 'unknown';
            return `${commentAction.charAt(0).toUpperCase() + commentAction.slice(1)} issue #${issueNum} in ${repoName} on ${date}`;

        case 'IssuesEvent':
            console.log('Processing IssuesEvent');            // Test ---------------------------------------------->!
            const issueAction = payload.action || 'interacted with';
            const issueNumber = payload.issue ? payload.issue.number : 'unknown';
            return `${issueAction.charAt(0).toUpperCase() + issueAction.slice(1)} issue #${issueNumber} in ${repoName} on ${date}`;

        case 'MemberEvent':
            console.log('Processing MemberEvent');            // Test ---------------------------------------------->!
            const memberAction = payload.action || 'modified';
            return `${memberAction.charAt(0).toUpperCase() + memberAction.slice(1)} a member in ${repoName} on ${date}`;

        case 'PublicEvent':
            console.log('Processing PublicEvent');            // Test ---------------------------------------------->!
            return `Made repository ${repoName} public on ${date}`;

        case 'PullRequestEvent':
            console.log('Processing PullRequestEvent');            // Test ---------------------------------------------->!
            const prAction = payload.action || 'interacted with';
            const prNumber = payload.number || 'unknown';
            return `${prAction.charAt(0).toUpperCase() + prAction.slice(1)} pull request #${prNumber} in ${repoName} on ${date}`;

        case 'PullRequestReviewEvent':
            console.log('Processing PullRequestReviewEvent');            // Test ---------------------------------------------->!
            const reviewAction = payload.action || 'reviewed';
            const prNum = payload.pull_request ? payload.pull_request.number : 'unknown';
            return `${reviewAction.charAt(0).toUpperCase() + reviewAction.slice(1)} pull request #${prNum} in ${repoName} on ${date}`;

        case 'PullRequestReviewCommentEvent':
            console.log('Processing PullRequestReviewCommentEvent');            // Test ---------------------------------------------->!
            const reviewCommentAction = payload.action || 'commented on';
            const prNumberComment = payload.pull_request ? payload.pull_request.number : 'unknown';
            return `${reviewCommentAction.charAt(0).toUpperCase() + reviewCommentAction.slice(1)} pull request #${prNumberComment} in ${repoName} on ${date}`;

        case 'PushEvent':
            console.log('Processing PushEvent');            // Test ---------------------------------------------->!
            const commitCount = payload.commits ? payload.commits.length : 0;
            const commitWord = commitCount === 1 ? 'commit' : 'commits';
            const branch = payload.ref ? payload.ref.replace('refs/heads/', '') : 'unknown branch';
            return `Pushed ${commitCount} ${commitWord} to ${branch} in ${repoName} on ${date}`;
        
        case 'ReleaseEvent':
            console.log('Processing ReleaseEvent');            // Test ---------------------------------------------->!
            const releaseAction = payload.action || 'released';
            const releaseName = payload.release ? payload.release.name || payload.release.tag_name : 'unknown';
            return `${releaseAction.charAt(0).toUpperCase() + releaseAction.slice(1)} release "${releaseName}" in ${repoName} on ${date}`;

        case 'WatchEvent':
            console.log('Processing WatchEvent');            // Test ---------------------------------------------->!
            return `Starred ${repoName} on ${date}`;

        
        default:
            // For unhandled event types, show basic info
            console.log(`Unhandled event type: ${type}`);
            return null;
    }
}


// Main function to run the CLI
async function main() {
    try {
        // Get the username from command line arguments
        const username = process.argv[2];

        if (!username) {
            console.error('Error: Please provide a GitHub username.');
            console.error('Usage: node github-activity.js <username>');
            process.exit(1);
        }

        console.log(`Fetching activity for GitHub user: ${username}`);

        // Fetch user activity from GitHub API
        const events = await fetchGitHubEvents(username);

        //Display events in a readable format
        displayEvents(events, username

        );
    } catch (error) {
        console.error('An error occurred in Main:', error.message);
        process.exit(1);
    }
}


// Run the main function
main();