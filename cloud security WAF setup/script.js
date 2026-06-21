const terminal = document.getElementById('terminal-logs');
const wafNode = document.getElementById('waf-node');

const trafficRules = {
    legit: { isAllowed: true, color: 'var(--color-legit)', name: 'Valid HTTP GET Request' },
    sqli: { isAllowed: false, color: 'var(--color-sqli)', name: 'SQL Injection Attempt (UNION SELECT)' },
    xss: { isAllowed: false, color: 'var(--color-xss)', name: 'Cross-Site Scripting (<script>alert(1)</script>)' },
    ddos: { isAllowed: false, color: 'var(--color-ddos)', name: 'Volumetric DDoS Attack Signature' }
};

function addLog(message, type) {
    const p = document.createElement('p');
    p.className = `log-${type}`;
    const timestamp = new Date().toLocaleTimeString();
    p.textContent = `[${timestamp}] ${message}`;
    terminal.appendChild(p);
    terminal.scrollTop = terminal.scrollHeight;
}

function createDot(containerId, color) {
    const container = document.getElementById(containerId);
    const dot = document.createElement('div');
    dot.className = 'dot';
    dot.style.backgroundColor = color;
    dot.style.boxShadow = `0 0 10px ${color}`;
    container.appendChild(dot);
    
    // Remove after animation finishes
    setTimeout(() => {
        if(container.contains(dot)) {
            container.removeChild(dot);
        }
    }, 1000);
}

function sendTraffic(type) {
    const rule = trafficRules[type];
    
    // Stage 1: Internet to WAF
    createDot('traffic-dots', rule.color);
    
    setTimeout(() => {
        // Arrives at WAF
        if (rule.isAllowed) {
            wafNode.className = 'node waf waf-allowed';
            addLog(`WAF Analysis: ${rule.name} - Rule Passed. Forwarding.`, 'allowed');
            
            // Stage 2: WAF to Cloud
            createDot('safe-traffic-dots', rule.color);
            
            // Cloud receives it
            setTimeout(() => {
                const cloudNode = document.getElementById('cloud-node');
                cloudNode.style.transform = 'scale(1.1)';
                setTimeout(() => cloudNode.style.transform = 'scale(1)', 200);
            }, 1000);
            
        } else {
            wafNode.className = 'node waf waf-blocked';
            addLog(`WAF ALERT: Blocked malicious payload - ${rule.name}`, 'blocked');
        }
        
        // Reset WAF glow
        setTimeout(() => {
            wafNode.className = 'node waf';
        }, 800);
        
    }, 1000); // Wait for the dot to reach the WAF
}
