// listUploads.js
const { exec } = require('node:child_process');

exec('storacha ls --shards', (error, stdout, stderr) => {
    if (error) {
        console.error(`Error executing command: ${error.message}`);
        return;
    }
    if (stderr) {
        console.error(`CLI error: ${stderr}`);
        return;
    }
    console.log("CAR CIDs from Storacha CLI:");
    console.log(stdout);
});
