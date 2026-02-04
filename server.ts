import { WebSocketServer } from 'ws'

const wss = new WebSocketServer({ port: 8080 })

// WSS States:
// wss.CONNECTING 0
// wss.OPEN 1 (only state to send/receive messages)
// wss.CLOSING 2
// wss.CLOSED 3 

// Connection Event
wss.on('connection', (socket, request) => {
    const clientIP = request.socket.remoteAddress

    // Message Event
    socket.on('message', (rawData) => {
        const message = rawData.toString()
        console.log(`Received message: ${message}`)

        // Echo the received message back to the client
        wss.clients.forEach((client) => {
          if (client.readyState === client.OPEN) {
            client.send(`Server Broadcast: ${message}`)
          }
        })
    })

    socket.on('error', (error) => {
        console.error(`WebSocket error: ${error}, IP: ${clientIP}`)
    }) 

    socket.on('close', (code, reason) => {
        console.log(`WebSocket closed: ${code} - ${reason.toString()}`)
    })
})

console.log('WebSocket server is running on ws://localhost:8080')