
const express = require('express');
const request = require('request');

const app = express();

app.get('/', (req, res) => {

    const url = 'https://jsonplaceholder.typicode.com/users/1';

    request({ url: url, json: true }, (error, response) => {

        if (error) {
            return res.send('Unable to connect');
        }

        res.json(response.body);

    });

});

app.listen(3000, () => {
    console.log('Server running on localhost:3000');
});
