import http from 'k6/http';
import { check } from 'k6';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

export const options = {
    scenarios: {
        constant_request_rate: {
            executor: 'constant-arrival-rate',
            rate: 300,
            timeUnit: '1s',
            duration: '20s',
            preAllocatedVUs: 100,
            maxVUs: 500
        },
    },
};

const BASE_URL = 'http://localhost:3000';

export default function () {
    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    // 1. Register
    const registerRes = http.post(`${BASE_URL}/api/session/register`, null, params);
    const registerCheck = check(registerRes, {
        'status is 201': (r) => r.status === 201,
        'has email': (r) => {
            try { return r.json().email !== undefined; } catch (e) { return false; }
        },
    });

    // Si el registro falló, no podemos seguir. Frenamos acá.
    if (!registerCheck) {
        console.error(`[Register Falló] Status: ${registerRes.status} | Body: ${registerRes.body}`);
        return;
    }

    const userEmail = registerRes.json().email;

    // 2. Login
    const loginPayload = JSON.stringify({ email: userEmail });
    const loginRes = http.post(`${BASE_URL}/api/session/login`, loginPayload, params);
    const loginCheck = check(loginRes, {
        'status is 200': (r) => r.status === 200,
        'has account number': (r) => {
            try { return r.json().account && r.json().account.number !== undefined; } catch (e) { return false; }
        },
    });

    // Si el login falló, imprimimos el error real del backend y frenamos.
    if (!loginCheck) {
        console.error(`[Login Falló] Email: ${userEmail} | Status: ${loginRes.status} | Body: ${loginRes.body}`);
        return;
    }

    const accNumber = loginRes.json().account.number;

    // 3. Get Account Balance
    const accountRes = http.get(`${BASE_URL}/api/accounts/${accNumber}`, params);
    check(accountRes, {
        'status is 200': (r) => r.status === 200,
        'has balance': (r) => {
            try { return r.json().balance !== undefined; } catch (e) { return false; }
        },
    });
}

export function handleSummary(data) {
    return {
        "report.html": htmlReport(data),
    };
}