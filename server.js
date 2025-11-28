const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Serve static files from current directory

// Health check endpoint for monitoring
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});


// Chat Endpoint
app.post('/api/chat', (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }

    const botResponse = getBotResponse(message);

    // Simulate network delay
    setTimeout(() => {
        res.json({ response: botResponse });
    }, 500 + Math.random() * 1000);
});

// Bot Logic (Moved from frontend)
function getBotResponse(input) {
    const lowerInput = input.toLowerCase();

    if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('hey')) {
        return "Hello there! How can I assist you today? (from server)";
    } else if (lowerInput.includes('help') || lowerInput.includes('support')) {
        return "I'm here to help! Could you please provide more details about the issue you're facing?";
    } else if (lowerInput.includes('price') || lowerInput.includes('cost')) {
        return "Our pricing plans are flexible. You can check them out on our pricing page, or I can give you a quick summary.";
    } else if (lowerInput.includes('thank')) {
        return "You're welcome! Let me know if you need anything else.";
    } else if (lowerInput.includes('bye')) {
        return "Goodbye! Have a wonderful day! 👋";
    } else {
        const defaultResponses = [
            "That's interesting! Tell me more.",
            "I see. How can I help with that?",
            "Could you clarify what you mean?",
            "I'm still learning, but I'm doing my best to understand!",
            "Let me check on that for you."
        ];
        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }
}

const db = require('./database');

// Register Endpoint
app.post('/api/register', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    }

    try {
        const user = await db.createUser(username, password);
        res.status(201).json({ message: 'User created successfully', user });
    } catch (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
            res.status(409).json({ error: 'Username already exists' });
        } else {
            res.status(500).json({ error: 'Error creating user' });
        }
    }
});

// Login Endpoint
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    }

    try {
        const user = await db.getUserByUsername(username);
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const isValid = await db.verifyPassword(password, user.password_hash);
        if (!isValid) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        res.json({ message: 'Login successful', username: user.username });
    } catch (err) {
        res.status(500).json({ error: 'Error logging in' });
    }
});

app.listen(port, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${port}`);
});
