// listUploadsClean.js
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

    // Split output into lines
    const lines = stdout.split('\n');

    // Filter only the lines that start with 'bafy' (top-level CIDs)
    const carCIDs = lines.filter(line => line.startsWith('bafy'));

    if (carCIDs.length === 0) {
        console.log("No CAR CIDs found.");
        return;
    }

    console.log("Top-level CAR CIDs:");
    carCIDs.forEach((cid, index) => {
        console.log(`${index + 1}. ${cid}`);
    });
});
