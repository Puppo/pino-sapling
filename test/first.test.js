'use strict'

const path = require('node:path')
const spawn = require('node:child_process').spawn
const { test } = require('node:test')
const pump = require('pump')
const writeStream = require('flush-write-stream')

test('transport parses JSON', async function (t) {
  t.plan(2)
  const output = []
  const child = spawn(process.execPath, [path.join(__dirname, 'fixtures', 'echo.js')])
  const transport = spawn(process.execPath, [path.join(__dirname, '..', 'index.js')])
  const captureStream = writeStream(function (chunk, enc, cb) {
    output.push(chunk.toString())
    child.kill()
    cb()
  })

  pump(child.stdout, transport.stdin, function (err) {
    if (err) return t.assert.throws(err)
  })
  await new Promise((resolve) => {
    pump(transport.stdout, captureStream, function (err) {
      if (err) return t.assert.throws(err)
      t.assert.strictEqual(output.length > 0, true)
      t.assert.strictEqual(output[0], 'bar\n')
      resolve()
    })
  })
})
