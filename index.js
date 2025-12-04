const request = require('request');
const uuid = require('node-uuid');
const colors = require('colors');
const _ = require('lodash');
const moment = require('moment');

console.log(colors.green('Node.js Dependency Scanner Test Repository'));
console.log('Generated UUID:', uuid.v4());
console.log('Current time:', moment().format('YYYY-MM-DD HH:mm:ss'));

const sampleData = [1, 2, 3, 4, 5];
console.log('Lodash chunk:', _.chunk(sampleData, 2));

// Example using deprecated 'request' package
request('https://api.github.com/users/github', { json: true }, (err, res, body) => {
  if (err) {
    console.log(colors.red('Error:', err.message));
    return;
  }
  console.log(colors.blue('GitHub API response received'));
});
