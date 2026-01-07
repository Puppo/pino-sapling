'use strict'

const split = require('split2')
const pump = require('pump')
const through = require('through2')

const internals = {
  transport: function (chunk, enc, cb) {
    // do whatever you want here!
    const keys = Object.keys(chunk)
    console.log(chunk[keys[0]])
    cb()
  }
}

if (require.main === module) {
  const myTransport = through.obj(internals.transport)
  pump(process.stdin, split(JSON.parse), myTransport)
}

module.exports.internals = internals
