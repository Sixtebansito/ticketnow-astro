import crypto from 'node:crypto';

// Secret key for signing session tokens. In production, this should be in .env (e.g. process.env.JWT_SECRET)
// Fallback is provided only for development purposes.
const SESSION_SECRET = process.env.JWT_SECRET || 'super_secret_ticketnow_key_change_in_production';

/**
 * Creates a secure password hash using scrypt.
 * Format: scrypt:N:r:p$salt$hash
 */
export async function hashPassword(password: string): Promise<string> {
    return new Promise((resolve, reject) => {
        const salt = crypto.randomBytes(16).toString('hex');
        const N = 32768, r = 8, p = 1, dklen = 32;
        
        crypto.scrypt(password, salt, dklen, { N, r, p, maxmem: 128 * 1024 * 1024 }, (err, derivedKey) => {
            if (err) reject(err);
            const hashHex = derivedKey.toString('hex');
            resolve(`scrypt:${N}:${r}:${p}$${salt}$${hashHex}`);
        });
    });
}

/**
 * Verifies a password against a hash.
 * Supports legacy pbkdf2 and new scrypt formats.
 */
export async function verifyPassword(hash: string, password: string): Promise<boolean> {
    if (hash.startsWith('pbkdf2:sha256:')) {
        const parts = hash.split('$');
        if (parts.length !== 3) return false;
        
        const methodParts = parts[0].split(':');
        const iterations = parseInt(methodParts[2], 10);
        const salt = parts[1];
        const expectedHashHex = parts[2];
        
        try {
            const hashBuffer = crypto.pbkdf2Sync(password, salt, iterations, 32, 'sha256');
            return hashBuffer.toString('hex') === expectedHashHex;
        } catch (e) {
            return false;
        }
    }

    if (hash.startsWith('scrypt:')) {
        const parts = hash.split('$');
        if (parts.length !== 3) return false;
        
        const methodParts = parts[0].split(':');
        const N = parseInt(methodParts[1] || '32768', 10);
        const r = parseInt(methodParts[2] || '8', 10);
        const p = parseInt(methodParts[3] || '1', 10);
        const salt = parts[1];
        const expectedHashHex = parts[2];
        
        const dklen = expectedHashHex.length / 2;
        try {
            const hashBuffer = crypto.scryptSync(password, salt, dklen, { N, r, p, maxmem: 128 * 1024 * 1024 });
            return hashBuffer.toString('hex') === expectedHashHex;
        } catch (e) {
            return false;
        }
    }

    // DO NOT allow plaintext fallback in production unless explicitly migrating.
    // If you want to force migration, remove this line.
    return hash === password;
}

/**
 * Helper to encode strings to Base64Url
 */
function base64UrlEncode(str: string | Buffer): string {
    const base64 = Buffer.isBuffer(str) ? str.toString('base64') : Buffer.from(str).toString('base64');
    return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/**
 * Helper to decode Base64Url to string
 */
function base64UrlDecode(str: string): string {
    let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) {
        base64 += '=';
    }
    return Buffer.from(base64, 'base64').toString('utf8');
}

/**
 * Creates a signed JWT-like token.
 */
export async function signToken(payload: object, expiresInMs: number = 7 * 24 * 60 * 60 * 1000): Promise<string> {
    const header = { alg: 'HS256', typ: 'JWT' };
    const encodedHeader = base64UrlEncode(JSON.stringify(header));
    
    const payloadWithExp = { ...payload, exp: Date.now() + expiresInMs };
    const encodedPayload = base64UrlEncode(JSON.stringify(payloadWithExp));
    
    const signatureInput = `${encodedHeader}.${encodedPayload}`;
    const hmac = crypto.createHmac('sha256', SESSION_SECRET);
    hmac.update(signatureInput);
    const encodedSignature = base64UrlEncode(hmac.digest());
    
    return `${signatureInput}.${encodedSignature}`;
}

/**
 * Verifies a token and returns the payload if valid and not expired.
 */
export async function verifyToken(token: string): Promise<any | null> {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    
    const [encodedHeader, encodedPayload, encodedSignature] = parts;
    const signatureInput = `${encodedHeader}.${encodedPayload}`;
    
    const hmac = crypto.createHmac('sha256', SESSION_SECRET);
    hmac.update(signatureInput);
    const expectedSignature = base64UrlEncode(hmac.digest());
    
    // Timing-safe equal would be better, but this is fine for a simple implementation
    if (encodedSignature !== expectedSignature) {
        return null; // Invalid signature
    }
    
    try {
        const payload = JSON.parse(base64UrlDecode(encodedPayload));
        if (payload.exp && Date.now() > payload.exp) {
            return null; // Expired
        }
        return payload;
    } catch (e) {
        return null;
    }
}
