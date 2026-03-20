export const THREATS = [
  { id: 1, ip: '185.220.101.47', country: 'Russia', type: 'Brute Force', severity: 'Critical', status: 'Active', timestamp: '2026-03-20 08:14:22', port: 22 },
  { id: 2, ip: '45.142.212.100', country: 'China', type: 'Port Scan', severity: 'High', status: 'Blocked', timestamp: '2026-03-20 07:58:10', port: 443 },
  { id: 3, ip: '103.75.190.12', country: 'India', type: 'SQL Injection', severity: 'Critical', status: 'Active', timestamp: '2026-03-20 07:45:33', port: 3306 },
  { id: 4, ip: '91.219.236.18', country: 'Ukraine', type: 'DDoS', severity: 'High', status: 'Mitigated', timestamp: '2026-03-20 07:30:05', port: 80 },
  { id: 5, ip: '198.54.117.200', country: 'USA', type: 'Phishing', severity: 'Medium', status: 'Blocked', timestamp: '2026-03-20 07:12:44', port: 25 },
  { id: 6, ip: '5.188.86.172', country: 'Netherlands', type: 'Malware C2', severity: 'Critical', status: 'Active', timestamp: '2026-03-20 06:55:18', port: 8080 },
  { id: 7, ip: '89.248.167.131', country: 'Germany', type: 'Credential Stuffing', severity: 'High', status: 'Active', timestamp: '2026-03-20 06:40:02', port: 443 },
  { id: 8, ip: '122.194.229.37', country: 'China', type: 'Brute Force', severity: 'Medium', status: 'Blocked', timestamp: '2026-03-20 06:22:55', port: 22 },
  { id: 9, ip: '176.97.78.241', country: 'Romania', type: 'XSS', severity: 'Medium', status: 'Mitigated', timestamp: '2026-03-20 06:05:30', port: 8443 },
  { id: 10, ip: '223.71.167.163', country: 'China', type: 'Port Scan', severity: 'Low', status: 'Blocked', timestamp: '2026-03-20 05:50:12', port: 21 },
  { id: 11, ip: '37.49.230.149', country: 'France', type: 'SQL Injection', severity: 'High', status: 'Active', timestamp: '2026-03-20 05:33:07', port: 5432 },
  { id: 12, ip: '194.165.16.11', country: 'Russia', type: 'DDoS', severity: 'Critical', status: 'Mitigated', timestamp: '2026-03-20 05:10:44', port: 80 },
  { id: 13, ip: '45.95.169.214', country: 'Netherlands', type: 'Malware C2', severity: 'High', status: 'Active', timestamp: '2026-03-20 04:58:19', port: 4444 },
  { id: 14, ip: '107.189.31.195', country: 'USA', type: 'Phishing', severity: 'Medium', status: 'Blocked', timestamp: '2026-03-20 04:40:33', port: 587 },
  { id: 15, ip: '80.94.95.226', country: 'Poland', type: 'Brute Force', severity: 'Low', status: 'Blocked', timestamp: '2026-03-20 04:22:08', port: 22 },
  { id: 16, ip: '62.210.137.203', country: 'France', type: 'XSS', severity: 'Medium', status: 'Active', timestamp: '2026-03-20 04:05:55', port: 443 },
  { id: 17, ip: '185.156.73.54', country: 'Ukraine', type: 'Credential Stuffing', severity: 'High', status: 'Active', timestamp: '2026-03-20 03:44:21', port: 443 },
  { id: 18, ip: '141.98.10.111', country: 'Seychelles', type: 'Port Scan', severity: 'Low', status: 'Blocked', timestamp: '2026-03-20 03:28:47', port: 3389 },
  { id: 19, ip: '103.195.6.7', country: 'Bangladesh', type: 'SQL Injection', severity: 'Medium', status: 'Mitigated', timestamp: '2026-03-20 03:10:02', port: 1433 },
  { id: 20, ip: '89.187.179.134', country: 'Bulgaria', type: 'Malware C2', severity: 'Critical', status: 'Active', timestamp: '2026-03-20 02:55:38', port: 6667 },
]

export const THREAT_TYPES = ['All', 'Brute Force', 'Port Scan', 'SQL Injection', 'DDoS', 'Phishing', 'Malware C2', 'Credential Stuffing', 'XSS']
export const SEVERITIES = ['All', 'Critical', 'High', 'Medium', 'Low']
export const STATUSES = ['All', 'Active', 'Blocked', 'Mitigated']

export const CHART_COLORS = {
  Critical: '#dc3545',
  High: '#fd7e14',
  Medium: '#ffc107',
  Low: '#20c997',
}

export const TYPE_COLORS = [
  '#0d6efd', '#6610f2', '#6f42c1', '#d63384',
  '#dc3545', '#fd7e14', '#ffc107', '#198754', '#20c997',
]
