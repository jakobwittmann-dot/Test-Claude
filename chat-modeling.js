// Chat & Process Modeling JavaScript

// ===== CHAT FUNCTIONALITY =====
class ChatManager {
    constructor() {
        this.messagesContainer = document.getElementById('chatMessages');
        this.chatInput = document.getElementById('chatInput');
        this.sendButton = document.getElementById('sendMessage');
        this.clearButton = document.getElementById('clearChat');

        this.initializeEventListeners();
    }

    initializeEventListeners() {
        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        this.clearButton.addEventListener('click', () => this.clearChat());
    }

    sendMessage() {
        const message = this.chatInput.value.trim();
        if (!message) return;

        // Add user message
        this.addMessage(message, 'user');
        this.chatInput.value = '';

        // Simulate bot response
        setTimeout(() => {
            const botResponse = this.generateBotResponse(message);
            this.addMessage(botResponse, 'bot');
        }, 500);
    }

    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;

        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';

        const senderName = sender === 'user' ? 'Sie' : 'KI-Assistent';
        contentDiv.innerHTML = `
            <strong>${senderName}:</strong>
            <p>${this.escapeHtml(text)}</p>
        `;

        const timeDiv = document.createElement('div');
        timeDiv.className = 'message-time';
        timeDiv.textContent = this.getCurrentTime();

        messageDiv.appendChild(contentDiv);
        messageDiv.appendChild(timeDiv);

        this.messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
    }

    generateBotResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();

        // Simple pattern matching for demo purposes
        if (lowerMessage.includes('hallo') || lowerMessage.includes('hi')) {
            return 'Hallo! Wie kann ich Ihnen bei der Prozessmodellierung helfen?';
        } else if (lowerMessage.includes('prozess') || lowerMessage.includes('modell')) {
            return 'Für die Prozessmodellierung können Sie rechts im Canvas verschiedene Elemente platzieren: Start, Aufgaben, Entscheidungen und Ende. Verbinden Sie diese dann mit Pfeilen.';
        } else if (lowerMessage.includes('hilfe') || lowerMessage.includes('help')) {
            return 'Ich kann Ihnen bei folgenden Themen helfen:\n- Prozessmodellierung und BPMN\n- Erklärung von Prozesselementen\n- Best Practices für Geschäftsprozesse\n- Analyse von Prozessabläufen';
        } else if (lowerMessage.includes('bpmn')) {
            return 'BPMN (Business Process Model and Notation) ist ein Standard für die Geschäftsprozessmodellierung. Die Hauptelemente sind: Start-Events, Tasks/Aufgaben, Gateways/Entscheidungen und End-Events.';
        } else if (lowerMessage.includes('export')) {
            return 'Sie können Ihren Prozess als JSON-Datei exportieren, indem Sie auf das Speicher-Symbol (💾) in der Toolbar rechts klicken.';
        } else {
            return 'Interessante Frage! Im Kontext der Prozessmodellierung würde ich empfehlen, zunächst die Hauptaktivitäten zu identifizieren und diese dann schrittweise zu verfeinern. Verwenden Sie die Elemente rechts, um Ihren Prozess visuell darzustellen.';
        }
    }

    clearChat() {
        const firstMessage = this.messagesContainer.querySelector('.bot-message');
        this.messagesContainer.innerHTML = '';
        if (firstMessage) {
            this.messagesContainer.appendChild(firstMessage);
        }
    }

    scrollToBottom() {
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }

    getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML.replace(/\n/g, '<br>');
    }
}

// ===== PROCESS MODELING FUNCTIONALITY =====
class ProcessModeler {
    constructor() {
        this.canvas = document.getElementById('processCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.elements = [];
        this.connections = [];
        this.selectedElement = null;
        this.selectedTool = null;
        this.connectionStart = null;
        this.scale = 1;
        this.isDragging = false;
        this.draggedElement = null;
        this.dragOffset = { x: 0, y: 0 };

        this.initializeEventListeners();
        this.render();
    }

    initializeEventListeners() {
        // Element palette buttons
        document.querySelectorAll('.element-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.element-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.selectedTool = e.target.dataset.type;
                this.connectionStart = null;
            });
        });

        // Canvas events
        this.canvas.addEventListener('click', (e) => this.handleCanvasClick(e));
        this.canvas.addEventListener('mousedown', (e) => this.handleMouseDown(e));
        this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        this.canvas.addEventListener('mouseup', (e) => this.handleMouseUp(e));

        // Toolbar buttons
        document.getElementById('clearCanvas').addEventListener('click', () => this.clearCanvas());
        document.getElementById('exportProcess').addEventListener('click', () => this.exportProcess());
        document.getElementById('zoomIn').addEventListener('click', () => this.zoom(1.2));
        document.getElementById('zoomOut').addEventListener('click', () => this.zoom(0.8));
    }

    handleCanvasClick(e) {
        if (this.isDragging) return;

        const rect = this.canvas.getBoundingClientRect();
        const x = (e.clientX - rect.left) / this.scale;
        const y = (e.clientY - rect.top) / this.scale;

        if (this.selectedTool === 'connection') {
            const clickedElement = this.getElementAtPosition(x, y);
            if (clickedElement) {
                if (!this.connectionStart) {
                    this.connectionStart = clickedElement;
                } else {
                    this.connections.push({
                        from: this.connectionStart,
                        to: clickedElement
                    });
                    this.connectionStart = null;
                    this.render();
                }
            }
        } else if (this.selectedTool) {
            this.addElement(this.selectedTool, x, y);
        }
    }

    handleMouseDown(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = (e.clientX - rect.left) / this.scale;
        const y = (e.clientY - rect.top) / this.scale;

        const element = this.getElementAtPosition(x, y);
        if (element) {
            this.isDragging = true;
            this.draggedElement = element;
            this.dragOffset = {
                x: x - element.x,
                y: y - element.y
            };
        }
    }

    handleMouseMove(e) {
        if (this.isDragging && this.draggedElement) {
            const rect = this.canvas.getBoundingClientRect();
            const x = (e.clientX - rect.left) / this.scale;
            const y = (e.clientY - rect.top) / this.scale;

            this.draggedElement.x = x - this.dragOffset.x;
            this.draggedElement.y = y - this.dragOffset.y;

            this.render();
        }
    }

    handleMouseUp(e) {
        this.isDragging = false;
        this.draggedElement = null;
    }

    addElement(type, x, y) {
        const element = {
            id: Date.now(),
            type: type,
            x: x,
            y: y,
            width: 100,
            height: 60
        };

        if (type === 'decision') {
            element.width = 80;
            element.height = 80;
        } else if (type === 'start' || type === 'end') {
            element.width = 60;
            element.height = 60;
        }

        this.elements.push(element);
        this.render();
    }

    getElementAtPosition(x, y) {
        for (let i = this.elements.length - 1; i >= 0; i--) {
            const el = this.elements[i];
            if (el.type === 'decision') {
                // Diamond shape hit detection
                const centerX = el.x;
                const centerY = el.y;
                const halfWidth = el.width / 2;
                const halfHeight = el.height / 2;

                if (Math.abs(x - centerX) / halfWidth + Math.abs(y - centerY) / halfHeight <= 1) {
                    return el;
                }
            } else if (el.type === 'start' || el.type === 'end') {
                // Circle hit detection
                const dx = x - el.x;
                const dy = y - el.y;
                const radius = el.width / 2;
                if (dx * dx + dy * dy <= radius * radius) {
                    return el;
                }
            } else {
                // Rectangle hit detection
                if (x >= el.x - el.width / 2 && x <= el.x + el.width / 2 &&
                    y >= el.y - el.height / 2 && y <= el.y + el.height / 2) {
                    return el;
                }
            }
        }
        return null;
    }

    render() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.save();

        // Draw connections first
        this.connections.forEach(conn => this.drawConnection(conn));

        // Draw elements
        this.elements.forEach(el => this.drawElement(el));

        this.ctx.restore();
    }

    drawElement(element) {
        this.ctx.save();

        switch (element.type) {
            case 'start':
                this.drawCircle(element, '#4CAF50', 'Start');
                break;
            case 'end':
                this.drawCircle(element, '#F44336', 'Ende');
                break;
            case 'task':
                this.drawRectangle(element, '#2196F3', 'Aufgabe');
                break;
            case 'decision':
                this.drawDiamond(element, '#FF9800', '?');
                break;
        }

        this.ctx.restore();
    }

    drawCircle(element, color, text) {
        this.ctx.beginPath();
        this.ctx.arc(element.x, element.y, element.width / 2, 0, 2 * Math.PI);
        this.ctx.fillStyle = color;
        this.ctx.fill();
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();

        this.ctx.fillStyle = 'white';
        this.ctx.font = 'bold 14px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(text, element.x, element.y);
    }

    drawRectangle(element, color, text) {
        const x = element.x - element.width / 2;
        const y = element.y - element.height / 2;

        this.ctx.fillStyle = color;
        this.ctx.fillRect(x, y, element.width, element.height);
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x, y, element.width, element.height);

        this.ctx.fillStyle = 'white';
        this.ctx.font = 'bold 14px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(text, element.x, element.y);
    }

    drawDiamond(element, color, text) {
        this.ctx.beginPath();
        this.ctx.moveTo(element.x, element.y - element.height / 2);
        this.ctx.lineTo(element.x + element.width / 2, element.y);
        this.ctx.lineTo(element.x, element.y + element.height / 2);
        this.ctx.lineTo(element.x - element.width / 2, element.y);
        this.ctx.closePath();

        this.ctx.fillStyle = color;
        this.ctx.fill();
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();

        this.ctx.fillStyle = 'white';
        this.ctx.font = 'bold 20px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(text, element.x, element.y);
    }

    drawConnection(conn) {
        this.ctx.beginPath();
        this.ctx.moveTo(conn.from.x, conn.from.y);
        this.ctx.lineTo(conn.to.x, conn.to.y);
        this.ctx.strokeStyle = '#666';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();

        // Draw arrow
        const angle = Math.atan2(conn.to.y - conn.from.y, conn.to.x - conn.from.x);
        const arrowLength = 15;
        this.ctx.beginPath();
        this.ctx.moveTo(conn.to.x, conn.to.y);
        this.ctx.lineTo(
            conn.to.x - arrowLength * Math.cos(angle - Math.PI / 6),
            conn.to.y - arrowLength * Math.sin(angle - Math.PI / 6)
        );
        this.ctx.moveTo(conn.to.x, conn.to.y);
        this.ctx.lineTo(
            conn.to.x - arrowLength * Math.cos(angle + Math.PI / 6),
            conn.to.y - arrowLength * Math.sin(angle + Math.PI / 6)
        );
        this.ctx.strokeStyle = '#666';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
    }

    clearCanvas() {
        if (confirm('Möchten Sie wirklich alle Elemente löschen?')) {
            this.elements = [];
            this.connections = [];
            this.connectionStart = null;
            this.render();
        }
    }

    exportProcess() {
        const data = {
            elements: this.elements.map(el => ({
                id: el.id,
                type: el.type,
                x: el.x,
                y: el.y
            })),
            connections: this.connections.map(conn => ({
                from: conn.from.id,
                to: conn.to.id
            }))
        };

        const json = JSON.stringify(data, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'process-model.json';
        a.click();
        URL.revokeObjectURL(url);
    }

    zoom(factor) {
        this.scale *= factor;
        this.scale = Math.max(0.5, Math.min(2, this.scale));
        this.canvas.style.transform = `scale(${this.scale})`;
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const chatManager = new ChatManager();
    const processModeler = new ProcessModeler();
});
