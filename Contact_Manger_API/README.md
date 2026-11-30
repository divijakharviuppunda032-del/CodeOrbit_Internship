# Contact Management REST API

A simple REST API built with Node.js and Express. Contacts are stored in an in-memory array.

## Setup
1. `npm install express`
2. `node server.js`
3. Server runs at http://localhost:3000

## Endpoints
| Method | URL | Description |
|--------|-----|-------------|
| GET | /contacts | View all contacts |
| POST | /contacts | Add a contact |
| PUT | /contacts/:id | Update a contact |
| DELETE | /contacts/:id | Delete a contact |

## Example body (POST / PUT)
{"name": "Divija", "phone": "9876543210", "email": "divija@gmail.com"}

Tested with Thunder Client.