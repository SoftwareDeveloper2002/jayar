const express = require('express');
const cors = require('cors');

const connectionstring = 'mongodb://localhost:27017';
const dbName = 'mydatabase';
const collectionName = 'mycollection';

export const data = [
  { id: 1, name: 'Item 1', description: 'This is item 1' },
  { id: 2, name: 'Item 2', description: 'This is item 2' },
  { id: 3, name: 'Item 3', description: 'This is item 3' },
];
